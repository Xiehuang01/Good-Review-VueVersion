import type { Option } from '@/types/types'
import { isJudgmentQuestion } from '@/utils/questionParser'
import { translations, type Language } from '@/constants/translations'

export interface AIConfig {
  platform: string
  apiKey: string
  model: string
}

export interface AskQuestionParams {
  question: string
  options?: Array<Option | string>
  questionType?: string
  correctAnswer?: string[]
  lang?: Language
  signal?: AbortSignal
}

interface ChatMessage {
  role: 'user' | 'assistant' | 'system'
  content: string
}

interface SiliconFlowMessage {
  content?: string | null
  reasoning_content?: string | null
}

interface SiliconFlowResponse {
  choices?: Array<{
    message?: SiliconFlowMessage
  }>
}

const REQUEST_TIMEOUT_MS = 30_000

export class AIService {
  private config: AIConfig | null = null

  constructor() {
    this.loadConfig()
  }

  private loadConfig() {
    try {
      const saved = localStorage.getItem('ai-config')
      if (saved) {
        const parsed = JSON.parse(saved)
        if (parsed && typeof parsed === 'object') {
          this.config = {
            platform: String(parsed.platform || 'siliconflow'),
            apiKey: String(parsed.apiKey || ''),
            model: ['deepseek-ai/DeepSeek-V4-Flash', 'zai-org/GLM-5.3-Flash'].includes(parsed.model) ? String(parsed.model) : 'deepseek-ai/DeepSeek-V4-Flash'
          }
        }
      }
    } catch (error) {
      console.error('Failed to load AI config:', error)
    }
  }

  public updateConfig(config: AIConfig) {
    this.config = { ...config }
  }

  public hasValidConfig(): boolean {
    return !!(this.config?.apiKey?.trim())
  }

  public async askQuestion(params: AskQuestionParams): Promise<string>
  public async askQuestion(
    question: string,
    options?: Array<Option | string>,
    extra?: Omit<AskQuestionParams, 'question' | 'options'>
  ): Promise<string>
  public async askQuestion(
    questionOrParams: string | AskQuestionParams,
    options: Array<Option | string> = [],
    extra: Omit<AskQuestionParams, 'question' | 'options'> = {}
  ): Promise<string> {
    const params: AskQuestionParams =
      typeof questionOrParams === 'string'
        ? { question: questionOrParams, options, ...extra }
        : questionOrParams

    const lang: Language = params.lang === 'en' ? 'en' : 'cn'
    const aiMessages = translations[lang].app.ai

    if (!this.hasValidConfig()) {
      throw new Error(aiMessages.noConfig)
    }

    if (this.config!.platform === 'siliconflow') {
      return this.callSiliconFlow({ ...params, lang })
    }

    throw new Error(aiMessages.unsupportedPlatform)
  }

  private isReasoningModel(model: string): boolean {
    return /deepseek-r1|(?:^|[-_/])r1(?:$|[-_/])/i.test(model)
  }

  private async callSiliconFlow(params: AskQuestionParams & { lang: Language }): Promise<string> {
    const { lang, signal } = params
    const aiMessages = translations[lang].app.ai
    const model = this.config!.model || 'deepseek-ai/DeepSeek-V4-Flash'
    const maxTokens = this.isReasoningModel(model) ? 2048 : 800

    const systemPrompt =
      lang === 'en'
        ? 'You are a concise, accurate study assistant. Explain the answer clearly with key reasoning and concepts, avoiding unnecessary verbosity.'
        : '你是一个专业的学习助手。请用简洁明了的方式回答问题，直接说明答案和关键理由，不要冗长的解释。'

    const messages: ChatMessage[] = [
      {
        role: 'system',
        content: systemPrompt
      },
      {
        role: 'user',
        content: this.formatQuestionForAI(params)
      }
    ]

    if (signal?.aborted) {
      throw new DOMException('Aborted', 'AbortError')
    }

    const controller = new AbortController()
    let timedOut = false
    const timeoutId = setTimeout(() => {
      timedOut = true
      controller.abort()
    }, REQUEST_TIMEOUT_MS)

    const onExternalAbort = () => {
      controller.abort()
    }
    signal?.addEventListener('abort', onExternalAbort, { once: true })

    try {
      const response = await fetch('https://api.siliconflow.cn/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.config!.apiKey}`
        },
        body: JSON.stringify({
          model,
          messages,
          temperature: 0.3,
          max_tokens: maxTokens,
          stream: false
        }),
        signal: controller.signal
      })

      if (!response.ok) {
        const errorText = await response.text().catch(() => '')
        console.error('SiliconFlow API error:', errorText)
        const statusDetail = `${response.status}${response.statusText ? ` ${response.statusText}` : ''}`
        throw new Error(
          lang === 'en'
            ? `API request failed: ${statusDetail}`
            : `API请求失败: ${statusDetail}`
        )
      }

      const data: SiliconFlowResponse = await response.json()
      const message = data.choices?.[0]?.message

