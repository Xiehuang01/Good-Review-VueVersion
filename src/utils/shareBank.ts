import type { QuestionBank, QuestionItem } from '@/types/types'

export type ShareResult = 'shared' | 'downloaded' | 'cancelled'

// Whitelist question content so personal progress never leaves the browser.
export function serializeBank(bank: QuestionBank): { name: string; items: QuestionItem[] } {
  return {
    name: bank.name,
    items: bank.questions.map((q) => {
      const item: QuestionItem = {
        id: q.id,
        type: q.type,
        title: q.title,
        options: (q.options ?? []).map((o) => ({ label: o.label, text: o.text })),
        correctAnswer: [...(q.correctAnswer ?? [])]
      }
      if (q.images !== undefined) item.images = [...q.images]
      if (q.explanation !== undefined) item.explanation = q.explanation
      return item
    })
  }
}

export function bankFileName(name: string, fallback = 'Good-Review'): string {
  const clean = (value: string) =>
    value
      .replace(/[\\/:*?"<>|\u0000-\u001f\u007f]/g, '_')
      .replace(/^[.\s]+|[.\s]+$/g, '')

  let base = clean(name || '')
  const encoder = new TextEncoder()
  let limited = ''
  let bytes = 0
  for (const ch of base) {
    const size = encoder.encode(ch).length
    if (bytes + size > 180) break
    limited += ch
    bytes += size
  }
  base = limited.replace(/[.\s]+$/g, '') || fallback
  if (/^(con|prn|aux|nul|com[1-9]|lpt[1-9])(?:\.|$)/i.test(base)) base = '_' + base
  return base + '.json'
}

function downloadFile(file: File) {
  const url = URL.createObjectURL(file)
  const link = document.createElement('a')
  try {
    link.href = url
    link.download = file.name
    document.body.appendChild(link)
    link.click()
  } finally {
    link.remove()
    setTimeout(() => URL.revokeObjectURL(url), 10000)
  }
}

export async function shareBank(bank: QuestionBank): Promise<ShareResult> {
  const file = new File([JSON.stringify(serializeBank(bank), null, 2)], bankFileName(bank.name), {
    type: 'application/json'
  })

  let canShare = false
  try {
    canShare =
      typeof navigator.share === 'function' &&
      typeof navigator.canShare === 'function' &&
      navigator.canShare({ files: [file] })
  } catch {
    canShare = false
  }

  if (canShare) {
    try {
      // No await before this call: mobile browsers require the original user gesture.
      await navigator.share({ files: [file], title: bank.name })
      return 'shared'
    } catch (err) {
      if (err && typeof err === 'object' && (err as { name?: unknown }).name === 'AbortError') {
        return 'cancelled'
      }
      // Fall back to a download if the system share sheet fails.
    }
  }

  downloadFile(file)
  return 'downloaded'
}
