import type { Option, QuestionItem } from '@/types/types'

/**
 * Standard 5-type JSON template for users & AI generation.
 * Clean, platform-neutral, and covers all supported question types.
 */
export const STANDARD_FORMAT_JSON = {
  name: '示例复习题库',
  items: [
    {
      id: 1,
      type: '单选',
      title: 'TCP 和 UDP 的主要区别中，下列哪项描述是正确的？',
      options: [
        { label: 'A', text: 'TCP 是无连接的，UDP 是面向连接的' },
        { label: 'B', text: 'TCP 提供可靠传输，UDP 提供尽力而为的传输' },
        { label: 'C', text: 'TCP 只能传输文本，UDP 只能传输视频' },
        { label: 'D', text: 'UDP 具有拥塞控制机制，TCP 没有' }
      ],
      correctAnswer: ['B'],
      explanation: 'TCP 面向连接并提供可靠交付、流量控制与拥塞控制；UDP 无连接、开销小、不保证可靠交付。'
    },
    {
      id: 2,
      type: '多选',
      title: '以下哪些属于操作系统中进程调度常见的算法？',
      options: [
        { label: 'A', text: '先来先服务 (FCFS)' },
        { label: 'B', text: '时间片轮转 (RR)' },
        { label: 'C', text: '冒泡排序 (Bubble Sort)' },
        { label: 'D', text: '短作业优先 (SJF)' }
      ],
      correctAnswer: ['A', 'B', 'D'],
      explanation: '冒泡排序属于通用排序算法，不是进程调度算法。'
    },
    {
      id: 3,
      type: '判断',
      title: 'HTTP/1.1 默认开启持久连接（Keep-Alive）。',
      options: [
        { label: 'true', text: '正确' },
        { label: 'false', text: '错误' }
      ],
      correctAnswer: ['正确'],
      explanation: 'HTTP/1.1 默认启用持久连接，以减少频繁建立和断开 TCP 连接的开销。'
    },
    {
      id: 4,
      type: '填空',
      title: '银行家算法中，当进程提出的资源请求会导致系统从 ____ 状态进入 ____ 状态时，系统会拒绝该请求。',
      options: [],
      correctAnswer: ['安全', '不安全'],
      explanation: '银行家算法在分配资源前先做安全性检查，避免系统进入不安全状态从而引发死锁。'
    },
    {
      id: 5,
      type: '简答',
      title: '简述死锁产生的四个必要条件。',
      options: [],
      correctAnswer: [
        '1. 互斥条件：资源一次只能被一个进程使用。\n2. 请求与保持条件：进程持有至少一个资源的同时又请求新的资源。\n3. 不可剥夺条件：已分配的资源在进程使用完前不能被强行剥夺。\n4. 循环等待条件：存在进程资源的环形等待链。'
      ],
      explanation: '破坏任意一个必要条件即可预防死锁。'
    }
  ]
}

