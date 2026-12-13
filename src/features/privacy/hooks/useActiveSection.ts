'use client'

import { useEffect, useState } from 'react'

/**
 * Tracks which policy section is currently in view so the table of contents can
 * highlight it. Sections are observed with a band across the upper middle of the
 * viewport, which behaves better than "any pixel visible" for long sections.
 */
export function useActiveSection(ids: string[]) {
    const [activeId, setActiveId] = useState<string | undefined>(ids[0])

    useEffect(() => {
        const elements = ids
            .map((id) => document.getElementById(id))
            .filter((element): element is HTMLElement => element !== null)

        if (elements.length === 0) return

        const visible = new Set<string>()

        const observer = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) {
                    if (entry.isIntersecting) visible.add(entry.target.id)
                    else visible.delete(entry.target.id)
                }

                // Highlight the first visible section in document order, so the
                // marker never jumps ahead of the reader.
                const next = ids.find((id) => visible.has(id))
                if (next) setActiveId(next)
            },
            { rootMargin: '-20% 0px -60% 0px', threshold: 0 },
        )

        elements.forEach((element) => observer.observe(element))
        return () => observer.disconnect()
    }, [ids])

    return activeId
}