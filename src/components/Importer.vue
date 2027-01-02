<template>
  <div ref="containerRef" class="max-w-2xl mx-auto h-full flex flex-col items-center justify-center pt-8 pb-14">

    <!-- Header Text -->
    <div :class="['text-center transition-all duration-500', isEating ? 'opacity-0 translate-y-[-20px]' : 'opacity-100']">
      <h2 class="text-4xl font-black tracking-tight text-slate-800 drop-shadow-sm mb-2">{{ t('import.title') }}</h2>
      <p class="text-slate-600 font-medium">{{ t('import.subtitle') }}</p>
    </div>

    <!-- The Monster Container -->
    <div :class="['import-monster relative mt-10 w-full max-w-lg aspect-[4/5] sm:aspect-square flex items-center justify-center',
      isShaking ? 'import-monster--shake' : isEating ? 'import-monster--chew' : isFinished ? '' : 'import-monster--idle']">

      <!-- Success Message (Burp) -->
      <div v-if="isFinished" class="absolute -top-20 z-50 animate-bounce flex flex-col items-center">
        <LiquidGlass
          :radius="18"
          :bezel="12"
          :blur="0.5"
          :specular-opacity="0.75"
          :specular-saturation="5"
          :tint="hasPhotoBg ? 'rgba(16, 185, 129, 0.34)' : 'rgba(236, 253, 245, 0.85)'"
          :class="[
            'lg-keep-tint px-6 py-3 font-black text-xl whitespace-nowrap border',
            hasPhotoBg
              ? 'text-emerald-100 border-emerald-300/45'
              : 'text-emerald-700 border-emerald-300/75'
          ]"
        >
          {{ t('import.success') }}
        </LiquidGlass>
        <div
          :class="[
            'w-3.5 h-3.5 transform rotate-45 -mt-2 border-r border-b',
            hasPhotoBg
              ? 'bg-emerald-500/35 border-emerald-300/45 backdrop-blur-sm'
              : 'bg-emerald-50/85 border-emerald-300/75'
          ]"
        ></div>
      </div>

      <!-- Monster Body (Translucent Crystal Glass Spirit) -->
      <LiquidGlass
        :radius="52"
        :thickness="80"
        :bezel="28"
        :blur="0.55"
        :specular-opacity="0.8"
        :specular-saturation="5.5"
        :tint="hasPhotoBg ? 'rgba(20, 28, 42, 0.24)' : 'rgba(255, 255, 255, 0.38)'"
        :class="[
          'relative w-full h-full flex flex-col items-center p-7 sm:p-8',
          isFinished ? 'import-monster--swallowed' : ''
        ]"
      >
        <!-- Antenna / Name Input -->
        <div class="import-antenna-wrap absolute -top-6 w-full flex justify-center z-20">
          <LiquidGlass
            radius="pill"
            :thickness="56"
            :bezel="14"
            :blur="0.45"
            :specular-opacity="0.72"
            :specular-saturation="5"
            :tint="hasPhotoBg ? 'rgba(20, 28, 42, 0.44)' : 'rgba(255, 255, 255, 0.68)'"
            class="import-antenna lg-keep-tint px-4 py-2 flex items-center gap-2"
          >
            <Sparkles :size="14" :class="hasPhotoBg ? 'text-brand-300 shrink-0' : 'text-brand-500 shrink-0'" />
            <input
              v-model="bankName"
              type="text"
              :placeholder="t('import.namePlaceholder')"
              :disabled="isEating || isFinished"
              :class="[
                'import-name bg-transparent border-none outline-none text-sm font-bold w-40 sm:w-44 text-center',
                hasPhotoBg
                  ? 'text-white placeholder:text-white/60'
                  : 'text-slate-700 placeholder:text-slate-400'
              ]"
            />
          </LiquidGlass>
        </div>

        <!-- Eyes -->
        <div class="import-eyes flex gap-8 mb-6 mt-4 z-20">
          <div
            :class="[
              'w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center relative overflow-hidden transition-all',
              hasPhotoBg
                ? 'bg-white/90 ring-4 ring-white/25 shadow-[inset_0_4px_10px_rgba(15,23,42,0.18),0_6px_16px_rgba(0,0,0,0.22)]'
                : 'bg-white/95 ring-4 ring-white/65 shadow-[inset_0_4px_10px_rgba(15,23,42,0.12),0_4px_12px_rgba(15,23,42,0.08)]'
            ]"
          >
            <div
              class="w-8 h-8 bg-slate-900 rounded-full transition-transform duration-75 relative shadow-sm"
              :style="{ transform: `translate(${pupilPos.x}px, ${pupilPos.y}px)` }"
            >
              <div class="w-3 h-3 bg-white rounded-full absolute top-1.5 right-1.5 opacity-85"></div>
              <div class="w-1.5 h-1.5 bg-white/60 rounded-full absolute bottom-1.5 left-2"></div>
            </div>
          </div>
          <div
            :class="[
              'w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center relative overflow-hidden transition-all',
              hasPhotoBg
                ? 'bg-white/90 ring-4 ring-white/25 shadow-[inset_0_4px_10px_rgba(15,23,42,0.18),0_6px_16px_rgba(0,0,0,0.22)]'
                : 'bg-white/95 ring-4 ring-white/65 shadow-[inset_0_4px_10px_rgba(15,23,42,0.12),0_4px_12px_rgba(15,23,42,0.08)]'
            ]"
          >
            <div
              class="w-8 h-8 bg-slate-900 rounded-full transition-transform duration-75 relative shadow-sm"
              :style="{ transform: `translate(${pupilPos.x}px, ${pupilPos.y}px)` }"
            >
              <div class="w-3 h-3 bg-white rounded-full absolute top-1.5 right-1.5 opacity-85"></div>
              <div class="w-1.5 h-1.5 bg-white/60 rounded-full absolute bottom-1.5 left-2"></div>
            </div>
          </div>
        </div>

        <!-- Mouth (Dropzone/Input) -->
        <div class="w-full flex-1 relative group z-10">
          <!-- Teeth Top -->
          <div class="absolute -top-2 left-1/2 -translate-x-1/2 flex gap-1.5 z-20 pointer-events-none">
            <div
              v-for="i in 5"
              :key="i"
              class="w-8 h-5 sm:h-6 bg-white/85 rounded-b-xl border border-white/60 shadow-sm backdrop-blur-sm"
            ></div>
          </div>

          <div
            :class="[
              'w-full h-full rounded-[2rem] border-2 transition-all duration-300 relative overflow-hidden shadow-inner',
              hasPhotoBg
                ? isDragOver
                  ? 'bg-brand-500/25 scale-[1.03] border-brand-300/65'
                  : jsonText
                    ? 'bg-slate-950/45 border-white/25'
                    : 'bg-slate-950/35 border-white/15 hover:bg-slate-950/45'
                : isDragOver
                  ? 'bg-brand-500/15 scale-[1.03] border-brand-400/60'
                  : jsonText
                    ? 'bg-white/55 border-white/75'
                    : 'bg-slate-900/[0.06] border-slate-900/[0.06] hover:bg-slate-900/[0.09]'
            ]"
            @dragover.prevent="handleDragOver"
            @dragleave="handleDragLeave"
            @drop.prevent="handleDrop"
          >
            <textarea
              v-model="jsonText"
              :placeholder="isDragOver ? t('import.dragDrop') : ''"
              :disabled="isEating || isFinished"
              :class="[
                'w-full h-full bg-transparent p-6 pt-8 outline-none resize-none font-mono text-xs text-center',
                hasPhotoBg
                  ? 'text-white/95 placeholder:text-white/55'
                  : 'text-slate-700 placeholder:text-slate-400/80'
              ]"
            />

            <!-- Placeholder hint when empty -->
            <div
              v-if="!jsonText && !isDragOver"
              :class="[
                'import-hint absolute inset-0 pointer-events-none flex flex-col items-center justify-center px-6 text-center',
                hasPhotoBg ? 'text-white/65' : 'text-slate-500/70'
              ]"
            >
              <Upload :size="30" class="mb-2 opacity-60" />
              <span class="text-sm font-bold tracking-wide opacity-80">{{ t('import.jsonLabel') }}</span>
              <span class="text-xs font-medium opacity-60 mt-1">{{ t('import.textareaPlaceholder') }}</span>
            </div>
          </div>

          <!-- Teeth Bottom -->
          <div class="absolute -bottom-2 left-1/2 -translate-x-1/2 flex gap-1.5 z-20 pointer-events-none">
            <div
              v-for="i in 5"
              :key="i"
              class="w-8 h-5 sm:h-6 bg-white/85 rounded-t-xl border border-white/60 shadow-sm backdrop-blur-sm"
            ></div>
          </div>
        </div>

        <!-- Glass Hands (Decoration) -->
        <div
          :class="[
            'import-hand import-hand--left absolute -left-3.5 top-1/2 w-7 h-12 rounded-l-2xl -rotate-12 backdrop-blur-md border pointer-events-none',
            hasPhotoBg
              ? 'bg-white/[0.18] border-white/35 shadow-lg shadow-black/20'
              : 'bg-white/55 border-white/80 shadow-md shadow-slate-900/10'
          ]"
        ></div>
        <div
          :class="[
            'import-hand import-hand--right absolute -right-3.5 top-1/2 w-7 h-12 rounded-r-2xl rotate-12 backdrop-blur-md border pointer-events-none',
            hasPhotoBg
              ? 'bg-white/[0.18] border-white/35 shadow-lg shadow-black/20'
              : 'bg-white/55 border-white/80 shadow-md shadow-slate-900/10'
          ]"
        ></div>

        <!-- Feed Button -->
        <div class="mt-6 w-full relative z-20">
          <button
            type="button"
            @click="handleFeed"
            :disabled="!jsonText || isEating || isFinished"
            :class="[
              'w-full py-4 rounded-2xl font-black text-lg transition-all flex items-center justify-center gap-2',
              isEating
                ? 'bg-brand-400 text-white cursor-wait scale-95 shadow-lg shadow-brand-500/25'
                : !jsonText || isFinished
                  ? hasPhotoBg
                    ? 'bg-white/[0.12] text-white/45 border border-white/15 cursor-not-allowed'
                    : 'bg-slate-200/70 text-slate-400 border border-slate-300/40 cursor-not-allowed'
                  : 'bg-brand-500 hover:bg-brand-400 text-white shadow-lg shadow-brand-500/30 ring-1 ring-inset ring-white/25 hover:scale-[1.02] hover:-translate-y-0.5 active:scale-[0.98]'
            ]"
          >
            {{ isEating ? t('import.eating') : t('import.btnText') }}
          </button>
        </div>

        <!-- Error Bubble -->
        <LiquidGlass
          v-if="error"
          :radius="18"
          :bezel="12"
          :blur="0.5"
          :specular-opacity="0.75"
          :specular-saturation="5"
          :tint="hasPhotoBg ? 'rgba(225, 29, 72, 0.38)' : 'rgba(255, 241, 242, 0.88)'"
          :class="[
            'import-error lg-keep-tint absolute right-2 sm:-right-8 top-14 sm:top-1/3 p-3.5 text-xs font-bold max-w-[200px] animate-fade-in z-50 border flex items-start gap-2',
            hasPhotoBg
              ? 'text-rose-100 border-rose-300/45'
              : 'text-rose-700 border-rose-300/75'
          ]"
        >
          <AlertCircle :size="16" class="shrink-0 mt-0.5" />
          <span>{{ error }}</span>
        </LiquidGlass>
      </LiquidGlass>

      <!-- File Upload Button -->
      <div class="absolute -bottom-14 flex justify-center w-full">
        <LiquidGlass
          tag="label"
          radius="pill"
          :thickness="56"
          :bezel="14"
          :blur="0.45"
          :specular-opacity="0.72"
          :specular-saturation="5"
          :tint="hasPhotoBg ? 'rgba(20, 28, 42, 0.38)' : 'rgba(255, 255, 255, 0.62)'"
          :class="[
            'lg-keep-tint flex items-center gap-2 font-bold text-sm px-5 py-2.5 transition-all',
            hasPhotoBg
              ? 'text-white/90 hover:text-white'
              : 'text-slate-700 hover:text-brand-600',
            isEating || isFinished ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer hover:-translate-y-0.5 active:scale-95'
          ]"
        >
          <Upload :size="16" />
          <span>{{ t('import.btnFile') }}</span>
          <input
            type="file"
            accept=".json"
            class="hidden"
            :disabled="isEating || isFinished"
            @change="handleFileUpload"
          />
        </LiquidGlass>
      </div>

    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { Upload, AlertCircle, Sparkles } from '@/components/icons'