export function buildAIPrompt(lang: 'cn' | 'en'): string {
  const jsonTemplate = JSON.stringify(STANDARD_FORMAT_JSON, null, 2)
  if (lang === 'en') {
    return [
      'Please convert my study notes / document / questions into a JSON question bank following the exact structure below.',
      '',
      'Rules:',
      '1. Output valid JSON only (inside a ```json code block is fine, no extra commentary).',
      '2. Supported "type" values: "单选" (single choice), "多选" (multiple choice), "判断" (true/false), "填空" (fill-in-the-blank), "简答" (short answer).',
      '3. For "单选" / "多选", put option letters (e.g. ["B"] or ["A", "C"]) or full option text in "correctAnswer".',
      '4. For "判断", use ["正确"] or ["错误"] (or ["True"]/["False"]).',
      '5. For "填空", list each blank answer in order inside "correctAnswer" and use "____" for blanks in "title".',
      '6. For "简答", put the reference answer in "correctAnswer" as a single string element.',
      '7. Include a brief "explanation" for each question if helpful.',
      '',
      'JSON Template:',
      '```json',
      jsonTemplate,
      '```',
      '',
      'Here are my study materials / questions:'
    ].join('\n')
  }

  return [
    '请将我提供的学习资料 / 文档 / 题目整理并转换为下方标准 JSON 题库格式：',
    '',
    '要求：',
    '1. 仅输出合法 JSON（可放在 ```json 代码块中），不要在 JSON 外夹杂多余说明。',
    '2. 支持的题型（type）："单选"、"多选"、"判断"、"填空"、"简答"。',
    '3. 单选/多选题的 correctAnswer 可填写选项字母（如 ["B"] 或 ["A", "C"]）或完整选项文本。',
    '4. 判断题的 correctAnswer 填 ["正确"] 或 ["错误"]。',
    '5. 填空题在题干中用 "____" 标出空位，并按顺序把每个空的答案依次写入 correctAnswer 数组。',
    '6. 简答题将参考答案作为单个字符串放入 correctAnswer 数组，可附带简洁的 explanation（解析）。',
    '7. 如果资料中没有标准答案，请帮我补全准确的答案和简短解析。',
    '',
    '标准 JSON 模板：',
    '```json',
    jsonTemplate,
    '```',
    '',
    '以下是我的复习资料 / 题目：'
  ].join('\n')
}

/**
 * Normalize text for robust comparison across full-width chars, CJK radicals, punctuation, and whitespace.
 */
export function normalizeText(s: string): string {
  return String(s ?? '')
    .trim()
    .toLowerCase()
    .replace(/[\uff01-\uff5e]/g, (ch) => String.fromCharCode(ch.charCodeAt(0) - 0xfee0))
    .replace(/[\u2f00-\u2fff]/g, (ch) => {
      const code = ch.charCodeAt(0)
      const mapping: Record<number, string> = {
        0x2f42: '文',
        0x2f06: '人',
        0x2f08: '入',
        0x2f0a: '刀',
        0x2f0b: '力',
        0x2f11: '口',
        0x2f1c: '大',
        0x2f1d: '女',
        0x2f1f: '子',
        0x2f24: '心',
        0x2f2c: '手',
        0x2f38: '水',
        0x2f3a: '火',
        0x2f3e: '田',
        0x2f52: '网',
        0x2f5f: '糸',
        0x2f70: '艸',
        0x2f75: '言',
        0x2f8a: '金'
      }
      return mapping[code] || ch
    })
    .replace(/。/g, '.')
    .replace(/，/g, ',')
    .replace(/：/g, ':')
    .replace(/？/g, '?')
    .replace(/！/g, '!')
    .replace(/（/g, '(')
    .replace(/）/g, ')')
    .replace(/\s+/g, ' ')
    .replace(/[“”‘’]/g, '"')
    .replace(/[、]/g, ',')
    .replace(/[.,;:!?]+$/, '')
    .normalize('NFKC')
}

export function normalizeJudgmentValue(val: string): 'true' | 'false' | null {
  const cleaned = normalizeText(val)
    .replace(/^(true|false)[\s.:、]+/i, (_, boolWord: string) => `${boolWord.toLowerCase()} `)
    .trim()
  if (/^(true|t|对|正确|是|yes|y|√|✔|1)$/.test(cleaned) || /^true\b/.test(cleaned) || cleaned === '正确' || cleaned === '对') {
    return 'true'
  }
  if (/^(false|f|错|错误|否|no|n|×|✕|✗|0)$/.test(cleaned) || /^false\b/.test(cleaned) || cleaned === '错误' || cleaned === '错') {
    return 'false'
  }
  return null
}

export function isJudgmentQuestion(q: Pick<QuestionItem, 'type' | 'options'>): boolean {
  const type = String(q.type || '').trim()
  if (/判断|true\s*\/?\s*false|t\s*\/\s*f|boolean/i.test(type)) return true
  if (q.options && q.options.length === 2) {
    const j0 = normalizeJudgmentValue(q.options[0]?.text || q.options[0]?.label || '')
    const j1 = normalizeJudgmentValue(q.options[1]?.text || q.options[1]?.label || '')
    if ((j0 === 'true' && j1 === 'false') || (j0 === 'false' && j1 === 'true')) {
      return true
    }
  }
  return false
}

