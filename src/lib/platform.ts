import { useSyncExternalStore } from 'react'

export function isApplePlatform(): boolean {
  if (typeof navigator === 'undefined') return false

  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent)
  const isIPadOS = navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1
  const isMac = /Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints <= 1

  return isIOS || isIPadOS || isMac
}

// The platform never changes during a visit, so there is nothing to subscribe to.
const subscribeToNothing = () => () => {}

/**
 * Hydration-safe version of isApplePlatform for use while rendering. Prerendered HTML is built
 * without a browser, so it always says "not Apple"; this returns that same value while React
 * hydrates the page, then re-renders with the visitor's real platform.
 */
export function useIsApplePlatform(): boolean {
  return useSyncExternalStore(subscribeToNothing, isApplePlatform, () => false)
}
