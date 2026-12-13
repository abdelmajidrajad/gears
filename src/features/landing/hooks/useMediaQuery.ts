'use client'

import { useSyncExternalStore } from 'react'

/**
 * Reads a CSS media query reactively without setState-in-effect cascades.
 * SSR-safe: defaults to `false` on the server snapshot.
 */
function subscribe(query: string, onChange: () => void) {
    const mq = window.matchMedia(query)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
}

export function useMediaQuery(query: string): boolean {
    return useSyncExternalStore(
        (onChange) => subscribe(query, onChange),
        () => window.matchMedia(query).matches,
        () => false,
    )
}
