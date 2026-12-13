'use client'

import { useState } from 'react'
import { Button } from '@/src/components/Button'
import { COURSES } from '../data/courses'
import { CourseCard } from './CourseCard'
import { SectionHeader } from './SectionHeader'
import { EmptyState } from './EmptyState'
import { useReveal } from '../hooks/useReveal'
import type { AuthState } from '../schema'

type Props = {
    auth: AuthState
    onEnterApp: () => void
    showAll?: boolean
    onShowAllChange?: (showAll: boolean) => void
}

const SHOW_LIMIT = 3

export function MostEnrolled({ auth, onEnterApp, showAll: controlledShowAll, onShowAllChange }: Props) {
    const { ref, revealed } = useReveal()
    const [internalShowAll, setInternalShowAll] = useState(false)

    const isControlled = controlledShowAll !== undefined
    const showAll = isControlled ? controlledShowAll : internalShowAll
    const setShowAll = isControlled ? (onShowAllChange || (() => {})) : setInternalShowAll

    const sortedItems = [...COURSES]
        .sort((a, b) => b.studentsCount - a.studentsCount)

    const items = showAll ? sortedItems : sortedItems.slice(0, SHOW_LIMIT)
    const hasMore = sortedItems.length > SHOW_LIMIT

    return (
        <section id="popular" className="bg-surface-card py-14 sm:py-20">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <SectionHeader
                    eyebrow="الأكثر تسجيلاً"
                    title="دورات يفضّلها الطلاب"
                    subtitle="ترتيب حسب عدد المسجلين. سجّل الدخول للوصول إلى المحتوى الكامل."
                />

                <div className="mt-8">
                    {items.length === 0 ? (
                        <EmptyState
                            title="لا توجد دورات شائعة للعرض حالياً"
                            description="تابعنا قريباً!"
                        />
                    ) : (
                        <div
                            ref={ref}
                            className={`reveal-stagger flex md:grid md:grid-cols-2 lg:grid-cols-3 gap-4 overflow-x-auto snap-x snap-mandatory pb-4 md:pb-0 md:overflow-visible [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] ${
                                revealed ? 'is-revealed' : ''
                            }`}
                        >
                            {items.map((course) => (
                                <div
                                    key={course.id}
                                    className="snap-start min-w-[75vw] md:min-w-0 flex-shrink-0"
                                >
                                    <CourseCard
                                        course={course}
                                        auth={auth}
                                        variant="popular"
                                        onEnterApp={onEnterApp}
                                    />
                                </div>
                            ))}
                        </div>
                    )}
                    {hasMore && (
                        <div className="mt-8 flex justify-center">
                            <Button
                                type="button"
                                onClick={() => setShowAll(!showAll)}
                                tone="neutral"
                                size="lg"
                                className="font-extrabold shadow-none hover:shadow-none hover:bg-surface-subtle"
                            >
                                {showAll ? 'عرض أقل' : 'عرض الكل'}
                            </Button>
                        </div>
                    )}
                </div>
            </div>
        </section>
    )
}