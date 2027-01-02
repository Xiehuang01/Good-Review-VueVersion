<template>
  <div v-if="bank">
    <!-- Exam Mode Header -->
    <div v-if="isExamMode" class="max-w-4xl mx-auto mb-6">
      <LiquidGlass
        :radius="22"
        :thickness="70"
        :bezel="18"
        :blur="0.5"
        :specular-opacity="0.75"
        :specular-saturation="5.5"
        :tint="hasPhotoBg ? 'rgba(15, 23, 42, 0.24)' : 'rgba(255, 255, 255, 0.45)'"
        class="p-4 flex items-center justify-between gap-4"
      >
        <div class="flex items-center gap-3.5 min-w-0">
          <div class="w-10 h-10 rounded-full bg-accent-500/90 text-white flex items-center justify-center shrink-0 shadow-sm ring-1 ring-white/25">
            <FileText :size="20" />
          </div>
          <div class="min-w-0">
            <h3 :class="['font-bold text-base leading-tight truncate', hasPhotoBg ? 'text-white' : 'text-slate-800']">
              {{ t('quiz.examModeTitle') }}
            </h3>
            <p :class="['text-sm tabular-nums', hasPhotoBg ? 'text-white/75' : 'text-slate-600']">
              {{ filteredQuestions?.length || 0 }} {{ t('quiz.examModeCount') }}
            </p>
          </div>
        </div>
        <div
          :class="[
            'text-xs font-extrabold tracking-wider px-3 py-1 rounded-full shrink-0',
            hasPhotoBg
              ? 'bg-accent-500/25 text-accent-200 border border-accent-400/35'
              : 'bg-accent-100/80 text-accent-700'
          ]"
        >
          EXAM
        </div>
      </LiquidGlass>
    </div>

    <QuizPlayer 
      :key="`${bank.id}-${isExamMode ? 'exam' : (filteredQuestions ? 'filtered' : 'all')}`"
      :bank="bank" 
      :initial-questions="filteredQuestions"
      @exit="handleExit" 
    />
  </div>
  <div v-else class="text-center py-20 px-4">
    <LiquidGlass
      :radius="32"
      :thickness="76"
      :bezel="24"
      :blur="0.55"
      :specular-opacity="0.78"
      :specular-saturation="5.5"
      :tint="hasPhotoBg ? 'rgba(15, 23, 42, 0.26)' : 'rgba(255, 255, 255, 0.48)'"
      class="p-8 sm:p-10 max-w-md mx-auto"
    >
      <h2 :class="['text-2xl font-black tracking-tight mb-3', hasPhotoBg ? 'text-white' : 'text-slate-800']">
        {{ t('quiz.bankNotFoundTitle') }}
      </h2>
      <p :class="['mb-7 text-base leading-relaxed', hasPhotoBg ? 'text-white/80' : 'text-slate-600']">
        {{ t('quiz.bankNotFoundDesc') }}
      </p>
      <button 
        @click="router.push('/dashboard')"
        class="px-6 py-3 bg-brand-500 hover:bg-brand-400 text-white rounded-2xl font-bold shadow-lg shadow-brand-500/25 ring-1 ring-inset ring-white/20 transition-all hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]"
      >
        {{ t('quiz.backToBanks') }}
      </button>
    </LiquidGlass>
  </div>
</template>

<script setup lang="ts">
import { computed, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { FileText } from '@/components/icons'
import QuizPlayer from '@/components/QuizPlayer.vue'
import LiquidGlass from '@/components/LiquidGlass.vue'
import { useBankStore } from '../stores/bankStore'
import { useLanguage } from '@/composables/useLanguage'
import { useAppearance } from '@/composables/useAppearance'

interface Props {
  bankId?: string
  isExamMode?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  bankId: undefined,
  isExamMode: false
})

const router = useRouter()
const route = useRoute()
const bankStore = useBankStore()
const { t } = useLanguage()
const { hasPhotoBg } = useAppearance()

// 从 props 或路由参数获取题库ID
const currentBankId = computed(() => props.bankId || (route.params.bankId as string))

// 获取当前题库
const bank = computed(() => bankStore.getBankById.value(currentBankId.value))

// 获取筛选的题目
const filteredQuestions = computed(() => bankStore.filteredQuestions.value)

// 如果题库不存在，响应式跳转到题库页面
watch(
  bank,
  (currentBank) => {
    if (!currentBank) {
      router.replace('/dashboard')
    }
  },
  { immediate: true }
)

// 模拟考试模式下刷新页面或切换题库时自动重新抽题
watch(
  [bank, () => props.isExamMode],
  ([currentBank, examMode], prev) => {
    if (!currentBank) return
    const prevBank = prev?.[0]
    const switchedBank = !!prevBank && prevBank.id !== currentBank.id
    if (examMode && (!bankStore.filteredQuestions.value || switchedBank)) {
      const generated = bankStore.generateExamQuestions(currentBank.id)
      bankStore.setFilteredQuestions(generated)
    }
  },
  { immediate: true }
)

const handleExit = () => {
  // 清除筛选的题目
  bankStore.clearFilteredQuestions()
  // 返回题库页面
  router.push('/dashboard')
}
</script>