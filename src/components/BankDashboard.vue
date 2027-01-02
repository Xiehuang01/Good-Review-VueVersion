<template>
  <div class="max-w-6xl mx-auto space-y-8">
    <h2 class="text-4xl font-black tracking-tight text-slate-800/90 drop-shadow-sm flex items-center gap-3">
      {{ t('dashboard.title') }}
    </h2>

    <LiquidGlass
      v-if="banks.length === 0"
      :radius="36"
      :thickness="76"
      :bezel="26"
      :blur="0.55"
      :specular-opacity="0.75"
      :specular-saturation="5.5"
      tint="rgba(255, 255, 255, 0.32)"
      class="text-center py-20 animate-glass-in"
    >
      <div
        :class="[
          'w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl border',
          hasPhotoBg
            ? 'bg-white/15 border-white/25 text-brand-300'
            : 'bg-white/60 border-white/70 text-brand-400'
        ]"
      >
        <Layers :size="48" />
      </div>
      <h2 class="text-3xl font-bold text-slate-800 mb-3">{{ t('dashboard.emptyTitle') }}</h2>
      <p class="text-slate-600 max-w-md mx-auto text-lg font-medium">
        {{ t('dashboard.emptyDesc') }}
      </p>
    </LiquidGlass>

    <div v-else class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      <LiquidGlass
        v-for="bank in banks"
        :key="bank.id"
        :radius="26"
        :thickness="74"
        :bezel="22"
        :blur="0.55"
        :specular-opacity="0.75"
        :specular-saturation="5.5"
        tint="rgba(255, 255, 255, 0.36)"
        class="bank-card p-6 flex flex-col h-full group transition-transform duration-300 hover:-translate-y-1 overflow-hidden"
      >
        <!-- Glossy shine effect -->
        <div class="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-white/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>

        <div class="flex-1 relative z-10">
          <div class="flex justify-between items-start mb-4">
            <div class="flex items-end gap-3">
              <div
                :class="[
                  'w-12 h-12 rounded-2xl flex items-center justify-center shadow-sm border',
                  hasPhotoBg
                    ? 'bg-white/15 border-white/25 text-brand-200'
                    : 'bg-brand-50/80 border-brand-200/50 text-brand-600'
                ]"
              >
                <BookOpen :size="22" />
              </div>
              <div
                :class="[
                  'px-3 py-1 text-xs rounded-lg font-mono font-bold border',
                  hasPhotoBg
                    ? 'bg-white/[0.12] text-white/80 border-white/20'
                    : 'bg-white/60 text-slate-500 border-slate-200/70'
                ]"
              >
                {{ new Date(bank.createdAt).toLocaleDateString() }}
              </div>
            </div>
            <!-- 分享和删除按钮在右上角 -->
            <div class="flex items-center gap-1 shrink-0">
            <button
              type="button"
              data-testid="share-bank"
              @click.stop="handleShare(bank)"
              :disabled="sharingIds.includes(bank.id)"
              :class="[
                'mobile-touch-icon p-2 rounded-xl transition-all border border-transparent active:scale-95 disabled:opacity-50',
                hasPhotoBg
                  ? 'text-white/80 hover:text-white hover:bg-white/15 hover:border-white/25'
                  : 'text-slate-500 hover:text-brand-600 hover:bg-white/70 hover:border-brand-200/60'
              ]"
              :title="t('dashboard.btnShare')"
              :aria-label="t('dashboard.btnShare')"
            >
              <Share2 :size="16" />
            </button>
            <button
              type="button"
              @click.stop="emit('delete', bank.id)"
              :class="[
                'mobile-touch-icon p-2 rounded-xl transition-all border border-transparent active:scale-95',
                hasPhotoBg
                  ? 'text-white/60 hover:text-rose-300 hover:bg-rose-500/20 hover:border-rose-300/30'
                  : 'text-slate-400 hover:text-red-600 hover:bg-red-50/70 hover:border-red-200/60'
              ]"
              :title="t('dashboard.btnDelete')"
            >
              <Trash2 :size="16" />
            </button>
            </div>
          </div>

          <h3
            :class="[
              'bank-card__title text-xl font-bold line-clamp-2 mb-3 leading-snug transition-colors',
              hasPhotoBg
                ? 'text-white group-hover:text-brand-200'
                : 'text-slate-800 group-hover:text-brand-700'
            ]"
            :title="bank.name"
          >
            {{ bank.name }}
          </h3>

          <div class="bank-card__meta flex items-center text-sm font-medium mb-6">
            <div
              :class="[
                'flex items-center space-x-1.5 px-3 py-1.5 rounded-lg border',
                hasPhotoBg
                  ? 'bg-white/[0.12] border-white/20 text-white/85'
                  : 'bg-white/50 border-slate-200/60 text-slate-600'
              ]"
            >
              <Layers :size="14" />
              <span>{{ bank.questions.length }} {{ t('dashboard.questions') }}</span>
            </div>
            <span
              v-if="shareFeedback && shareFeedback.bankId === bank.id"
              role="status"
              data-testid="share-feedback"
              :title="shareFeedback.message"
              :class="['ml-3 inline-flex items-center gap-1 text-xs font-semibold', hasPhotoBg ? 'text-white' : 'text-slate-700']"
            >
              {{ shareFeedback.message }}
            </span>
          </div>
        </div>

        <div
          :class="[
            'pt-5 mt-auto border-t space-y-3 relative z-10',
            hasPhotoBg ? 'border-white/20' : 'border-slate-200/60'
          ]"
        >
          <!-- 按钮组 -->
          <div class="flex items-center gap-2.5">
            <button
              type="button"
              @click="handleStartClick(bank)"
              class="flex-1 flex items-center justify-center gap-2 bg-brand-500 hover:bg-brand-400 text-white px-3 py-2.5 rounded-xl font-bold transition-all shadow-md shadow-brand-500/20 ring-1 ring-inset ring-white/20 active:scale-95 text-sm"
            >
              <PlayCircle :size="18" />
              <span>{{ t('dashboard.btnPractice') }}</span>
            </button>

            <button
              type="button"
              @click="handleExamClick(bank)"
              :class="[
                'flex-1 flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl font-bold transition-all active:scale-95 text-sm',
                hasPhotoBg
                  ? 'bg-white/[0.14] hover:bg-white/[0.24] text-white border border-white/25'
                  : 'bg-slate-900/5 hover:bg-slate-900/10 text-slate-700 border border-slate-200/80'
              ]"
            >
              <FileText :size="18" :class="hasPhotoBg ? 'text-accent-300' : 'text-accent-500'" />
              <span>{{ t('dashboard.btnExam') }}</span>
            </button>
          </div>
        </div>
      </LiquidGlass>
    </div>

    <!-- Filter Modal -->
    <Teleport to="body">
      <div
        v-if="configBank"
        class="mobile-modal-overlay fixed top-0 left-0 w-screen h-screen z-[9999] flex items-center justify-center p-4"
        @click="configBank = null"
      >
        <div
          :class="[
            'absolute inset-0 animate-fade-in',
            hasPhotoBg ? 'bg-slate-950/[0.32]' : 'bg-slate-900/[0.18]'
          ]"
          aria-hidden="true"
        ></div>
        <LiquidGlass
          :radius="32"
          :thickness="80"
          :bezel="26"
          :blur="1.1"
          :specular-opacity="0.78"
          :specular-saturation="5.5"
          :tint="hasPhotoBg ? 'rgba(14, 18, 28, 0.58)' : 'rgba(255, 255, 255, 0.68)'"
          :class="[
            hasPhotoBg ? 'lg-modal-dark text-white' : 'lg-modal-light text-slate-800',
            'mobile-modal lg-keep-tint p-6 sm:p-8 max-w-md w-full relative flex flex-col max-h-[90vh] animate-glass-in'
          ]"
          @click.stop
        >
          <!-- Modal Header -->
          <div class="flex items-start justify-between mb-4 relative z-10 shrink-0">
            <div class="flex items-center gap-3">
              <div
                :class="[
                  'w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 border',
                  hasPhotoBg
                    ? 'bg-brand-500/20 border-brand-400/35 text-brand-300'
                    : 'bg-brand-100/70 border-brand-200/60 text-brand-700'
                ]"
              >
                <Filter :size="22" />
              </div>
              <h3 :class="['text-2xl font-bold leading-tight', hasPhotoBg ? 'text-white' : 'text-slate-800']">
                {{ t('dashboard.setupTitle') }}
              </h3>
            </div>
            <button
              type="button"
              @click="configBank = null"
              :class="[
                'mobile-touch-icon mobile-close p-2 rounded-full transition-colors',
                hasPhotoBg
                  ? 'hover:bg-white/15 text-white/65 hover:text-white'
                  : 'hover:bg-slate-900/[0.08] text-slate-400 hover:text-slate-600'
              ]"
            >
              <X :size="22" />
            </button>
          </div>

          <p
            :class="[
              'mb-4 font-medium leading-relaxed relative z-10 shrink-0 text-sm',
              hasPhotoBg ? 'text-white/75' : 'text-slate-600'
            ]"
          >
            {{ t('dashboard.setupDesc') }}
          </p>

          <!-- Type Selection -->
          <div class="flex justify-between items-center px-1 mb-2.5 shrink-0 relative z-10">
            <button
              type="button"
              @click="toggleAll"
              :class="[
                'mobile-select-all text-xs font-bold uppercase tracking-wide flex items-center gap-1.5 transition-colors',
                hasPhotoBg
                  ? 'text-brand-300 hover:text-brand-200'
                  : 'text-brand-600 hover:text-brand-700'
              ]"
            >
              <CheckSquare v-if="selectedGroupIds.length === filterGroups.length" :size="16" />
              <Square v-else :size="16" />
              {{ t('dashboard.selectAll') }}
            </button>
            <span :class="['text-xs font-bold', hasPhotoBg ? 'text-white/60' : 'text-slate-500']">
              {{ t('dashboard.selectedCount') }}: {{ selectedCount }}
            </span>
          </div>

          <div class="space-y-2.5 mb-6 overflow-y-auto pr-1.5 relative z-10 custom-scrollbar flex-1">
            <div
              v-for="group in filterGroups"
              :key="group.id"
              @click="toggleGroup(group.id)"
              :class="[
                'flex items-center justify-between p-4 rounded-2xl cursor-pointer transition-all border',
                hasPhotoBg
                  ? selectedGroupIds.includes(group.id)
                    ? 'bg-brand-500/25 border-brand-400/50 shadow-sm'
                    : 'bg-white/10 hover:bg-white/[0.16] border-white/15'
                  : selectedGroupIds.includes(group.id)
                    ? 'bg-brand-50/75 border-brand-300/60 shadow-sm'
                    : 'bg-white/55 hover:bg-white/80 border-slate-200/70'
              ]"
            >
              <div class="flex items-center gap-3">
                <div
                  :class="[
                    'transition-colors',
                    selectedGroupIds.includes(group.id)
                      ? hasPhotoBg ? 'text-brand-300' : 'text-brand-500'
                      : hasPhotoBg ? 'text-white/40' : 'text-slate-300'
                  ]"
                >
                  <CheckSquare v-if="selectedGroupIds.includes(group.id)" :size="22" />
                  <Square v-else :size="22" />
                </div>
                <span
                  :class="[
                    'font-bold text-base sm:text-lg',
                    selectedGroupIds.includes(group.id)
                      ? hasPhotoBg ? 'text-white' : 'text-slate-800'
                      : hasPhotoBg ? 'text-white/70' : 'text-slate-500'
                  ]"
                >{{ group.label }}</span>
              </div>
              <span
                :class="[
                  'px-2.5 py-0.5 rounded-lg text-xs font-bold border',
                  hasPhotoBg
                    ? 'bg-white/[0.12] text-white/85 border-white/15'
                    : 'bg-white/75 text-slate-600 border-slate-200/70 shadow-sm'
                ]"
              >
                {{ group.count }}
              </span>
            </div>
          </div>

          <div class="shrink-0 relative z-10 pt-2">
            <button
              type="button"
              @click="confirmStartFiltered"
              :disabled="selectedGroupIds.length === 0"
              class="w-full px-6 py-4 rounded-2xl bg-brand-500 hover:bg-brand-400 disabled:opacity-45 disabled:cursor-not-allowed text-white font-bold text-lg shadow-lg shadow-brand-500/25 ring-1 ring-inset ring-white/20 hover:-translate-y-0.5 active:translate-y-0 transition-all flex items-center justify-center gap-2"
            >
              <PlayCircle :size="22" />
              <span>{{ t('dashboard.startFiltered') }}</span>
            </button>
          </div>
        </LiquidGlass>
      </div>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, nextTick } from 'vue'
