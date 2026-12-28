/**
 * Theme colours: curated luminous presets + OKLCH algorithmic shade scales.
 *
 * Every Tailwind `brand-*` / `ember-*` (alias `accent-*`) / `sage-*` class reads a CSS
 * variable holding an "R G B" triplet (see tailwind.config.js), so writing new values to
 * <html style> re-themes the whole app live.
 */

export const THEME_STORAGE_KEY = 'goodreview-theme-v2'
export const SHADES = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900] as const
export type Shade = (typeof SHADES)[number]
export type Scale = Record<Shade, string>

/* ------------------------------------------------------------------ colour math (OKLCH) */

type RGB = [number, number, number]

export function hexToRgb(hex: string): RGB {
  let h = hex.replace('#', '').trim()
  if (h.length === 3) h = h.split('').map((c) => c + c).join('')
  const n = parseInt(h.slice(0, 6), 16)
  if (!Number.isFinite(n)) return [0, 0, 0]
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
}

export function rgbToHex([r, g, b]: RGB): string {
  return '#' + [r, g, b].map((v) => Math.round(Math.min(255, Math.max(0, v))).toString(16).padStart(2, '0')).join('').toUpperCase()
}

const toLin = (c: number) => {
  c /= 255
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
}
const fromLin = (c: number) => 255 * (c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055)

function rgbToOklch(rgb: RGB): [number, number, number] {
  const [r, g, b] = rgb.map(toLin)
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b)
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b)
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b)
  const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s
  const A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s
  const B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s
  return [L, Math.hypot(A, B), ((Math.atan2(B, A) * 180) / Math.PI + 360) % 360]
}

function oklchToLinear(L: number, C: number, H: number): RGB {
  const a = C * Math.cos((H * Math.PI) / 180)
  const b = C * Math.sin((H * Math.PI) / 180)
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3
  return [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ]
}

function oklchToHex(L: number, C: number, H: number): string {
  let c = C
  for (let i = 0; i < 24; i++) {
    const lin = oklchToLinear(L, c, H)
    if (lin.every((v) => v >= -0.0005 && v <= 1.0005)) return rgbToHex(lin.map(fromLin) as RGB)
    c *= 0.9
  }
  return rgbToHex(oklchToLinear(L, 0, H).map(fromLin) as RGB)
}

