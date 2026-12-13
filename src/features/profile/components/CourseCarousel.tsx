'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useReveal } from '@/src/features/landing/hooks/useReveal'

type Props = {
    children: React.ReactNode
    ariaLabel: string
    id?: string
    className?: string
    itemWidthClass?: string
}

export function CourseCarousel({
    children,
    ariaLabel,
    id,
    className = '',
    itemWidthClass = 'w-72 sm:w-80',
}: Props) {
    const scrollerRef = useRef<HTMLDivElement>(null)
    const { ref: revealRef, revealed } = useReveal<HTMLDivElement>()
    const [canScrollLeft, setCanScrollLeft] = useState(false)
    const [canScrollRight, setCanScrollRight] = useState(false)

    /* The reveal observer must sit on the scroller itself (a real layout box);
       observing a display:contents child never intersects, leaving cards at
       opacity:0 until the hook's 2.5s failsafe fires. */
    const setScroller = useCallback(
        (el: HTMLDivElement | null) => {
            scrollerRef.current = el
            revealRef(el)
        },
        [revealRef],
    )

    const updateScrollState = () => {
        const el = scrollerRef.current
        if (!el) return
        const offset = Math.abs(el.scrollLeft)
        setCanScrollLeft(offset > 4)
        setCanScrollRight(offset + el.clientWidth < el.scrollWidth - 4)
    }

    useEffect(() => {
        updateScrollState()
        const el = scrollerRef.current
        if (!el) return
        el.addEventListener('scroll', updateScrollState, { passive: true })
        const ro = new ResizeObserver(updateScrollState)
        ro.observe(el)
        return () => {
            el.removeEventListener('scroll', updateScrollState)
            ro.disconnect()
        }
    }, [])

    const scrollByPage = (towardEnd: boolean) => {
        const el = scrollerRef.current
        if (!el) return
        const amount = Math.round(el.clientWidth * 0.85)
        el.scrollBy({ left: towardEnd ? -amount : amount, behavior: 'smooth' })
    }

    const childrenArray = Array.isArray(children) ? children : [children]
    const isEmpty = childrenArray.length === 0

    return (
        <div className={`relative ${className}`}>
            <div
                ref={setScroller}
                id={id}
                role="region"
                aria-label={ariaLabel}
                tabIndex={0}
                className={`reveal-stagger scrollbar-none -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 ${
                    revealed ? 'is-revealed' : ''
                }`}
            >
                {isEmpty
                    ? null
                    : childrenArray.map((child, i) => (
                          <div
                              key={i}
                              className={`shrink-0 snap-start ${itemWidthClass}`}
                          >
                              {child}
                          </div>
                      ))}
            </div>
            {canScrollLeft && (
                <button
                    type="button"
                    onClick={() => scrollByPage(false)}
                    aria-label="السابق"
                    className="absolute -start-1 top-1/2 z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-divider bg-surface-card text-ink shadow-md transition-colors hover:bg-surface-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring-brand)] sm:flex"
                >
                    <ChevronRight size={18} aria-hidden />
                </button>
            )}
            {canScrollRight && (
                <button
                    type="button"
                    onClick={() => scrollByPage(true)}
                    aria-label="التالي"
                    className="absolute -end-1 top-1/2 z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-divider bg-surface-card text-ink shadow-md transition-colors hover:bg-surface-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring-brand)] sm:flex"
                >
                    <ChevronLeft size={18} aria-hidden />
                </button>
            )}
        </div>
    )
}
