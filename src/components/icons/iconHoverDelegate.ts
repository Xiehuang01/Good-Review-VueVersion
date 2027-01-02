/**
 * One delegated listener set for all animated icons (instead of per-icon
 * listeners and a JS animation runtime). While the pointer is over an icon's
 * parent control (button / link / ...), or the control has keyboard focus,
 * the icon wrapper gets the "gr-icon-hot" class, which starts its CSS
 * keyframe animation.
 */
const CONTROL_SELECTOR = 'button, a, label, summary, [role="button"], [role="link"]'
const HOT = 'gr-icon-hot'

let hotIcons: HTMLElement[] = []
let hotHost: Element | null = null

function reducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function hostFor(target: Element): Element | null {
  const control = target.closest(CONTROL_SELECTOR)
  if (control) return control
  if (target.closest('.gr-anim-icon')) return target.closest('.gr-anim-icon')
  // Icons inside a pointer-events-none overlay (e.g. the import placeholder)
  // are hovered through the element underneath; look one level up.
  const parent = target.parentElement
  if (parent && parent !== document.body && parent.querySelector('.pointer-events-none .gr-anim-icon')) return parent
  return null
}

function iconsIn(host: Element): HTMLElement[] {
  const list: HTMLElement[] = []
  if (host.classList.contains('gr-anim-icon')) list.push(host as HTMLElement)
  host.querySelectorAll<HTMLElement>('.gr-anim-icon').forEach((el) => list.push(el))
  return list
}

function clearHot() {
  for (const el of hotIcons) el.classList.remove(HOT)
  hotIcons = []
  hotHost = null
}

function setHot(host: Element | null) {
  if (host === hotHost) return
  clearHot()
  if (!host || reducedMotion()) return
  const icons = iconsIn(host)
  if (!icons.length) return
  for (const el of icons) el.classList.add(HOT)
  hotIcons = icons
  hotHost = host
}

export function installIconHoverDelegate() {
  if (typeof document === 'undefined') return
  document.addEventListener('pointerover', (e) => {
    const t = e.target
    if (!(t instanceof Element)) return
    setHot(hostFor(t))
  }, { passive: true })
  document.addEventListener('pointerout', (e) => {
    const related = e.relatedTarget
    if (!hotHost) return
    if (related instanceof Node && hotHost.contains(related)) return
    if (!(related instanceof Element)) { clearHot(); return }
    if (hostFor(related) !== hotHost) clearHot()
  }, { passive: true })
  document.addEventListener('focusin', (e) => {
    const t = e.target
    if (t instanceof Element && t.matches(':focus-visible')) setHot(hostFor(t))
  })
  document.addEventListener('focusout', () => clearHot())
}
