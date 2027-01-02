type Anime = typeof import('animejs')
type Targets = Element | Element[] | NodeListOf<Element>

let anime: Anime | null = null
let loading: Promise<Anime | null> | null = null

export function loadMotion(): Promise<Anime | null> {
  if (anime) return Promise.resolve(anime)
  if (!loading) {
    loading = import('animejs').then(m => {
      anime = m
      return m
    }).catch(() => {
      loading = null
      return null
    })
  }
  return loading
}

export function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function disabled(): boolean {
  return prefersReducedMotion() || (typeof document !== 'undefined' && document.hidden)
}

function listOf(targets: Targets | null | undefined): HTMLElement[] {
  if (!targets) return []
  if (targets instanceof Element) return [targets as HTMLElement]
  return Array.from(targets as ArrayLike<Element>) as HTMLElement[]
}

const GLASS = '.liquid-glass, .glass-button, .glass-panel, .glass-card, [class*="backdrop-blur"]'
const SKIP = '.liquid-glass__defs, .liquid-glass__backdrop, .liquid-glass__tint, [aria-hidden="true"]'

/** Animate the contents, leaving every element that renders a backdrop filter stationary. */
function contentOf(el: HTMLElement): HTMLElement[] {
  if (el.matches(SKIP)) return []
  const glass = el.matches(GLASS)
  if (glass || ((el.tagName === 'MAIN' || el.classList.contains('settings-dropdown') || el.querySelector('.liquid-glass')) && el.querySelector('.liquid-glass'))) {
    const out: HTMLElement[] = []
    for (const child of Array.from(el.children)) {
      if (child instanceof HTMLElement) out.push(...contentOf(child))
    }
    return out
  }
  return [el]
}

function clearMotion(els: HTMLElement[]) {
  for (const el of els) {
    el.style.removeProperty('transform')
    el.style.removeProperty('translate')
    el.style.removeProperty('scale')
    el.style.removeProperty('rotate')
    el.style.removeProperty('will-change')
  }
}

function markAnimating(els: HTMLElement[]) {
  for (const el of els) el.style.willChange = 'transform'
}

/** One-shot rise of the content inside stationary liquid glass. */
export function enterRise(targets: Targets | null | undefined, opts: { y?: number; duration?: number; staggerMs?: number; delay?: number } = {}) {
  const roots = listOf(targets)
  if (!roots.length || disabled()) return
  const run = (m: Anime | null) => {
    if (!m || disabled()) return
    const els: HTMLElement[] = []
    const delays: number[] = []
    roots.forEach((root, index) => {
      if (!root.isConnected) return
      for (const el of contentOf(root)) {
        els.push(el)
        delays.push((opts.delay ?? 0) + index * (opts.staggerMs ?? 0))
      }
    })
    if (!els.length) return
    markAnimating(els)
    m.animate(els, {
      translateY: [opts.y ?? 10, 0],
      duration: opts.duration ?? 380,
      delay: (_el: unknown, i?: number) => delays[i ?? 0] ?? 0,
      ease: 'outCubic',
      onComplete: () => clearMotion(els),
    })
  }
  if (anime) run(anime)
  else void loadMotion().then(run)
}

/** One-shot settle used when the settings dropdown closes. Resolves when done. */
export function leaveSink(target: HTMLElement | null | undefined, duration = 160): Promise<void> {
  if (!target || disabled() || !anime) return Promise.resolve()
  const els = contentOf(target)
  if (!els.length) return Promise.resolve()
  const m = anime
  return new Promise((resolve) => {
    markAnimating(els)
    m.animate(els, {
      translateY: [0, 6],
      duration,
      ease: 'inQuad',
      onComplete: () => {
        clearMotion(els)
        resolve()
      },
    })
  })
}

function feedback(targets: Targets | null | undefined, kind: 'correct' | 'wrong') {
  const els = listOf(targets).flatMap(contentOf)
  if (!els.length || disabled() || !anime) {
    if (!anime && !disabled()) void loadMotion()
    return
  }
  markAnimating(els)
  const common = { duration: 420, ease: 'outQuad' as const, onComplete: () => clearMotion(els) }
  if (kind === 'correct') anime.animate(els, { ...common, scale: [1, 1.025, 1] })
  else anime.animate(els, { ...common, translateX: [0, -6, 5, -3, 2, 0] })
}

export function pulseCorrect(targets: Targets | null | undefined) {
  feedback(targets, 'correct')
}

export function shakeWrong(targets: Targets | null | undefined) {
  feedback(targets, 'wrong')
}

/** Short press feedback on buttons. Transform only. */
export function installPressFeedback() {
  if (typeof window === 'undefined') return
  const idle = (window as Window & { requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number }).requestIdleCallback
  if (idle) idle(() => { if (!prefersReducedMotion()) void loadMotion() }, { timeout: 2000 })
  else window.setTimeout(() => { if (!prefersReducedMotion()) void loadMotion() }, 1000)

  let pressed: HTMLElement[] = []
  const find = (e: Event) => {
    const t = e.target as Element | null
    const btn = t?.closest?.('button, [role="button"]') as HTMLElement | null
    if (!btn || (btn as HTMLButtonElement).disabled) return null
    return btn
  }
  window.addEventListener('pointerdown', (e) => {
    const btn = find(e)
    if (!btn || disabled()) return
    if (!anime) { void loadMotion(); return }
    if (pressed.length) clearMotion(pressed)
    pressed = contentOf(btn)
    if (!pressed.length) return
    markAnimating(pressed)
    anime.animate(pressed, { scale: 0.97, duration: 90, ease: 'outQuad' })
  }, { passive: true })
  const release = () => {
    const els = pressed
    pressed = []
    if (!els.length) return
    if (!anime || disabled()) { clearMotion(els); return }
    anime.animate(els, { scale: 1, duration: 180, ease: 'outQuad', onComplete: () => clearMotion(els) })
  }
  window.addEventListener('pointerup', release, { passive: true })
  window.addEventListener('pointercancel', release, { passive: true })
}

/** Pause decorative animations while the page is in the background. */
export function installVisibilityPause() {
  if (typeof document === 'undefined') return
  const sync = () => document.documentElement.classList.toggle('page-hidden', document.hidden)
  document.addEventListener('visibilitychange', sync)
  sync()
}
