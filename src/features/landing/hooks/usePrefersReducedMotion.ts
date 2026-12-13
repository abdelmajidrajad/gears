'use client'

import { useSyncExternalStore } from 'react'

const QUERY = '(prefers-reduced-motion: reduce)'

let cachedMql: MediaQueryList | null = null

function getMql(): MediaQueryList {
    cachedMql ??= window.matchMedia(QUERY)
    return cachedMql
}

function subscribe(onChange: () => void) {
    getMql().addEventListener('change', onChange)
    return () => getMql().removeEventListener('change', onChange)
}

/**
 * Reactive `prefers-reduced-motion` read that is hydration-safe:
 * the server snapshot is always `false` (matching SSR output), and React
 * re-renders with the real client value after hydration without raising
 * a mismatch. Use this instead of reading `window.matchMedia` during render.
 */
export function usePrefersReducedMotion(): boolean {
    return useSyncExternalStore(
        subscribe,
        () => getMql().matches,
        () => false,
    )
}