export function isMultiSelectQuestion(q: Pick<QuestionItem, 'type'>): boolean {
  const type = String(q.type || '').trim()
  return /多选|不定项|multiple/i.test(type)
}

export function isShortAnswerQuestion(q: Pick<QuestionItem, 'type'>): boolean {
  const type = String(q.type || '').trim()
  return /简答|问答|论述|名词解释|计算|编程|主观|应用|综合|short\s*answer|essay|subjective/i.test(type)
}

export function isFillBlankQuestion(q: Pick<QuestionItem, 'type'>): boolean {
  const type = String(q.type || '').trim()
  return /填空|fill|blank/i.test(type)
}

/**
 * Determine if a single option matches the question's correctAnswer array.
 * Handles full option text, option label ("A", "B"), combined multi-select labels ("AC"),
 * and judgment synonyms ("正确"/"对"/"True").
 */
export function isOptionCorrect(q: Pick<QuestionItem, 'type' | 'options' | 'correctAnswer'>, opt: Option): boolean {
  const correct = q.correctAnswer || []
  if (correct.length === 0) return false

  const optTextNorm = normalizeText(opt.text)
  const optLabelNorm = normalizeText(opt.label)
  const judgment = isJudgmentQuestion(q)
  const optJudge = judgment ? (normalizeJudgmentValue(opt.text) ?? normalizeJudgmentValue(opt.label)) : null

  for (const raw of correct) {
    const ansNorm = normalizeText(raw)
    if (!ansNorm) continue
    if (ansNorm === optTextNorm) return true
    if (optLabelNorm && ansNorm === optLabelNorm) return true
    if (judgment && optJudge) {
      const ansJudge = normalizeJudgmentValue(raw)
      if (ansJudge && ansJudge === optJudge) return true
    }
    // Support combined letters like "ABD" or "A,B,D" when option label is a single A-Z letter
    if (/^[a-z]$/.test(optLabelNorm)) {
      const compact = raw.replace(/[\s,，、;；]+/g, '').toLowerCase()
      if (/^[a-z]{2,}$/.test(compact) && compact.includes(optLabelNorm)) {
        return true
      }
    }
  }
  return false
}

/**
 * Canonicalize option-based answers (single, multi, judgment) into matching option texts
 * so imported JSONs with ["A"] or ["true"] work seamlessly everywhere.
 */
function canonicalizeOptionAnswers(rawAnswers: string[], options: Option[], judgment: boolean): string[] {
  if (options.length === 0) return rawAnswers

  const resolved: string[] = []
  const pushUnique = (text: string) => {
    if (!resolved.includes(text)) resolved.push(text)
  }

  for (const raw of rawAnswers) {
    const trimmed = String(raw ?? '').trim()
    if (!trimmed) continue

    // Exact matches take precedence over punctuation-insensitive matching.
    const exactTextMatch = options.find((o) => o.text === trimmed)
    if (exactTextMatch) {
      pushUnique(exactTextMatch.text)
      continue
    }

    // 1. Direct text match
    const textMatch = options.find((o) => normalizeText(o.text) === normalizeText(trimmed))
    if (textMatch) {
      pushUnique(textMatch.text)
      continue
    }

    // 2. Direct label match (e.g. "A", "true")
    const labelMatch = options.find((o) => o.label && normalizeText(o.label) === normalizeText(trimmed))
    if (labelMatch) {
      pushUnique(labelMatch.text)
      continue
    }

    // 3. Judgment synonym match ("正确"/"对"/"True" -> option text)
    if (judgment) {
      const jVal = normalizeJudgmentValue(trimmed)
      if (jVal) {
        const jMatch = options.find(
          (o) => (normalizeJudgmentValue(o.text) ?? normalizeJudgmentValue(o.label)) === jVal
        )
        if (jMatch) {
          pushUnique(jMatch.text)
          continue
        }
      }
    }

    // 4. Multi-letter string like "ACD" or "A, C, D"
    const compactLetters = trimmed.replace(/[\s,，、;；]+/g, '').toUpperCase()
    if (/^[A-Z]{2,}$/.test(compactLetters)) {
      let matchedAny = false
      for (const ch of compactLetters) {
        const chMatch = options.find((o) => o.label.toUpperCase() === ch)
        if (chMatch) {
          pushUnique(chMatch.text)
          matchedAny = true
        }
      }
      if (matchedAny) continue
    }

    // Fallback: keep raw string
    pushUnique(trimmed)
  }

  return resolved
}

