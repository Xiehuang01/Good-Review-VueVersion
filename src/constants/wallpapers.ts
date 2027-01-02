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

export const wallpaperUrl = (w: Wallpaper) => `${import.meta.env.BASE_URL}images/wallpapers/${w.file}`

export function randomWallpaperIndex(exclude = -1): number {
  if (WALLPAPERS.length < 2) return 0
  let i = exclude
  while (i === exclude) i = Math.floor(Math.random() * WALLPAPERS.length)
  return i
}