import { enterRise } from '@/utils/motion'
import { Trash2, PlayCircle, BookOpen, Layers, Filter, CheckSquare, Square, X, FileText, Share2 } from '@/components/icons'
import { shareBank } from '@/utils/shareBank'
import type { QuestionBank, QuestionItem } from '../types/types'
import LiquidGlass from './LiquidGlass.vue'
import { useLanguage } from '../composables/useLanguage'
import { useAppearance } from '../composables/useAppearance'

interface Props {
  banks: QuestionBank[]
}

interface FilterGroup {
  id: string
  label: string
  count: number
  questions: QuestionItem[]
}

defineProps<Props>()

const emit = defineEmits<{
  delete: [id: string]
  start: [id: string, filteredQuestions?: QuestionItem[]]
  exam: [id: string]
}>()

const { t } = useLanguage()
const { hasPhotoBg } = useAppearance()

// State for config modal
const configBank = ref<QuestionBank | null>(null)
const selectedGroupIds = ref<string[]>([])

const handleKeyDown = (e: KeyboardEvent) => {
  if (e.key === 'Escape' && configBank.value) {
    configBank.value = null
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeyDown)
  nextTick(() => enterRise(document.querySelectorAll('.liquid-glass.group'), { y: 12, duration: 420, staggerMs: 45 }))
})

