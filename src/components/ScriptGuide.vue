<template>
  <div class="max-w-5xl mx-auto space-y-8">
    <div class="text-center space-y-3 sm:space-y-4 pt-6 sm:pt-8">
      <h1 class="text-4xl sm:text-6xl font-black tracking-tight text-slate-800/90 drop-shadow-sm leading-[1.12]">
        {{ t('guide.title') }} <br class="sm:hidden" />
        <span :class="hasPhotoBg ? 'text-brand-300' : 'text-brand-600'">{{ t('guide.titleHighlight') }}</span>
      </h1>
      <p class="text-lg text-slate-600/90 max-w-none mx-auto leading-relaxed px-4 font-medium lg:whitespace-nowrap">
        {{ t('guide.subtitle') }}
      </p>
    </div>

    <div class="guide-grid grid md:grid-cols-2 gap-6 sm:gap-8">
      <!-- Step 1: AI Prompt & 5-Type JSON Format -->
      <div class="guide-column relative group max-lg:min-w-0">
        <LiquidGlass
          :radius="32"
          :thickness="76"
          :bezel="26"
          :blur="0.55"
          :specular-opacity="0.75"
          :specular-saturation="5.5"
          tint="rgba(255, 255, 255, 0.34)"
          class="p-6 sm:p-8 h-full flex flex-col"
        >
          <div class="flex items-center gap-4 mb-4">
            <div
              :class="[
                'w-12 h-12 rounded-2xl flex items-center justify-center shadow-sm shrink-0 border',
                hasPhotoBg
                  ? 'bg-white/15 border-white/25 text-brand-200'
                  : 'bg-brand-50/80 border-brand-200/50 text-brand-600'
              ]"
            >
              <Sparkles :size="24" :stroke-width="2.5" />
            </div>
            <h2 class="text-xl sm:text-2xl font-bold text-slate-800">{{ t('guide.step1.title') }}</h2>
          </div>

          <p class="text-slate-600 mb-4 leading-relaxed font-medium">
            {{ t('guide.step1.desc') }}
          </p>

          <div
            :class="[
              'guide-types inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl border text-xs font-bold mb-5 w-fit',
              hasPhotoBg
                ? 'bg-white/[0.12] border-white/20 text-brand-100'
                : 'bg-brand-50/70 border-brand-200/60 text-brand-700'
            ]"
          >
            <span>{{ t('guide.step1.supportedTypes') }}</span>
          </div>

          <div class="mt-auto space-y-3.5">
            <div class="bg-slate-950/65 backdrop-blur-md rounded-2xl p-4 relative group/code overflow-hidden border border-white/15 shadow-inner">
              <div class="absolute top-2.5 right-2.5">
                <div class="bg-white/10 border border-white/15 text-[10px] text-sky-200 font-bold px-2 py-0.5 rounded-md tracking-wider">JSON</div>
              </div>
              <pre class="guide-json-preview text-sky-200 font-mono text-[11px] leading-relaxed overflow-x-auto custom-scrollbar m-0"><code>{{ jsonPreview }}</code></pre>
            </div>

            <!-- Primary CTA + Skill download -->
            <div class="space-y-2.5">
              <button
                type="button"
                @click="handleCopyPrompt"
                class="w-full py-3.5 px-4 rounded-2xl bg-brand-500 hover:bg-brand-400 text-white font-bold text-sm transition-all shadow-lg shadow-brand-500/25 ring-1 ring-inset ring-white/25 flex items-center justify-center gap-2 active:scale-[0.98]"
              >
                <CheckCircle2 v-if="copiedPrompt" :size="18" class="shrink-0" />
                <Clipboard v-else :size="18" class="shrink-0" />
                <span>{{ copiedPrompt ? t('guide.step1.promptCopied') : t('guide.step1.copyPrompt') }}</span>
              </button>

              <button
                type="button"
                @click="handleDownloadSkill"
                class="w-full py-3 px-3 rounded-2xl glass-button text-brand-700 font-bold text-sm flex items-center justify-center gap-2 active:scale-[0.98]"
              >
                <CheckCircle2 v-if="downloadedSkill" :size="17" class="shrink-0" />
                <Download v-else :size="17" class="shrink-0" />
                <span>{{ downloadedSkill ? t('guide.step1.skillDownloaded') : t('guide.step1.downloadSkill') }}</span>
              </button>
              <p
                data-testid="skill-install-hint"
                :class="[
                  'mobile-break-text text-xs leading-relaxed font-medium text-center',
                  hasPhotoBg ? 'text-white' : 'text-slate-600'
                ]"
              >
                {{ t('guide.step1.skillInstall') }}
              </p>
            </div>

            <div class="flex items-center justify-center gap-2 text-xs font-bold text-slate-500 tracking-wide text-center pt-0.5">
              <ArrowDownCircle :size="14" class="shrink-0" />
              <span>{{ t('guide.step1.tip') }}</span>
            </div>
          </div>
        </LiquidGlass>
      </div>

      <!-- Step 2: 3 Steps to Start -->
      <div class="guide-column relative group max-lg:min-w-0">
        <LiquidGlass
          :radius="32"
          :thickness="76"
          :bezel="26"
          :blur="0.55"
          :specular-opacity="0.75"
          :specular-saturation="5.5"
          tint="rgba(255, 255, 255, 0.34)"
          class="p-6 sm:p-8 h-full flex flex-col"
        >
          <div class="flex items-center gap-4 mb-5">
            <div
              :class="[
                'w-12 h-12 rounded-2xl flex items-center justify-center shadow-sm shrink-0 border',
                hasPhotoBg
                  ? 'bg-white/15 border-white/25 text-accent-300'
                  : 'bg-accent-50/80 border-accent-200/50 text-accent-600'
              ]"
            >
              <Database :size="24" :stroke-width="2.5" />
            </div>
            <h2 class="text-xl sm:text-2xl font-bold text-slate-800">{{ t('guide.step2.title') }}</h2>
          </div>

          <div class="space-y-5 flex-1">
            <div class="flex items-start gap-4">
              <div
                :class="[
                  'w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm shadow-sm shrink-0 border',
                  hasPhotoBg
                    ? 'bg-white/15 border-white/25 text-white'
                    : 'bg-white/75 border-slate-200/70 text-slate-700'
                ]"
              >1</div>
              <div>
                <h3 class="font-bold text-slate-800 text-base mb-1">{{ t('guide.step2.goto') }}</h3>
                <p class="text-slate-600 text-sm font-medium">{{ t('guide.step2.gotoDesc') }}</p>
              </div>
            </div>

            <div class="flex items-start gap-4">
              <div
                :class="[
                  'w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm shadow-sm shrink-0 border',
                  hasPhotoBg
                    ? 'bg-white/15 border-white/25 text-white'
                    : 'bg-white/75 border-slate-200/70 text-slate-700'
                ]"
              >2</div>
              <div>
                <h3 class="font-bold text-slate-800 text-base mb-1">{{ t('guide.step2.panel') }}</h3>
                <p class="text-slate-600 text-sm font-medium">{{ t('guide.step2.panelDesc') }}</p>
              </div>
            </div>

            <div class="flex items-start gap-4">
              <div
                :class="[
                  'w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm shadow-sm shrink-0 border',
                  hasPhotoBg
                    ? 'bg-white/15 border-white/25 text-white'
                    : 'bg-white/75 border-slate-200/70 text-slate-700'
                ]"
              >3</div>
              <div>
                <h3 class="font-bold text-slate-800 text-base mb-1">{{ t('guide.step2.import') }}</h3>
                <p class="text-slate-600 text-sm font-medium">{{ t('guide.step2.importDesc') }}</p>
              </div>
            </div>
          </div>

          <div
            :class="[
              'mt-8 p-4 rounded-2xl border flex items-start gap-3 text-sm font-medium',
              hasPhotoBg
                ? 'bg-white/10 border-white/20 text-white/90'
                : 'bg-brand-50/60 border-brand-200/50 text-brand-900'
            ]"
          >
            <div class="mt-0.5 shrink-0">💡</div>
            <p>{{ t('guide.step2.tipBox') }}</p>
          </div>
        </LiquidGlass>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onUnmounted } from 'vue'
