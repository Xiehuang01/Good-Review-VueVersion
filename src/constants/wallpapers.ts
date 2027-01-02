/**
 * Default wallpapers (bundled in public/images/wallpapers, see CREDITS.md there).
 * All photos are available under CC0 on Wikimedia Commons.
 * One is picked at random on every page load when the user has not uploaded their own background.
 */
export interface Wallpaper {
  file: string
  title: string
  author: string
  source: string
}

export const WALLPAPERS: Wallpaper[] = [
  { file: 'sainte-marie-sunset.jpg', title: 'Sunset on Sainte-Marie-de-Ré coast', author: 'Sweet Ice Cream Photography', source: 'https://unsplash.com/photos/Uke5QBVdyXo' },
  { file: 'rolling-clouds.jpg', title: 'Sunbathed Rolling Clouds', author: 'Dan Chung', source: 'https://unsplash.com/photos/0C3kpEe6HMk' },
  { file: 'golden-gate-purple-sunset.jpg', title: 'Golden Gate Bridge at purple sunset', author: 'Umer Sayyam', source: 'https://commons.wikimedia.org/wiki/File:Golden_Gate_Purple_Sunset._(Unsplash).jpg' },
  { file: 'colorful-aurora-houghton.jpg', title: 'Colorful aurora over a forest lake', author: 'Alan Labisch', source: 'https://commons.wikimedia.org/wiki/File:Colorful_aurora_borealis_(Unsplash).jpg' },
  { file: 'saskatchewan-pink-sunset.jpg', title: 'Pink and orange sunset in Saskatchewan', author: 'Alan Levine', source: 'https://commons.wikimedia.org/wiki/File:Sunset_in_Saskatchewan_-_Canada13.jpg' },
  { file: 'dutch-red-tulips.jpg', title: 'Field of red tulips in the Netherlands', author: 'Filio', source: 'https://commons.wikimedia.org/wiki/File:Tulip_Field_Tulips_Red_Holland_Nature_Flowers.jpg' },
  { file: 'hong-kong-harbour-dusk.jpg', title: 'Hong Kong harbour at dusk', author: 'Timon Studler', source: 'https://commons.wikimedia.org/wiki/File:Hongkong_(Unsplash).jpg' },
  { file: 'claremont-autumn-lake.jpg', title: 'Autumn colours around Claremont lake', author: 'AndyScott', source: 'https://commons.wikimedia.org/wiki/File:Claremont_Landscape_Garden,_autumn_colours_round_the_lake.jpg' },
  { file: 'purple-crimson-sunset.jpg', title: 'Purple and crimson sunset clouds', author: 'Mantas Hesthaven', source: 'https://commons.wikimedia.org/wiki/File:Purple-crimson_sunset.jpg' },
  { file: 'alpine-mountain-lake.jpg', title: 'Lakeside in the mountains', author: 'Rob Morton', source: 'https://commons.wikimedia.org/wiki/File:At_the_lakeside_in_the_mountains_(Unsplash).jpg' },
  { file: 'lavender-valley-mount-hood.jpg', title: 'Lavender Valley and Mount Hood', author: 'icetsarina', source: 'https://commons.wikimedia.org/wiki/File:Lavender_Valley,_Mt._Hood,_Oregon_(35632412491).jpg' },
  { file: 'dramatic-coastal-sunset.jpg', title: 'Dramatic sunset over the sea', author: 'James Harris', source: 'https://commons.wikimedia.org/wiki/File:Sunset_sea_and_sky_(Unsplash).jpg' },
]

export type WallpaperFormat = 'avif' | 'webp' | 'jpg'
export interface WallpaperBoot {
  index: number | null
  initialUrl: string | null
  size: 'mobile' | 'desktop'
  format: WallpaperFormat
}

export const wallpaperBoot = (): WallpaperBoot | undefined =>
  (window as Window & { __grWallpaper?: WallpaperBoot }).__grWallpaper

export const MOBILE_WALLPAPER_QUERY = '(max-width: 1023.98px)'

export function wallpaperCandidate(w: Wallpaper, format?: WallpaperFormat): string {
  const f = format ?? wallpaperBoot()?.format ?? 'jpg'
  const base = import.meta.env.BASE_URL + 'images/wallpapers/'
  if (f === 'jpg') return base + w.file
  const size = window.matchMedia(MOBILE_WALLPAPER_QUERY).matches ? 'mobile' : 'desktop'
  return base + 'optimized/' + w.file.slice(0, -4) + '-' + size + '.' + f
}

export const wallpaperUrl = (w: Wallpaper) => wallpaperCandidate(w)

/** Keep a single preload link for the selected wallpaper. */
export function preloadWallpaper(url: string) {
  const previous = document.getElementById('current-wallpaper-preload')
  if (previous?.getAttribute('href') === url) return
  previous?.remove()
  const link = document.createElement('link')
  link.id = 'current-wallpaper-preload'
  link.rel = 'preload'
  link.as = 'image'
  link.href = url
  link.setAttribute('fetchpriority', 'high')
  if (url.endsWith('.avif')) link.type = 'image/avif'
  else if (url.endsWith('.webp')) link.type = 'image/webp'
  document.head.appendChild(link)
}

export function wallpaperCss(url: string): string {
  const quoted = '"' + url + '"'
  if (url.includes('/images/wallpapers/optimized/') && typeof CSS !== 'undefined' &&
      CSS.supports('background-image', 'image-set(url("x.webp") 1x)')) {
    return 'image-set(url(' + quoted + ') 1x)'
  }
  return 'url(' + quoted + ')'
}

export function randomWallpaperIndex(exclude = -1): number {
  if (WALLPAPERS.length < 2) return 0
  if (exclude < 0 || exclude >= WALLPAPERS.length) return Math.floor(Math.random() * WALLPAPERS.length)
  const i = Math.floor(Math.random() * (WALLPAPERS.length - 1))
  return i >= exclude ? i + 1 : i
}
