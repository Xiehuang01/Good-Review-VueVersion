<template>
  <BankDashboard
    :banks="bankStore.banks.value"
    @delete="handleRequestDelete"
    @start="handleStartQuiz"
    @exam="handleStartExam"
  />

  <!-- Delete Confirmation Modal -->
  <Teleport to="body">
    <div
      v-if="deleteTargetId"
      class="fixed inset-0 z-[100] flex items-center justify-center p-4"
      @click="deleteTargetId = null"
    >
      <div
        :class="[
          'absolute inset-0 animate-fade-in',
          hasPhotoBg ? 'bg-slate-950/[0.32]' : 'bg-slate-900/[0.18]'
        ]"
        aria-hidden="true"
      ></div>
      <LiquidGlass
        :radius="28"
        :thickness="80"
        :bezel="24"
        :blur="1.1"
        :specular-opacity="0.78"
        :specular-saturation="5.5"
        :tint="hasPhotoBg ? 'rgba(14, 18, 28, 0.58)' : 'rgba(255, 255, 255, 0.68)'"
        :class="[
          hasPhotoBg ? 'lg-modal-dark text-white' : 'lg-modal-light text-slate-800',
          'mobile-modal lg-keep-tint p-7 max-w-sm w-full animate-glass-in'
        ]"
        @click.stop
      >
        <div class="flex items-center gap-4 mb-4">
          <div
            :class="[
              'w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 border',
              hasPhotoBg
                ? 'bg-rose-500/20 border-rose-400/35 text-rose-300'
                : 'bg-red-100/70 border-red-200/60 text-red-600'
            ]"
          >
            <AlertTriangle :size="22" />
          </div>
          <h3 :class="['text-xl font-bold', hasPhotoBg ? 'text-white' : 'text-slate-800']">
            {{ t('dashboard.deleteConfirmTitle') }}
          </h3>
        </div>

        <p :class="['mb-7 font-medium leading-relaxed text-sm', hasPhotoBg ? 'text-white/75' : 'text-slate-600']">
          {{ t('dashboard.deleteConfirm') }}
        </p>

        <div class="flex gap-3 justify-end">
          <button
            type="button"
            @click="deleteTargetId = null"
            :class="[
              'px-5 py-2.5 rounded-xl font-bold transition-all active:scale-95',
              hasPhotoBg
                ? 'bg-white/[0.12] hover:bg-white/20 text-white/90 border border-white/20'
                : 'bg-slate-900/5 hover:bg-slate-900/10 text-slate-700 border border-slate-200/80'
            ]"
          >
            {{ t('common.cancel') }}
          </button>
          <button
            type="button"
            @click="confirmDelete"
            class="px-6 py-2.5 rounded-xl bg-rose-500 hover:bg-rose-400 text-white font-bold shadow-lg shadow-rose-500/30 ring-1 ring-inset ring-white/20 transition-all active:scale-95"
          >
            {{ t('common.delete') }}
          </button>
        </div>
      </LiquidGlass>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { AlertTriangle } from '@/components/icons'
import BankDashboard from '@/components/BankDashboard.vue'
import LiquidGlass from '@/components/LiquidGlass.vue'
import type { QuestionItem } from '@/types/types'
import { useBankStore } from '../stores/bankStore'
import { useLanguage } from '@/composables/useLanguage'
import { useAppearance } from '@/composables/useAppearance'

const router = useRouter()
const bankStore = useBankStore()
const { t } = useLanguage()
const { hasPhotoBg } = useAppearance()

const deleteTargetId = ref<string | null>(null)

const handleKeyDown = (e: KeyboardEvent) => {
  if (e.key === 'Escape' && deleteTargetId.value) {
    deleteTargetId.value = null
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeyDown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeyDown)
})

const handleRequestDelete = (id: string) => {
  deleteTargetId.value = id
}

const confirmDelete = () => {
  if (deleteTargetId.value) {
    bankStore.removeBank(deleteTargetId.value)
    deleteTargetId.value = null
  }
}

const handleStartQuiz = (id: string, selectedQuestions?: QuestionItem[]) => {
  // 设置选中的题目到store
  if (selectedQuestions) {
    bankStore.setFilteredQuestions(selectedQuestions)
  } else {
    bankStore.clearFilteredQuestions()
  }
  
  // 跳转到答题页面
  router.push(`/quiz/${id}`)
}

const handleStartExam = (id: string) => {
  // 生成模拟考试题目
  const examQuestions = bankStore.generateExamQuestions(id)
  
  if (examQuestions.length === 0) {
    // 如果没有题目，显示提示
    alert(t('dashboard.noExamQuestions'))
    return
  }
  
  // 设置考试题目到store
  bankStore.setFilteredQuestions(examQuestions)
  
  // 跳转到模拟考试页面
  router.push(`/exam/${id}`)
}
</script>