import type { QuestionBank } from '../types/types'
import LiquidGlass from './LiquidGlass.vue'
import { useLanguage } from '../composables/useLanguage'
import { useAppearance } from '../composables/useAppearance'
import {
  parseQuestionBankInput,
  InvalidBankFormatError,
  type ParsedBankPayload
} from '@/utils/questionParser'

// 兼容的UUID生成函数
const generateUUID = (): string => {
  // 优先使用crypto.randomUUID()如果可用
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    try {
      return crypto.randomUUID()
    } catch {
      // 如果出错，使用fallback方法
    }
  }
  
  // Fallback方法：生成符合UUID v4格式的字符串
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
    const r = Math.random() * 16 | 0
    const v = c === 'x' ? r : (r & 0x3 | 0x8)
    return v.toString(16)
  })
}

const emit = defineEmits<{
  import: [bank: QuestionBank]
}>()

const { t } = useLanguage()
const { hasPhotoBg } = useAppearance()

// Refs
const containerRef = ref<HTMLDivElement>()

// State
const jsonText = ref('')
const bankName = ref('')
const error = ref<string | null>(null)
const isEating = ref(false)
const isFinished = ref(false)
const isDragOver = ref(false)
const isShaking = ref(false)
const pupilPos = ref({ x: 0, y: 0 })