let shareFeedbackTimer: ReturnType<typeof setTimeout> | null = null
const sharingIds = ref<string[]>([])
const shareFeedback = ref<{ bankId: string; message: string } | null>(null)

const showShareFeedback = (bankId: string, message: string) => {
  if (shareFeedbackTimer !== null) clearTimeout(shareFeedbackTimer)
  shareFeedback.value = { bankId, message }
  shareFeedbackTimer = setTimeout(() => {
    shareFeedback.value = null
    shareFeedbackTimer = null
  }, 3000)
}

const handleShare = async (bank: QuestionBank) => {
  if (sharingIds.value.includes(bank.id)) return
  if (!bank.questions.length) {
    showShareFeedback(bank.id, t('dashboard.shareEmpty'))
    return
  }
  sharingIds.value.push(bank.id)
  try {
    const result = await shareBank(bank)
    if (result === 'downloaded') showShareFeedback(bank.id, t('dashboard.shareExported'))
    else if (result === 'shared') showShareFeedback(bank.id, t('dashboard.shareShared'))
  } catch (err) {
    console.error('Failed to share bank:', err)
    showShareFeedback(bank.id, t('dashboard.shareFailed'))
  } finally {
    sharingIds.value = sharingIds.value.filter((id) => id !== bank.id)
  }
}

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeyDown)
  if (shareFeedbackTimer !== null) clearTimeout(shareFeedbackTimer)
})

