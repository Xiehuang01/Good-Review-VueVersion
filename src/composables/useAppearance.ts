import { ref } from 'vue'

/**
 * Shared reactive appearance state so teleported modals, popovers, and views
 * can adapt their LiquidGlass tint & typography cleanly between photo-wallpaper
 * mode and light alabaster studio mode.
 */
export const hasPhotoBgState = ref(true)

export function setHasPhotoBg(value: boolean) {
  hasPhotoBgState.value = value
}

export function useAppearance() {
  return {
    hasPhotoBg: hasPhotoBgState,
    setHasPhotoBg,
  }
}