// Timers (cleaned up on unmount)
let chewTimer: ReturnType<typeof setTimeout> | null = null
let swallowTimer: ReturnType<typeof setTimeout> | null = null
let shakeTimer: ReturnType<typeof setTimeout> | null = null
let resetTimer: ReturnType<typeof setTimeout> | null = null
let shakeRafId: number | null = null

const clearAllTimers = () => {
  if (chewTimer !== null) {
    clearTimeout(chewTimer)
    chewTimer = null
  }
  if (swallowTimer !== null) {
    clearTimeout(swallowTimer)
    swallowTimer = null
  }
  if (shakeTimer !== null) {
    clearTimeout(shakeTimer)
    shakeTimer = null
  }
  if (resetTimer !== null) {
    clearTimeout(resetTimer)
    resetTimer = null
  }
  if (shakeRafId !== null) {
    cancelAnimationFrame(shakeRafId)
    shakeRafId = null
  }
}

// Eye tracking logic
let eyeResizeObserver: ResizeObserver | null = null
const eyeReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
let eyeFrame = 0
let pointerX = 0
let pointerY = 0
let eyeBounds: DOMRect | null = null
const invalidateEyeBounds = () => { eyeBounds = null }

const handleMouseMove = (e: MouseEvent) => {
  if (!containerRef.value || document.hidden) return
  if (eyeReducedMotion.matches) return
  pointerX = e.clientX
  pointerY = e.clientY
  if (!eyeFrame) eyeFrame = requestAnimationFrame(updateEyes)
}