import { strToU8, zipSync, type Zippable } from 'fflate'
import { Clipboard, CheckCircle2, Sparkles, ArrowDownCircle, Database, Download } from '@/components/icons'
import LiquidGlass from './LiquidGlass.vue'
import { useLanguage } from '../composables/useLanguage'
import { useAppearance } from '../composables/useAppearance'
import { buildAIPrompt } from '@/utils/questionParser'
const skillFolder = 'good-review-bank-generator'
const skillFiles = import.meta.glob<string>(
  ['../../.agents/skills/good-review-bank-generator/**/*', '!../../.agents/skills/good-review-bank-generator/**/.DS_Store'],
  { query: '?raw', import: 'default', eager: true }
)

const { t, language } = useLanguage()
const { hasPhotoBg } = useAppearance()
const copiedPrompt = ref(false)
const downloadedSkill = ref(false)

let promptTimer: ReturnType<typeof setTimeout> | null = null
let skillTimer: ReturnType<typeof setTimeout> | null = null

const jsonPreview = `{
  "name": "示例复习题库",
  "items": [
    { "type": "单选", "title": "...", "options": [...], "correctAnswer": ["B"], "explanation": "..." },
    { "type": "多选", "title": "...", "options": [...], "correctAnswer": ["A", "B"], "explanation": "..." },
    { "type": "判断", "title": "...", "correctAnswer": ["正确"], "explanation": "..." },
    { "type": "填空", "title": "... ____ ...", "correctAnswer": ["安全", "不安全"] },
    { "type": "简答", "title": "...", "correctAnswer": ["参考答案..."], "explanation": "..." }
  ]
}`

