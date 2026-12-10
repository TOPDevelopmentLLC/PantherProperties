import { useSyncExternalStore } from 'react'

// Nothing changes after hydration, so there is nothing to subscribe to.
const subscribeToNothing = () => () => {}

/**
 * False while React hydrates a prerendered page (so the first render matches the HTML built
 * without a browser), true afterwards and on every client-side navigation.
 */
export function useHydrated(): boolean {
  return useSyncExternalStore(
    subscribeToNothing,
    () => true,
    () => false,
  )
}