const updateEyes = () => {
  eyeFrame = 0
  if (!containerRef.value || document.hidden) return
  if (!eyeBounds) eyeBounds = containerRef.value.getBoundingClientRect()
  const rect = eyeBounds
  const centerX = rect.left + rect.width / 2
  const centerY = rect.top + 100 // approximate eye level
  
  const dx = pointerX - centerX
  const dy = pointerY - centerY
  
  // Limit movement radius
  const maxMove = 10
  const angle = Math.atan2(dy, dx)
  const dist = Math.min(Math.sqrt(dx * dx + dy * dy) / 20, maxMove)
  
  const x = Math.round(Math.cos(angle) * dist * 10) / 10
  const y = Math.round(Math.sin(angle) * dist * 10) / 10
  if (x !== pupilPos.value.x || y !== pupilPos.value.y) pupilPos.value = { x, y }
}

const resolveBankName = (parsed: ParsedBankPayload, fileName?: string): string => {
  const userInput = bankName.value.trim()
  if (userInput) return userInput

  if (parsed.suggestedName) return parsed.suggestedName

  if (fileName) {
    const baseName = fileName.replace(/\.json$/i, '').trim()
    if (baseName) return baseName
  }

  if (parsed.source) {
    try {
      const url = new URL(parsed.source)
      if (url.hostname) return url.hostname
    } catch {
      // Ignore invalid URL and fall back to default name
    }
  }

  return `${t('import.defaultBankName')} ${new Date().toLocaleDateString()}`
}