function normalizeQuestionType(rawType: unknown, options: Option[], correctAnswer: string[]): string {
  const t = String(rawType ?? '').trim()
  if (t) {
    if (/^单选|single/i.test(t)) return '单选'
    if (/^多选|不定项|multiple/i.test(t)) return '多选'
    if (/^判断|true\s*\/?\s*false|t\s*\/\s*f|boolean/i.test(t)) return '判断'
    if (/^填空|fill|blank/i.test(t)) return '填空'
    if (/^简答|问答|论述|主观|short\s*answer|essay/i.test(t)) return '简答'
    return t
  }
  // Infer when type is omitted
  if (options.length === 2) {
    const j0 = normalizeJudgmentValue(options[0].text || options[0].label)
    const j1 = normalizeJudgmentValue(options[1].text || options[1].label)
    if ((j0 === 'true' && j1 === 'false') || (j0 === 'false' && j1 === 'true')) return '判断'
  }
  if (options.length > 0) {
    return correctAnswer.length > 1 ? '多选' : '单选'
  }
  return '填空'
}

function normalizeOptions(rawOptions: unknown, isJudgment: boolean): Option[] {
  if (Array.isArray(rawOptions) && rawOptions.length > 0) {
    return rawOptions
      .map((item, idx): Option | null => {
        if (typeof item === 'string') {
          const m = item.trim().match(/^([A-Z])\s*[.、．)\）]\s*(.*)$/)
          if (m) return { label: m[1], text: m[2].trim() }
          return { label: String.fromCharCode(65 + idx), text: item.trim() }
        }
        if (item && typeof item === 'object') {
          const obj = item as Record<string, unknown>
          const text = String(obj.text ?? obj.content ?? obj.value ?? '').trim()
          const label = String(obj.label ?? obj.key ?? String.fromCharCode(65 + idx)).trim()
          if (!text && !label) return null
          return { label: label || String.fromCharCode(65 + idx), text: text || label }
        }
        return null
      })
      .filter((o): o is Option => o !== null)
  }

  if (isJudgment) {
    return [
      { label: 'true', text: '正确' },
      { label: 'false', text: '错误' }
    ]
  }

  return []
}

function normalizeAnswerArray(raw: unknown): string[] {
  if (Array.isArray(raw)) {
    return raw.map((v) => String(v ?? '').trim()).filter(Boolean)
  }
  if (typeof raw === 'boolean') {
    return [raw ? '正确' : '错误']
  }
  if (typeof raw === 'string' && raw.trim()) {
    return [raw.trim()]
  }
  if (typeof raw === 'number') {
    return [String(raw)]
  }
  return []
}

/**
 * Extract JSON from raw text, tolerating Markdown code fences and leading/trailing AI commentary.
 */
