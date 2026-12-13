
'use client'

import { useCallback, useEffect, useState } from 'react'

type Options = {
    threshold?: number
    once?: boolean
    rootMargin?: string
}

/**
 * Safety net: if IntersectionObserver is unavailable or its callback never
 * fires (hydration stalls, exotic embeds), reveal the element anyway after
 * this delay so content is never permanently invisible.
 */
const FAILSAFE_REVEAL_MS = 2500

/**
 * Watches an element and reveals it when it enters the viewport.
 */
export function useReveal<T extends HTMLElement>({
    threshold = 0.15,
    once = true,
    rootMargin = '0px 0px -10% 0px',
}: Options = {}) {
    const [node, setNode] = useState<T | null>(null)
    const [revealed, setRevealed] = useState(false)

    const ref = useCallback((element: T | null) => {
        setNode(element)
    }, [])

    useEffect(() => {
        if (!node) return

        // Safety net: if IntersectionObserver is unavailable, reveal right away.
        if (typeof IntersectionObserver === 'undefined') {
            const t = window.setTimeout(() => setRevealed(true), 0)
            return () => window.clearTimeout(t)
        }

        const failsafe = window.setTimeout(() => setRevealed(true), FAILSAFE_REVEAL_MS)

        const observer = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) {
                    if (entry.isIntersecting) {
                        setRevealed(true)

                        if (once) {
                            observer.disconnect()
                        }
                    } else if (!once) {
                        setRevealed(false)
                    }
                }
            },
            {
                threshold,
                rootMargin,
            },
        )

        observer.observe(node)

        return () => {
            window.clearTimeout(failsafe)
            observer.disconnect()
        }
    }, [node, threshold, once, rootMargin])

    return {
        ref,
        revealed,
    }
}