const processData = (parsed: ParsedBankPayload, fileName?: string) => {
  const finalName = resolveBankName(parsed, fileName)

  clearAllTimers()

  // Start eating animation
  isShaking.value = false
  isEating.value = true
  error.value = null

  // After animation, trigger import
  chewTimer = setTimeout(() => {
    chewTimer = null
    isEating.value = false
    isFinished.value = true
    swallowTimer = setTimeout(() => {
      swallowTimer = null
      const newBank: QuestionBank = {
        id: generateUUID(),
        name: finalName,
        createdAt: Date.now(),
        questions: parsed.items,
      }
      emit('import', newBank)
      // If parent aborted navigation (e.g. storage full), restore monster state after a short delay
      resetTimer = setTimeout(() => {
        resetTimer = null
        isFinished.value = false
      }, 500)
    }, 800) // Wait for swallow animation
  }, 2000) // Chewing duration
}

const parseAndFeed = (rawText: string, fileName?: string) => {
  if (isEating.value || isFinished.value) return
  error.value = null
  try {
    const parsed = parseQuestionBankInput(rawText)
    processData(parsed, fileName)
  } catch (err) {
    if (err instanceof InvalidBankFormatError) {
      error.value = t('import.errorJson')
    } else {
      error.value = t('import.errorParse')
    }
    shakeMonster()
  }
}

const handleFeed = () => {
  if (isEating.value || isFinished.value) return
  if (!jsonText.value.trim()) return
  parseAndFeed(jsonText.value)
}

const handleDragOver = () => {
  if (isEating.value || isFinished.value) return
  isDragOver.value = true
}

const handleDragLeave = () => {
  isDragOver.value = false
}

const handleDrop = (e: DragEvent) => {
  isDragOver.value = false
  if (isEating.value || isFinished.value) return
  
  const file = e.dataTransfer?.files?.[0]
  if (file) handleFile(file)
}

const handleFileUpload = (e: Event) => {
  const target = e.target as HTMLInputElement
  if (isEating.value || isFinished.value) {
    target.value = ''
    return
  }
  const file = target.files?.[0]
  if (file) handleFile(file)
  target.value = ''
}

const handleFile = (file: File) => {
  if (isEating.value || isFinished.value) return
  error.value = null
  const reader = new FileReader()
  reader.onload = (event) => {
    if (isEating.value || isFinished.value) return
    const text = typeof event.target?.result === 'string' ? event.target.result : ''
    // Fill the mouth with text first for visual feedback
    jsonText.value = text
    // Then eat it automatically
    parseAndFeed(text, file.name)
  }
  reader.onerror = () => {
    error.value = t('import.errorRead')
    shakeMonster()
  }
  reader.readAsText(file)
}

const shakeMonster = () => {
  if (shakeTimer !== null) {
    clearTimeout(shakeTimer)
    shakeTimer = null
  }
  if (shakeRafId !== null) {
    cancelAnimationFrame(shakeRafId)
    shakeRafId = null
  }
  isShaking.value = false
  shakeRafId = requestAnimationFrame(() => {
    shakeRafId = null
    isShaking.value = true
    shakeTimer = setTimeout(() => {
      isShaking.value = false
      shakeTimer = null
    }, 550)
  })
}

onMounted(() => {
  window.addEventListener('mousemove', handleMouseMove, { passive: true })
  window.addEventListener('scroll', invalidateEyeBounds, { passive: true, capture: true })
  window.addEventListener('resize', invalidateEyeBounds, { passive: true })
  if (containerRef.value && typeof ResizeObserver !== 'undefined') {
    eyeResizeObserver = new ResizeObserver(invalidateEyeBounds)
    eyeResizeObserver.observe(containerRef.value)
  }
})



onUnmounted(() => {
  window.removeEventListener('mousemove', handleMouseMove)
  window.removeEventListener('scroll', invalidateEyeBounds, true)
  window.removeEventListener('resize', invalidateEyeBounds)
  eyeResizeObserver?.disconnect()
  cancelAnimationFrame(eyeFrame)
  clearAllTimers()
})
</script>