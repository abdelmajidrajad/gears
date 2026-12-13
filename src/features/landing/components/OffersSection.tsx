'use client'

import { useState } from 'react'
import { Button } from '@/src/components/Button'
import { COURSES } from '../data/courses'
import { OFFERS } from '../data/offers'
import { OfferCard } from './OfferCard'
import { SectionHeader } from './SectionHeader'
import { EmptyState } from './EmptyState'
import { useReveal } from '../hooks/useReveal'
import { useMediaQuery } from '../hooks/useMediaQuery'

type Props = { onEnterApp: () => void }

const SHOW_LIMIT = 2

export function OffersSection({ onEnterApp }: Props) {
    const {ref,revealed} = useReveal<HTMLDivElement>()
    const [showAll, setShowAll] = useState(false)
    const isDesktop = useMediaQuery('(min-width: 768px)')

    const items = OFFERS.map((offer) => ({
        offer,
        course: COURSES.find((c) => c.id === offer.courseId),
    })).filter((x): x is { offer: typeof OFFERS[number]; course: typeof COURSES[number] } => Boolean(x.course))

    const displayItems = (showAll || isDesktop) ? items : items.slice(0, SHOW_LIMIT)
    const hasMore = items.length > SHOW_LIMIT

    return (
        <section id="offers" className="bg-surface-card py-14 sm:py-20">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <SectionHeader
                    eyebrow="العروض والإعلانات"
                    title="أحدث الفرص المتاحة للتسجيل"
                    subtitle="دورات قادمة، دورات نشطة، ودورات مميزة اخترناها لك."
                />

                <div className="mt-8" ref={ref}>
                    {items.length === 0 ? (
                        <EmptyState
                            title="لا توجد عروض حالياً"
                            description="تابعنا قريباً!"
                        />
                    ) : (
                        <>
                            <div className={`reveal-stagger flex overflow-x-auto snap-x snap-mandatory gap-4 pb-4 md:grid md:grid-cols-2 lg:grid-cols-4 md:overflow-visible md:pb-0 ${revealed ? 'is-revealed' : ''}`}>
                                {displayItems.map(({ offer, course }) => (
                                    <div
                                        key={offer.id}
                                        className="snap-center min-w-[85vw] md:min-w-0 flex-shrink-0"
                                    >
                                        <OfferCard
                                            offer={offer}
                                            course={course}
                                            onEnterApp={onEnterApp}
                                        />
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