export function extractJsonFromText(rawText: string): unknown {
  const trimmed = rawText.trim()
  if (!trimmed) {
    throw new SyntaxError('Empty input')
  }

  // 1. Direct JSON parse
  try {
    return JSON.parse(trimmed)
  } catch {
    // continue
  }

  // 2. Markdown ```json ... ``` or ``` ... ``` block
  const fenceMatch = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/i)
  if (fenceMatch && fenceMatch[1]) {
    try {
      return JSON.parse(fenceMatch[1].trim())
    } catch {
      // continue
    }
  }

  // 3. Slice from first { or [ to matching last } or ]
  const firstObj = trimmed.indexOf('{')
  const firstArr = trimmed.indexOf('[')
  const start =
    firstObj === -1 ? firstArr : firstArr === -1 ? firstObj : Math.min(firstObj, firstArr)
  if (start !== -1) {
    const openChar = trimmed[start]
    const closeChar = openChar === '{' ? '}' : ']'
    const end = trimmed.lastIndexOf(closeChar)
    if (end > start) {
      return JSON.parse(trimmed.slice(start, end + 1))
    }
  }

  throw new SyntaxError('Unable to parse JSON')
}

export interface ParsedBankPayload {
  suggestedName?: string
  source?: string
  items: QuestionItem[]
}

export class InvalidBankFormatError extends Error {
  constructor(message = 'Invalid question bank format') {
    super(message)
    this.name = 'InvalidBankFormatError'
  }
}

/**
 * Parse and normalize imported bank JSON.
 * Supports:
 *  - { items: [...] }
 *  - { questions: [...] }
 *  - bare array [...]
 *  - optional name, explanation, answer/correctAnswer, missing id/images/selectedAnswer
 */
export function parseQuestionBankInput(rawText: string): ParsedBankPayload {
  const data = extractJsonFromText(rawText)

  let rawList: unknown[] | null = null
  let suggestedName: string | undefined
  let source: string | undefined

  if (Array.isArray(data)) {
    rawList = data
  } else if (data && typeof data === 'object') {
    const obj = data as Record<string, unknown>
    if (Array.isArray(obj.items)) {
      rawList = obj.items
    } else if (Array.isArray(obj.questions)) {
      rawList = obj.questions
    }
    if (typeof obj.name === 'string' && obj.name.trim()) {
      suggestedName = obj.name.trim()
    } else if (typeof obj.title === 'string' && obj.title.trim()) {
      suggestedName = obj.title.trim()
    }
    if (typeof obj.source === 'string' && obj.source.trim()) {
      source = obj.source.trim()
    }
  }

  if (!rawList || rawList.length === 0) {
    throw new InvalidBankFormatError('Missing or empty items array')
  }

  const items: QuestionItem[] = []
  rawList.forEach((rawItem, idx) => {
    if (!rawItem || typeof rawItem !== 'object') return
    const q = rawItem as Record<string, unknown>
    const title = String(q.title ?? q.question ?? q.stem ?? '').trim()
    if (!title) return

    const rawCorrect = normalizeAnswerArray(q.correctAnswer ?? q.answer ?? q.answers)
    const rawSelected = normalizeAnswerArray(q.selectedAnswer)
    const prelimJudgment =
      typeof q.type === 'string' && /判断|true\s*\/?\s*false|t\s*\/\s*f|boolean/i.test(q.type)
    const options = normalizeOptions(q.options, prelimJudgment)
    const type = normalizeQuestionType(q.type, options, rawCorrect)
    const judgment = isJudgmentQuestion({ type, options })
    const finalOptions = options.length > 0 ? options : normalizeOptions([], judgment)
    const finalCorrect =
      finalOptions.length > 0 ? canonicalizeOptionAnswers(rawCorrect, finalOptions, judgment) : rawCorrect

    const images = Array.isArray(q.images)
      ? q.images.map((img) => String(img ?? '').trim()).filter(Boolean)
      : []

    const explanation =
      typeof q.explanation === 'string' && q.explanation.trim()
        ? q.explanation.trim()
        : typeof q.analysis === 'string' && q.analysis.trim()
          ? q.analysis.trim()
          : undefined

    items.push({
      id: idx + 1,
      type,
      title,
      options: finalOptions,
      correctAnswer: finalCorrect,
      selectedAnswer: rawSelected,
      images,
      ...(explanation ? { explanation } : {})
    })
  })

  if (items.length === 0) {
    throw new InvalidBankFormatError('No valid questions found')
  }

  return { suggestedName, source, items }
}
