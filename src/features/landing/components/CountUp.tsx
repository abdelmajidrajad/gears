'use client'

import { useEffect, useRef, useState } from 'react'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

type Props = {
    value: number
    duration?: number
    /** Locale string passed to toLocaleString — e.g. 'ar-EG-u-nu-latn'. */
    locale?: string
    className?: string
}

/**
 * Smoothly animates from 0 → `value` once the element enters the viewport.
 * Honors `prefers-reduced-motion` by displaying the final value immediately.
 */
export function CountUp({
    value,
    duration = 1400,
    locale = 'ar-EG-u-nu-latn',
    className = '',
}: Props) {
    const ref = useRef<HTMLSpanElement>(null)
    const [display, setDisplay] = useState(0)
    const startedRef = useRef(false)

    // Hydration-safe: server snapshot is false, client value applies after
    // hydration. Never read matchMedia during render (causes mismatch #418).
    const prefersReduced = usePrefersReducedMotion()

    useEffect(() => {
        if (prefersReduced) return

        const node = ref.current
        if (!node) return

        const observer = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) {
                    if (entry.isIntersecting && !startedRef.current) {
                        startedRef.current = true
                        observer.disconnect()
                        run()
                    }
                }
            },
            { threshold: 0.4 },
        )

        function run() {
            const start = performance.now()

            const ease = (t: number) =>
                1 - Math.pow(1 - t, 3)

            function frame(now: number) {
                const t = Math.min(1, (now - start) / duration)

                setDisplay(Math.round(value * ease(t)))

                if (t < 1) {
                    requestAnimationFrame(frame)
                }
            }

            requestAnimationFrame(frame)
        }

        observer.observe(node)

        return () => observer.disconnect()
    }, [value, duration, prefersReduced])

    return (
        <span ref={ref} className={className}>
            {(prefersReduced ? value : display).toLocaleString(locale)}
        </span>
    )
}
