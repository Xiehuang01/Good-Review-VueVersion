import { ref, computed } from 'vue'
import type { QuestionBank, QuestionItem } from '@/types/types'
let DEFAULT_BANKS: QuestionBank[] = []
let defaultBanksUnavailable = false

export async function prepareDefaultBanks(): Promise<void> {
  let needed = false
  try {
    const version = localStorage.getItem('cx_quiz_version')
    const saved = localStorage.getItem('cx_quiz_banks')
    if (saved === null || version !== '1.0.1') needed = true
    else {
      try {
        needed = !Array.isArray(JSON.parse(saved))
      } catch {
        needed = true
      }
    }
  } catch {
    needed = true
  }
  if (needed) {
    try {
      DEFAULT_BANKS = (await import('@/constants/constants')).DEFAULT_BANKS
    } catch (e) {
      console.error('Failed to load default banks:', e)
      defaultBanksUnavailable = true
    }
  }
}

// 版本号，每次更新题库时递增
const DATA_VERSION = '1.0.1'

// 全局状态
const banks = ref<QuestionBank[]>([])
const filteredQuestions = ref<QuestionItem[] | undefined>(undefined)
let initialized = false

const STORAGE_BANKS_KEY = 'cx_quiz_banks'
const STORAGE_VERSION_KEY = 'cx_quiz_version'

const isUserBank = (item: unknown): item is QuestionBank => {
  if (!item || typeof item !== 'object') return false
  const candidate = item as Partial<QuestionBank>
  return (
    typeof candidate.id === 'string' &&
    !candidate.id.startsWith('default-') &&
    typeof candidate.name === 'string' &&
    Array.isArray(candidate.questions)
  )
}

// 保存到localStorage，始终持久化（包含空数组 []）
const saveBanks = (): boolean => {
  // Preserve saved data if the default banks could not be downloaded.
  if (defaultBanksUnavailable && DEFAULT_BANKS.length === 0) return false
  try {
    localStorage.setItem(STORAGE_BANKS_KEY, JSON.stringify(banks.value))
    return true
  } catch (e) {
    console.error('Failed to save banks to localStorage:', e)
    return false
  }
}

const saveVersion = (): void => {
  if (defaultBanksUnavailable && DEFAULT_BANKS.length === 0) return
  try {
    localStorage.setItem(STORAGE_VERSION_KEY, DATA_VERSION)
  } catch (e) {
    console.error('Failed to save data version to localStorage:', e)
  }
}

// 初始化数据（仅执行一次）
const initializeBanks = () => {
  if (initialized) return
  initialized = true

  let savedVersion: string | null = null
  let saved: string | null = null
  try {
    savedVersion = localStorage.getItem(STORAGE_VERSION_KEY)
    saved = localStorage.getItem(STORAGE_BANKS_KEY)
  } catch (e) {
    console.error('Failed to access localStorage:', e)
    banks.value = [...DEFAULT_BANKS]
    return
  }

  // 首次访问，无保存数据：加载默认题库并持久化
  if (saved === null) {
    banks.value = [...DEFAULT_BANKS]
    saveBanks()
    saveVersion()
    return
  }

  // 版本升级：保留用户自定义导入的题库，与更新后的默认题库合并并持久化
  if (savedVersion !== DATA_VERSION) {
    let userBanks: QuestionBank[] = []
    try {
      const parsed = JSON.parse(saved)
      if (Array.isArray(parsed)) {
        userBanks = parsed.filter(isUserBank)
      }
    } catch (e) {
      console.error('Failed to parse saved banks during version upgrade:', e)
    }
    banks.value = [...userBanks, ...DEFAULT_BANKS]
    saveBanks()
    saveVersion()
    return
  }

  // 版本匹配：尊重已保存数组（包括用户主动清空后的 []）
  try {
    const parsed = JSON.parse(saved)
    if (Array.isArray(parsed)) {
      banks.value = parsed
    } else {
      banks.value = [...DEFAULT_BANKS]
      saveBanks()
    }
  } catch (e) {
    console.error('Failed to load banks:', e)
    banks.value = [...DEFAULT_BANKS]
    saveBanks()
  }
}