const copyTextToClipboard = async (text: string): Promise<boolean> => {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text)
      return true
    } catch {
      // Fall through to legacy execCommand fallback
    }
  }

  let textArea: HTMLTextAreaElement | null = null
  try {
    textArea = document.createElement('textarea')
    textArea.value = text
    textArea.setAttribute('readonly', '')
    textArea.className = 'fixed -left-[9999px] top-0 opacity-0 pointer-events-none'
    document.body.appendChild(textArea)
    textArea.select()
    return document.execCommand('copy')
  } catch (fallbackErr) {
    console.error('Failed to copy text:', fallbackErr)
    return false
  } finally {
    if (textArea && textArea.parentNode) {
      textArea.parentNode.removeChild(textArea)
    }
  }
}

const handleCopyPrompt = async () => {
  const promptText = buildAIPrompt(language.value)
  const ok = await copyTextToClipboard(promptText)
  if (!ok) return

  copiedPrompt.value = true
  if (promptTimer !== null) clearTimeout(promptTimer)
  promptTimer = setTimeout(() => {
    copiedPrompt.value = false
    promptTimer = null
  }, 2000)
}

const handleDownloadSkill = () => {
  const marker = '/' + skillFolder + '/'
  const files: Zippable = {}
  const paths = Object.keys(skillFiles).sort((a, b) => {
    const aMain = a.endsWith(marker + 'SKILL.md')
    const bMain = b.endsWith(marker + 'SKILL.md')
    if (aMain !== bMain) return aMain ? -1 : 1
    return a.localeCompare(b)
  })
  for (const path of paths) {
    const relativePath = path.slice(path.indexOf(marker) + marker.length)
    files[skillFolder + '/' + relativePath] = strToU8(skillFiles[path])
  }
  const archive = zipSync(files, {
    level: 6,
    mtime: new Date(),
    os: 3,
    attrs: 0o100644 << 16
  })
  const blob = new Blob([archive], { type: 'application/zip' })
  const url = URL.createObjectURL(blob)
  let link: HTMLAnchorElement | null = null
  try {
    link = document.createElement('a')
    link.href = url
    link.download = skillFolder + '.zip'
    document.body.appendChild(link)
    link.click()
  } finally {
    if (link && link.parentNode) {
      link.parentNode.removeChild(link)
    }
    setTimeout(() => URL.revokeObjectURL(url), 1000)
  }

  downloadedSkill.value = true
  if (skillTimer !== null) clearTimeout(skillTimer)
  skillTimer = setTimeout(() => {
    downloadedSkill.value = false
    skillTimer = null
  }, 2000)
}

onUnmounted(() => {
  if (promptTimer !== null) {
    clearTimeout(promptTimer)
    promptTimer = null
  }
  if (skillTimer !== null) {
    clearTimeout(skillTimer)
    skillTimer = null
  }
})
</script>