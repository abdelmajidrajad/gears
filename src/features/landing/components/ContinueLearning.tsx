'use client'

import { useState } from 'react'
import { ArrowLeft, BookOpen, Compass } from 'lucide-react'
import { COURSES } from '../data/courses'
import { CourseCard } from './CourseCard'
import { EmptyState } from './EmptyState'
import { useMediaQuery } from '../hooks/useMediaQuery'
import type { AuthState } from '../schema'

type Props = {
    auth: AuthState
    onEnterApp: () => void
}

const MOCK_IN_PROGRESS: Record<string, number> = {
    'crs-foundations': 45,
    'crs-quranic': 72,
    'crs-arabic': 30,
}

const SHOW_LIMIT = 2

export function ContinueLearning({ auth, onEnterApp }: Props) {
    const [showAll, setShowAll] = useState(false)
    const isDesktop = useMediaQuery('(min-width: 768px)')

    if (auth !== 'authenticated') return null

    const allItems = COURSES.filter((c) => MOCK_IN_PROGRESS[c.id] !== undefined)
    const items = (showAll || isDesktop) ? allItems : allItems.slice(0, SHOW_LIMIT)

    return (
        <section id="continue" className="bg-surface-card py-14 sm:py-20">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                        <span className="inline-flex items-center gap-1.5 rounded-[20em] bg-ink/15 px-3 py-1 md-typescale-label-small font-extrabold uppercase text-ink">
                            <BookOpen size={12} />
                            تعلّمك مستمر
                        </span>
                        <h2 className="mt-3 md-typescale-headline-small font-extrabold leading-tight text-ink sm:md-typescale-headline-medium lg:md-typescale-headline-small">
                            استكمال التعلم
                        </h2>
                        <p className="mt-2 md-typescale-label-large leading-7 text-secondary-gray">
                            يتم حفظ تقدمك تلقائياً. استكمل من حيث توقفت!
                        </p>
                    </div>
                    <a
                        href="#continue-all"
                        onClick={(e) => {
                            e.preventDefault()
                            setShowAll((s) => !s)
                        }}
                        className="md:hidden inline-flex items-center gap-1 self-start md-typescale-label-medium font-extrabold text-ink transition hover:text-ink sm:self-auto"
                    >
                        {showAll ? 'عرض أقل' : 'عرض الكل'}
                        <ArrowLeft size={12} />
                    </a>
                </div>

                <div className="mt-2">
                    {items.length === 0 ? (
                        <EmptyState
                            title="لم تبدأ أي دورة بعد"
                            description="استكشف الكتالوج للبدء!"
                            icon={<Compass size={20} />}
                        />
                    ) : (
                        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                            {items.map((course) => (
                                <CourseCard
                                    key={course.id}
                                    course={course}
                                    auth={auth}
                                    variant="continue"
                                    progressPct={MOCK_IN_PROGRESS[course.id]}
                                    onEnterApp={onEnterApp}
                                />
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </section>
    )
}