// Store composable
export function useBankStore() {
  // 初始化（只在第一次调用时执行）
  initializeBanks()

  // 计算属性
  const getBankById = computed(() => {
    return (id: string) => banks.value.find(bank => bank.id === id)
  })

  // 方法
  const addBank = (newBank: QuestionBank): boolean => {
    const previous = banks.value
    const names = new Set(previous.map((bank) => bank.name))
    let name = newBank.name
    for (let suffix = 2; names.has(name); suffix++) {
      name = newBank.name + ' (' + suffix + ')'
    }
    const bankToAdd = name === newBank.name ? newBank : { ...newBank, name }
    banks.value = [bankToAdd, ...previous]
    if (!saveBanks()) {
      banks.value = previous
      return false
    }
    return true
  }

  const removeBank = (id: string): boolean => {
    const previous = banks.value
    banks.value = previous.filter(bank => bank.id !== id)
    if (!saveBanks()) {
      banks.value = previous
      return false
    }
    return true
  }

  const setFilteredQuestions = (questions: QuestionItem[]) => {
    filteredQuestions.value = questions
  }

  const clearFilteredQuestions = () => {
    filteredQuestions.value = undefined
  }

  // 模拟考试题目生成
  const generateExamQuestions = (bankId: string): QuestionItem[] => {
    const bank = banks.value.find(b => b.id === bankId)
    if (!bank || bank.questions.length === 0) return []

    // 随机抽取题目的辅助函数
    const shuffleArray = <T>(array: T[]): T[] => {
      const shuffled = [...array]
      for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
      }
      return shuffled
    }

    // 每道题最多归入一个题型桶，防止复合题型名称导致重复抽题
    const choiceBucket: QuestionItem[] = []
    const judgmentBucket: QuestionItem[] = []
    const fillBlankBucket: QuestionItem[] = []
    const shortAnswerBucket: QuestionItem[] = []
    const otherBucket: QuestionItem[] = []

    for (const q of bank.questions) {
      const type = String(q.type || '').trim()
      if (/单选|多选|选择|不定项|single|multiple/i.test(type)) {
        choiceBucket.push(q)
      } else if (/判断|true\s*\/?\s*false|t\s*\/\s*f|boolean/i.test(type)) {
        judgmentBucket.push(q)
      } else if (/填空|fill|blank/i.test(type)) {
        fillBlankBucket.push(q)
      } else if (/简答|问答|论述|名词解释|计算|编程|主观|应用|综合|short\s*answer|essay|subjective/i.test(type)) {
        shortAnswerBucket.push(q)
      } else {
        otherBucket.push(q)
      }
    }

    // 按题型顺序抽取：选择(20) -> 判断(15) -> 填空(10) -> 简答(5) -> 其他自定义题型(10)
    const buckets: Array<{ items: QuestionItem[]; count: number }> = [
      { items: choiceBucket, count: 20 },
      { items: judgmentBucket, count: 15 },
      { items: fillBlankBucket, count: 10 },
      { items: shortAnswerBucket, count: 5 },
      { items: otherBucket, count: 10 }
    ]

    const examQuestions: QuestionItem[] = []
    for (const { items, count } of buckets) {
      if (items.length > 0) {
        const selectedCount = Math.min(count, items.length)
        examQuestions.push(...shuffleArray(items).slice(0, selectedCount))
      }
    }

    // 不打乱最终顺序，保持题型顺序
    return examQuestions
  }

  return {
    // 状态 - 直接返回响应式引用
    banks,
    filteredQuestions,
    
    // 计算属性
    getBankById,
    
    // 方法
    addBank,
    removeBank,
    setFilteredQuestions,
    clearFilteredQuestions,
    generateExamQuestions
  }
}