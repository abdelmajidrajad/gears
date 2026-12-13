'use client'

import { useEffect, useState } from 'react'

const DEFAULT_THRESHOLD = 40

export function useScrollThreshold(threshold: number = DEFAULT_THRESHOLD): boolean {
    const [scrolled, setScrolled] = useState(false)

    useEffect(() => {
        const onScroll = () => {
            const next = window.scrollY > threshold
            setScrolled((prev) => (prev === next ? prev : next))
        }
        onScroll()
        window.addEventListener('scroll', onScroll, { passive: true })
        return () => window.removeEventListener('scroll', onScroll)
    }, [threshold])

    return scrolled
}