function luminance(hex: string) {
  const [r, g, b] = hexToRgb(hex).map(toLin)
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

export function contrastRatio(a: string, b: string) {
  const [x, y] = [luminance(a), luminance(b)].sort((p, q) => q - p)
  return (x + 0.05) / (y + 0.05)
}

/* ------------------------------------------------------------------ scale generation */

const LIGHT_MIX: Partial<Record<Shade, number>> = { 50: 0.93, 100: 0.84, 200: 0.66, 300: 0.45, 400: 0.22 }
const DARK_MIX: Partial<Record<Shade, number>> = { 600: 0.18, 700: 0.38, 800: 0.58, 900: 0.78 }
const CHROMA: Record<Shade, number> = { 50: 0.22, 100: 0.38, 200: 0.62, 300: 0.82, 400: 0.95, 500: 1, 600: 0.96, 700: 0.88, 800: 0.78, 900: 0.68 }

export function generateScale(baseHex: string): Scale {
  const [L0, C0, H] = rgbToOklch(hexToRgb(baseHex))
  let L500 = Math.min(0.68, Math.max(0.42, L0))
  const make = (L500v: number): Scale => {
    const top = 0.985
    const bottom = Math.max(0.16, L500v - 0.36)
    const out = {} as Scale
    for (const s of SHADES) {
      const L = s < 500 ? L500v + (top - L500v) * LIGHT_MIX[s]! : s === 500 ? L500v : L500v - (L500v - bottom) * DARK_MIX[s]!
      out[s] = oklchToHex(L, C0 * CHROMA[s], H)
    }
    return out
  }
  let scale = make(L500)
  for (let i = 0; i < 40; i++) {
    if (contrastRatio(scale[500], '#FFFFFF') >= 3 && contrastRatio(scale[600], '#FFFFFF') >= 4.5) break
    L500 -= 0.01
    scale = make(L500)
  }
  return scale
}

/* ------------------------------------------------------------------ curated Apple / editorial presets */

export interface ThemePreset {
  id: string
  name: { cn: string; en: string }
  primary: string
  accent: string
  brandScale?: Scale
  accentScale?: Scale
}

const GLACIER: Scale = {
  50: '#EFF7FF', 100: '#DBEEFF', 200: '#B6DCFF', 300: '#7EC2FF', 400: '#3CA0FF',
  500: '#0A84FF', 600: '#0066D6', 700: '#0051AE', 800: '#05428A', 900: '#0A3163',
}
const CORAL: Scale = {
  50: '#FFF3F0', 100: '#FFE4DD', 200: '#FFC8BA', 300: '#FFA08A', 400: '#FF7E66',
  500: '#F25C43', 600: '#D9432B', 700: '#B53320', 800: '#8F291B', 900: '#6B2117',
}
export const SAGE: Scale = {
  50: '#ECFDF5', 100: '#D1FAE5', 200: '#A7F3D0', 300: '#6EE7B7', 400: '#34D399',
  500: '#10B981', 600: '#059669', 700: '#047857', 800: '#065F46', 900: '#064E3B',
}

export const THEME_PRESETS: ThemePreset[] = [
  { id: 'glacier', name: { cn: '晴空蓝 · 珊瑚光', en: 'Glacier & Coral' }, primary: '#0A84FF', accent: '#F25C43', brandScale: GLACIER, accentScale: CORAL },
  { id: 'emerald', name: { cn: '翡翠青 · 琥珀金', en: 'Emerald & Amber' }, primary: '#0D9488', accent: '#F59E0B' },
  { id: 'cobalt', name: { cn: '钴蓝 · 冰川青', en: 'Cobalt & Cyan' }, primary: '#2563EB', accent: '#06B6D4' },
  { id: 'rose', name: { cn: '玫瑰绯 · 暖杏', en: 'Rose & Apricot' }, primary: '#E11D48', accent: '#F97316' },
  { id: 'forest', name: { cn: '森屿绿 · 晴空', en: 'Forest & Sky' }, primary: '#16A34A', accent: '#0EA5E9' },
  { id: 'obsidian', name: { cn: '曜石黑 · 冰蓝', en: 'Obsidian & Ice' }, primary: '#1E293B', accent: '#38BDF8' },
]

export const DEFAULT_THEME_ID = 'glacier'

export interface ThemeChoice {
  preset: string
  primary: string
  accent: string
}

export interface ResolvedTheme extends ThemeChoice {
  brand: Scale
  accentScale: Scale
}

export function resolveTheme(choice: ThemeChoice): ResolvedTheme {
  const p = THEME_PRESETS.find((t) => t.id === choice.preset)
  if (p) {
    return {
      preset: p.id,
      primary: p.primary,
      accent: p.accent,
      brand: p.brandScale ?? generateScale(p.primary),
      accentScale: p.accentScale ?? generateScale(p.accent),
    }
  }
  return { ...choice, preset: 'custom', brand: generateScale(choice.primary), accentScale: generateScale(choice.accent) }
}

const triplet = (hex: string) => hexToRgb(hex).join(' ')

export function themeVars(t: ResolvedTheme): Record<string, string> {
  const vars: Record<string, string> = {}
  for (const s of SHADES) {
    vars[`--brand-${s}`] = triplet(t.brand[s])
    vars[`--accent-${s}`] = triplet(t.accentScale[s])
  }
  return vars
}

export function applyThemeVars(vars: Record<string, string>) {
  if (typeof document === 'undefined') return
  const st = document.documentElement.style
  for (const [k, v] of Object.entries(vars)) st.setProperty(k, v)
}
