import { ref, provide, inject, watchEffect, type InjectionKey, type Ref } from 'vue'
import { translations, type Language } from '../constants/translations'

interface LanguageContext {
  language: Ref<Language>
  setLanguage: (lang: Language) => void
  t: (path: string) => string
}

const LANGUAGE_STORAGE_KEY = 'goodreview-language'
const LanguageKey: InjectionKey<LanguageContext> = Symbol('language')

function readStoredLanguage(): Language {
  try {
    const saved = localStorage.getItem(LANGUAGE_STORAGE_KEY)
    if (saved === 'en' || saved === 'cn') {
      return saved
    }
  } catch {
    /* ignore storage errors */
  }
  return 'cn' // Default to Chinese for Chaoxing users
}

export function provideLanguage() {
  const language = ref<Language>(readStoredLanguage())

  const setLanguage = (lang: Language) => {
    language.value = lang
    try {
      localStorage.setItem(LANGUAGE_STORAGE_KEY, lang)
    } catch {
      /* ignore storage errors */
    }
  }

  // Keep <html lang> in sync so the browser picks Simplified-Chinese glyph variants
  watchEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = language.value === 'cn' ? 'zh-CN' : 'en'
    }
  })

  const t = (path: string): string => {
    const keys = path.split('.')
    let current: unknown = translations[language.value]
    for (const key of keys) {
      if (current === null || current === undefined || typeof current !== 'object') {
        return path
      }
      current = (current as Record<string, unknown>)[key]
      if (current === undefined || current === null) {
        return path
      }
    }
    return typeof current === 'string' ? current : path
  }

  const context = {
    language,
    setLanguage,
    t
  }

  provide(LanguageKey, context)
  return context
}

export function useLanguage() {
  const context = inject(LanguageKey)
  if (!context) {
    throw new Error('useLanguage must be used within a component that provides language context')
  }
  return context
}