// Helper to generate groups (types + chunks)
const filterGroups = computed<FilterGroup[]>(() => {
  if (!configBank.value) return []
  
  const groups: FilterGroup[] = []
  const typeMap = new Map<string, QuestionItem[]>()

  // Group by type first
  configBank.value.questions.forEach(q => {
    const list = typeMap.get(q.type) || []
    list.push(q)
    typeMap.set(q.type, list)
  })

  // Process types
  typeMap.forEach((questions, type) => {
    // Chunking logic for '单选' if > 50
    if (type === '单选' && questions.length > 50) {
      const chunkSize = 50
      for (let i = 0; i < questions.length; i += chunkSize) {
        const chunk = questions.slice(i, i + chunkSize)
        const chunkIndex = Math.floor(i / chunkSize) + 1
        groups.push({
          id: `${type}_part_${chunkIndex}`,
          label: `${type} ${chunkIndex}`,
          count: chunk.length,
          questions: chunk
        })
      }
    }
    // Chunking logic for '填空' if > 15
    else if (type === '填空' && questions.length > 15) {
      const chunkSize = 15
      for (let i = 0; i < questions.length; i += chunkSize) {
        const chunk = questions.slice(i, i + chunkSize)
        const chunkIndex = Math.floor(i / chunkSize) + 1
        groups.push({
          id: `${type}_part_${chunkIndex}`,
          label: `${type} ${chunkIndex}`,
          count: chunk.length,
          questions: chunk
        })
      }
    } else {
      groups.push({
        id: type,
        label: type,
        count: questions.length,
        questions: questions
      })
    }
  })

  // Stable sort
  return groups.sort((a, b) => {
    const [alType, blType] = [a.label.split(' ')[0], b.label.split(' ')[0]]
    if (alType !== blType) return alType.localeCompare(blType)
    const aNum = parseInt(a.id.match(/_part_(\d+)/)?.[1] || '0', 10)
    const bNum = parseInt(b.id.match(/_part_(\d+)/)?.[1] || '0', 10)
    return aNum - bNum
  })
})

