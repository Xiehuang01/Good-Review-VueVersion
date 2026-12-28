<template>
  <Importer @import="handleImport" />
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import Importer from '@/components/Importer.vue'
import type { QuestionBank } from '@/types/types'
import { useBankStore } from '../stores/bankStore'
import { useLanguage } from '@/composables/useLanguage'

const router = useRouter()
const bankStore = useBankStore()
const { t } = useLanguage()

const handleImport = (newBank: QuestionBank) => {
  if (!bankStore.addBank(newBank)) {
    alert(t('dashboard.storageFullError'))
    return
  }
  // 导入成功后跳转到题库页面
  router.push('/dashboard')
}
</script>