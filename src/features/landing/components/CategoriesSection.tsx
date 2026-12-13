'use client'

import { useEffect, useState } from 'react'
import { Button } from '@/src/components/Button'
import { CATEGORIES } from '../data/categories'
import { CategoryCard } from './CategoryCard'
import { SectionHeader } from './SectionHeader'
import { EmptyState } from './EmptyState'
import { useReveal } from '../hooks/useReveal'

const SHOW_LIMIT = 6

export function CategoriesSection() {
    const { ref, revealed } = useReveal<HTMLDivElement>()
    const [showAll, setShowAll] = useState(false)
    const [isDesktop, setIsDesktop] = useState(() => {
        if (typeof window === 'undefined') return false
        return window.matchMedia('(min-width: 768px)').matches
    })

    useEffect(() => {
        const mq = window.matchMedia('(min-width: 768px)')
        const handler = (e: MediaQueryListEvent) => setIsDesktop(e.matches)
        mq.addEventListener('change', handler)
        return () => mq.removeEventListener('change', handler)
    }, [])

    const items = (showAll || isDesktop) ? CATEGORIES : CATEGORIES.slice(0, SHOW_LIMIT)
    const hasMore = CATEGORIES.length > SHOW_LIMIT

    return (
        <section id="categories" className="bg-surface-page py-14 sm:py-20">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <SectionHeader
                    eyebrow="البرامج"
                    title="تصفّح حسب التصنيف"
                    subtitle="ستة مسارات علمية تغطي مختلف احتياجات طلاب العلم."
                />

                <div className="mt-8" ref={ref}>
                    {CATEGORIES.length === 0 ? (
                        <EmptyState title="لا توجد تصنيفات متوفرة" />
                    ) : (
                        <>
                            {/* Desktop: clean grid. Mobile: horizontal touch-swipe slider. */}
                            <div
                                className={`reveal-stagger ${
                                    revealed ? 'is-revealed' : ''
                                } -mx-4 flex gap-4 overflow-x-auto px-4 pb-4 snap-x snap-mandatory scroll-smooth md:mx-0 md:grid md:grid-cols-2 md:gap-5 md:overflow-visible md:px-0 md:pb-0 md:snap-none lg:grid-cols-3`}
                                style={{
                                    scrollbarWidth: 'none',
                                    WebkitOverflowScrolling: 'touch',
                                }}
                            >
                                {items.map((category) => (
                                    <div
                                        key={category.id}
                                        className="reveal-item w-[78%] shrink-0 snap-start md:w-auto md:snap-align-none"
                                    >
                                        <CategoryCard category={category} />
                                    </div>
                                ))}
                            </div>

                            {hasMore && (
                                <div className="mt-8 flex justify-center md:hidden">
                                    <Button
                                        type="button"
                                        onClick={() => setShowAll(!showAll)}
                                        tone="neutral"
                                        size="lg"
                                        className="bg-surface-card-alt font-extrabold shadow-none hover:shadow-none hover:bg-surface-card"
                                    >
                                        {showAll ? 'عرض أقل' : 'عرض الكل'}
                                    </Button>
                                </div>
                            )}
                        </>
                    )}
                </div>
            </div>
        </section>
    )
}