const selectedCount = computed(() => {
  return filterGroups.value
    .filter(g => selectedGroupIds.value.includes(g.id))
    .reduce((acc, g) => acc + g.count, 0)
})

const handleStartClick = (bank: QuestionBank) => {
  const typeMap = new Map<string, number>()
  bank.questions.forEach(q => typeMap.set(q.type, (typeMap.get(q.type) || 0) + 1))
  
  const hasLargeSingleChoice = (typeMap.get('单选') || 0) > 50
  const hasLargeBlankFill = (typeMap.get('填空') || 0) > 15
  const hasMultipleTypes = typeMap.size > 1

  if (hasMultipleTypes || hasLargeSingleChoice || hasLargeBlankFill) {
    configBank.value = bank
    
    // Pre-select all groups
    const tempGroups: string[] = []
    typeMap.forEach((count, type) => {
       if (type === '单选' && count > 50) {
           const chunks = Math.ceil(count / 50)
           for(let i=1; i<=chunks; i++) tempGroups.push(`${type}_part_${i}`)
       } else if (type === '填空' && count > 15) {
           const chunks = Math.ceil(count / 15)
           for(let i=1; i<=chunks; i++) tempGroups.push(`${type}_part_${i}`)
       } else {
           tempGroups.push(type)
       }
    })
    
    selectedGroupIds.value = tempGroups
  } else {
    emit('start', bank.id)
  }
}

const toggleGroup = (groupId: string) => {
  if (selectedGroupIds.value.includes(groupId)) {
    selectedGroupIds.value = selectedGroupIds.value.filter(id => id !== groupId)
  } else {
    selectedGroupIds.value = [...selectedGroupIds.value, groupId]
  }
}

const toggleAll = () => {
  if (selectedGroupIds.value.length === filterGroups.value.length) {
    selectedGroupIds.value = []
  } else {
    selectedGroupIds.value = filterGroups.value.map(g => g.id)
  }
}

const confirmStartFiltered = () => {
  if (configBank.value) {
    const selectedSet = new Set<QuestionItem>()
    filterGroups.value
      .filter(g => selectedGroupIds.value.includes(g.id))
      .forEach(g => g.questions.forEach(q => selectedSet.add(q)))

    const selectedQuestions = configBank.value.questions.filter(q => selectedSet.has(q))
    
    emit('start', configBank.value.id, selectedQuestions)
    configBank.value = null
  }
}

const handleExamClick = (bank: QuestionBank) => {
  emit('exam', bank.id)
}
</script>