      if (!message) {
        throw new Error(aiMessages.emptyResponse)
      }

      const rawContent = typeof message.content === 'string' ? message.content : ''
      const cleanedContent = this.removeThinkingContent(rawContent)

      if (!cleanedContent) {
        // Handle SiliconFlow DeepSeek-R1 cases where content is null/empty even if reasoning_content is present
        if (typeof message.reasoning_content === 'string' && message.reasoning_content.trim()) {
          console.warn('SiliconFlow returned reasoning_content without final content')
        }
        throw new Error(aiMessages.emptyResponse)
      }

      return cleanedContent
    } catch (error) {
      if (signal?.aborted) {
        throw error instanceof Error ? error : new DOMException('Aborted', 'AbortError')
      }
      if (timedOut) {
        throw new Error(aiMessages.timeoutError)
      }
      console.error('AI service error:', error)
      if (error instanceof TypeError) {
        throw new Error(aiMessages.networkError)
      }
      if (error instanceof Error) {
        throw error
      }
      throw new Error(aiMessages.networkError)
    } finally {
      clearTimeout(timeoutId)
      signal?.removeEventListener('abort', onExternalAbort)
    }
  }

  private normalizeOptions(options: Array<Option | string> = []): Option[] {
    return options
      .map((opt, index): Option | null => {
        if (typeof opt === 'string') {
          const text = opt.trim()
          return text ? { label: String.fromCharCode(65 + index), text } : null
        }
        if (opt && typeof opt === 'object') {
          const text = String(opt.text ?? '').trim()
          const label = String(opt.label ?? '').trim()
          if (!text && !label) return null
          return { label, text: text || label }
        }
        return null
      })
      .filter((o): o is Option => o !== null)
  }

  private formatQuestionForAI(params: AskQuestionParams & { lang: Language }): string {
    const { question, questionType, correctAnswer = [], lang } = params
    const normalizedOptions = this.normalizeOptions(params.options)
    const isEn = lang === 'en'
    const isJudgment = isJudgmentQuestion({
      type: questionType || '',
      options: normalizedOptions
    })

    const lines: string[] = []

    if (questionType?.trim()) {
      lines.push(isEn ? `Question Type: ${questionType.trim()}` : `题型：${questionType.trim()}`)
    }

    lines.push(isEn ? `Question: ${question}` : `题目：${question}`)

    if (normalizedOptions.length > 0) {
      lines.push('')
      lines.push(isEn ? 'Options:' : '选项：')
      normalizedOptions.forEach((opt, index) => {
        const isBoolLabel = /^(true|false)$/i.test(opt.label)
        if (isJudgment || isBoolLabel) {
          lines.push(`- ${opt.text}`)
        } else {
          const label = opt.label || String.fromCharCode(65 + index)
          lines.push(`${label}. ${opt.text}`)
        }
      })
    }

    const cleanAnswers = correctAnswer.map((a) => String(a ?? '').trim()).filter(Boolean)
    if (cleanAnswers.length > 0) {
      lines.push('')
      lines.push(
        isEn
          ? `Reference Answer: ${cleanAnswers.join(', ')}`
          : `参考答案：${cleanAnswers.join('、')}`
      )
    }

    lines.push('')
    if (normalizedOptions.length > 0 && isJudgment) {
      lines.push(
        isEn
          ? 'Please briefly explain why this statement is true or false, focusing on the key concept.'
          : '请简明说明为什么该判断为正确或错误，指出核心知识点即可，不要长篇大论。'
      )
    } else if (normalizedOptions.length > 0) {
      lines.push(
        isEn
          ? 'Please briefly explain why the correct option(s) are right and why the other options are wrong.'
          : '请简明说明为什么正确答案成立，并简要指出其他选项错在哪里，只需要关键理由。'
      )
    } else if (cleanAnswers.length > 0) {
      lines.push(
        isEn
          ? 'Please briefly explain why the reference answer is correct and summarize the key points to remember.'
          : '请简明解析为什么参考答案是正确的，并提炼关键知识点与答题要点。'
      )
    } else {
      lines.push(
        isEn
          ? 'Please provide a concise answer and briefly explain the key reasoning and concepts.'
          : '请给出简明准确的解答，并说明核心知识点与关键理由。'
      )
    }

    return lines.join('\n')
  }

  private removeThinkingContent(content: string): string {
    if (!content) return ''

    return content
      .replace(/<think>[\s\S]*?<\/think>/gi, '')
      .replace(/<thinking>[\s\S]*?<\/thinking>/gi, '')
      .replace(/<(?:think|thinking)>[\s\S]*$/gi, '')
      .replace(/\*\*思考过程：\*\*[\s\S]*?(?=\n\n|\n\*\*|$)/gi, '')
      .replace(/思考：[\s\S]*?(?=\n\n|\n[^\n]|$)/gi, '')
      .trim()
  }
}

export const aiService = new AIService()