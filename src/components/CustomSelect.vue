<template>
  <div class="relative" ref="selectRef">
    <button
      type="button"
      @click="toggleDropdown"
      :class="[
        'w-full p-3 rounded-xl border text-left flex items-center justify-between transition-all',
        hasPhotoBg
          ? (isOpen
              ? 'border-brand-400/80 ring-2 ring-brand-400/35 bg-white/15 text-white shadow-lg'
              : 'border-white/20 bg-white/10 text-white hover:bg-white/15 hover:border-white/35')
          : (isOpen
              ? 'border-brand-500 ring-2 ring-brand-500/25 bg-white shadow-lg'
              : 'border-slate-200/80 bg-white/75 backdrop-blur-md shadow-sm hover:border-brand-300 hover:bg-white/90'),
        'focus:outline-none focus:ring-2 focus:ring-brand-400/40 focus:border-brand-400'
      ]"
    >
      <span
        :class="[
          'truncate pr-2',
          selectedOption
            ? (hasPhotoBg ? 'text-white font-medium' : 'text-slate-800 font-medium')
            : (hasPhotoBg ? 'text-white/45' : 'text-slate-400')
        ]"
      >
        {{ selectedOption?.label || displayPlaceholder }}
      </span>
      <ChevronDown 
        :size="20" 
        :class="[
          'shrink-0 transition-transform duration-200',
          hasPhotoBg
            ? (isOpen ? 'text-white rotate-180' : 'text-white/60')
            : (isOpen ? 'text-brand-600 rotate-180' : 'text-slate-400')
        ]"
      />
    </button>

    <!-- Dropdown Options -->
    <Teleport to="body">
      <LiquidGlass
        v-if="isOpen"
        ref="dropdownRef"
        :style="dropdownStyle"
        :radius="18"
        :thickness="72"
        :bezel="18"
        :blur="0.55"
        :specular-opacity="0.75"
        :specular-saturation="5.5"
        :tint="hasPhotoBg ? 'rgba(15, 20, 30, 0.62)' : 'rgba(255, 255, 255, 0.72)'"
        :class="[hasPhotoBg ? 'lg-modal-dark text-white' : 'lg-modal-light text-slate-800', 'custom-select-dropdown lg-keep-tint fixed z-[10000] min-w-[200px] py-1.5 overflow-hidden animate-glass-in']"
        @click.stop
      >
        <div class="max-h-60 overflow-y-auto relative z-10 px-1.5 space-y-0.5">
          <div
            v-for="option in options"
            :key="option.value"
            @click="selectOption(option)"
            :class="[
              'px-3 py-2.5 rounded-xl cursor-pointer transition-all duration-150 flex items-center justify-between text-sm',
              modelValue === option.value 
                ? 'bg-brand-500 text-white font-semibold shadow-sm' 
                : (hasPhotoBg
                    ? 'text-white/90 hover:bg-white/15 hover:text-white font-medium'
                    : 'text-slate-700 hover:bg-brand-50/80 hover:text-brand-700 font-medium')
            ]"
          >
            <span class="truncate">{{ option.label }}</span>
            <Check 
              v-if="modelValue === option.value" 
              :size="16" 
              class="text-white shrink-0 ml-2"
            />
          </div>
        </div>
      </LiquidGlass>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, nextTick, type ComponentPublicInstance } from 'vue'
import { ChevronDown, Check } from '@/components/icons'
import LiquidGlass from './LiquidGlass.vue'
import { useLanguage } from '../composables/useLanguage'
import { useAppearance } from '../composables/useAppearance'

interface Option {
  value: string
  label: string
}

interface Props {
  modelValue: string
  options: Option[]
  placeholder?: string
}

const props = defineProps<Props>()

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

const { t } = useLanguage()
const { hasPhotoBg } = useAppearance()

const selectRef = ref<HTMLElement | null>(null)
const dropdownRef = ref<ComponentPublicInstance | null>(null)
const isOpen = ref(false)
const dropdownStyle = ref<Record<string, string>>({})

const displayPlaceholder = computed(() => props.placeholder || t('common.selectPlaceholder'))

const selectedOption = computed(() => 
  props.options.find(option => option.value === props.modelValue)
)

const toggleDropdown = async () => {
  isOpen.value = !isOpen.value
  if (isOpen.value) {
    await nextTick()
    updateDropdownPosition()
  }
}

const selectOption = (option: Option) => {
  emit('update:modelValue', option.value)
  isOpen.value = false
}

const updateDropdownPosition = () => {
  if (!selectRef.value) return
  
  const rect = selectRef.value.getBoundingClientRect()
  const viewportHeight = window.innerHeight
  const dropdownHeight = Math.min(props.options.length * 48 + 16, 256) // 估算高度（受 max-h-60 限制）
  
  // 判断是否应该向上展开
  const shouldOpenUpward = rect.bottom + dropdownHeight > viewportHeight && rect.top > dropdownHeight
  
  dropdownStyle.value = {
    left: `${rect.left}px`,
    width: `${rect.width}px`,
    ...(shouldOpenUpward 
      ? { bottom: `${viewportHeight - rect.top + 4}px` }
      : { top: `${rect.bottom + 4}px` }
    )
  }
}

let repositionFrame = 0
const handleReposition = (event?: Event) => {
  if (!isOpen.value || repositionFrame) return
  const dropdownEl = dropdownRef.value?.$el as HTMLElement | undefined
  if (event?.target instanceof Node && dropdownEl?.contains(event.target)) return
  repositionFrame = requestAnimationFrame(() => {
    repositionFrame = 0
    if (isOpen.value) updateDropdownPosition()
  })
}

const handleClickOutside = (event: MouseEvent) => {
  if (!isOpen.value) return
  const target = event.target as Node | null
  if (!target) return
  const inSelect = !!selectRef.value?.contains(target)
  const dropdownEl = dropdownRef.value?.$el as Node | undefined
  const inDropdown = !!dropdownEl?.contains(target)
  if (!inSelect && !inDropdown) {
    isOpen.value = false
  }
}

const handleEscape = (event: KeyboardEvent) => {
  if (event.key === 'Escape' && isOpen.value) {
    isOpen.value = false
  }
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside, true)
  document.addEventListener('keydown', handleEscape)
  window.addEventListener('resize', handleReposition)
  window.addEventListener('scroll', handleReposition, { capture: true, passive: true })
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside, true)
  document.removeEventListener('keydown', handleEscape)
  window.removeEventListener('resize', handleReposition)
  window.removeEventListener('scroll', handleReposition, true)
  cancelAnimationFrame(repositionFrame)
})
</script>