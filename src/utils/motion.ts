import { animate, stagger } from 'animejs'

type Targets = Element | Element[] | NodeListOf<Element>

export function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function listOf(targets: Targets | null | undefined): HTMLElement[] {
  if (!targets) return []
  if (targets instanceof Element) return [targets as HTMLElement]
  return Array.from(targets as ArrayLike<Element>) as HTMLElement[]
}

function clearMotion(els: HTMLElement[]) {
  for (const el of els) {
    el.style.removeProperty('transform')
    el.style.removeProperty('translate')
    el.style.removeProperty('scale')
    el.style.removeProperty('rotate')
  }
}

/** One-shot rise. Transform only, so it is safe on and around liquid glass. */
export function enterRise(targets: Targets | null | undefined, opts: { y?: number; duration?: number; staggerMs?: number; delay?: number } = {}) {
  const els = listOf(targets)
  if (!els.length || prefersReducedMotion()) return
  animate(els, {
    translateY: [opts.y ?? 10, 0],
    duration: opts.duration ?? 380,
    delay: opts.staggerMs ? stagger(opts.staggerMs, { start: opts.delay ?? 0 }) : (opts.delay ?? 0),
    ease: 'outCubic',
    onComplete: () => clearMotion(els),
  })
}

/** One-shot settle used when the settings dropdown closes. Resolves when done. */
export function leaveSink(target: HTMLElement | null | undefined, duration = 160): Promise<void> {
  if (!target || prefersReducedMotion()) return Promise.resolve()
  return new Promise((resolve) => {
    animate(target, {
      translateY: [0, 6],
      duration,
      ease: 'inQuad',
      onComplete: () => {
        clearMotion([target])
        resolve()
      },
    })
  })
}

export function pulseCorrect(targets: Targets | null | undefined) {
  const els = listOf(targets)
  if (!els.length || prefersReducedMotion()) return
  animate(els, {
    scale: [1, 1.025, 1],
    duration: 420,
    ease: 'outQuad',
    onComplete: () => clearMotion(els),
  })
}

export function shakeWrong(targets: Targets | null | undefined) {
  const els = listOf(targets)
  if (!els.length || prefersReducedMotion()) return
  animate(els, {
    translateX: [0, -6, 5, -3, 2, 0],
    duration: 420,
    ease: 'inOutSine',
    onComplete: () => clearMotion(els),
  })
}

/** Short press feedback on buttons. Transform only. */
export function installPressFeedback() {
  if (typeof window === 'undefined') return
  let pressed: HTMLElement | null = null
  const find = (e: Event) => {
    const t = e.target as Element | null
    const btn = t?.closest?.('button, [role="button"]') as HTMLElement | null
    if (!btn || (btn as HTMLButtonElement).disabled) return null
    return btn
  }
  window.addEventListener('pointerdown', (e) => {
    const btn = find(e)
    if (!btn || prefersReducedMotion()) return
    pressed = btn
    animate(btn, { scale: 0.97, duration: 90, ease: 'outQuad' })
  }, { passive: true })
  const release = () => {
    const btn = pressed
    pressed = null
    if (!btn) return
    animate(btn, { scale: 1, duration: 180, ease: 'outQuad', onComplete: () => clearMotion([btn]) })
  }
  window.addEventListener('pointerup', release, { passive: true })
  window.addEventListener('pointercancel', release, { passive: true })
}
