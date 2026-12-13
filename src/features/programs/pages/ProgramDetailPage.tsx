'use client'

import { useCallback } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ChevronRight } from 'lucide-react'
import { ButtonLink } from '@/src/components/Button'

import { STATUS_BADGE_META, STATUS_LABELS } from '../labels'
import { PROGRAM_CATEGORIES } from '../data/categories'
import { CourseCard } from '../components/CourseCard'
import { CourseCardSkeleton } from '../components/CourseCardSkeleton'
import { ProgramBriefChips } from '../components/ProgramBriefChips'
import { ProgramInfoButtons } from '../components/ProgramInfoButtons'
import {
    getCourseTotalDuration,
    getCoursesByProgram,
    getLessonsByCourse,
    getProgramDetails,
} from '../data/lookup'
import { NavBar } from '@/src/features/landing/components/NavBar'
import { useAuthState } from '@/src/features/landing/hooks/useAuthState'
import type { Program } from '../types'

type Props = {
    program: Program
}

export function ProgramDetailPageSkeleton({ program }: Props) {
    const [a, b] = program.thumb
    const badge = STATUS_BADGE_META[program.status]
    const label = STATUS_LABELS[program.status]
    const categoryName =
        PROGRAM_CATEGORIES.find((c) => c.id === program.categoryId)?.nameAr ?? null

    return (
        <div aria-hidden className="min-h-screen bg-surface-page">
            <div className="pt-[var(--nav-h)]">
                <div className="mx-auto flex max-w-7xl items-center gap-2 px-4 pt-8 pb-4 sm:px-6 lg:px-8">
                    <span className="inline-flex items-center gap-1 md-typescale-label-medium text-muted">
                        <ChevronRight size={14} />
                        جميع البرامج
                    </span>
                    <span aria-hidden>/</span>
                    <span className="md-typescale-label-medium font-bold text-ink">
                        {program.titleAr}
                    </span>
                </div>
            </div>

            <section className="mx-auto flex max-w-7xl flex-col gap-8 px-4 pb-12 pt-4 sm:px-6 sm:pt-6 lg:flex-row lg:items-stretch lg:gap-10 lg:px-8 lg:pt-8">
                <div className="relative aspect-[5/4] w-full overflow-hidden rounded-3xl shadow-elevation-2 lg:max-w-sm">
                    <div
                        className="absolute inset-0"
                        style={{ background: `linear-gradient(135deg, ${a}, ${b})` }}
                    >
                        <Image
                            src={program.image}
                            alt=""
                            fill
                            sizes="(min-width: 1024px) 33vw, 100vw"
                            className="object-cover opacity-30"
                            priority
                        />
                    </div>
                </div>
                <div className="flex flex-1 flex-col gap-5">
                    <div className="flex flex-wrap items-center gap-2">
                        {categoryName && (
                            <span className="rounded-full bg-surface-card/90 px-2.5 py-1 md-typescale-label-medium font-bold text-ink shadow-sm ring-1 ring-divider">
                                {categoryName}
                            </span>
                        )}
                        <span
                            aria-label={label.aria}
                            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 md-typescale-label-medium font-bold shadow-sm ${badge.classes}`}
                        >
                            <span className={`h-1.5 w-1.5 rounded-full ${badge.dot}`} />
                            {label.short}
                        </span>
                    </div>
                    <div className="h-10 w-2/3 rounded bg-ink/10 animate-pulse" />
                    <div className="space-y-2">
                        <div className="h-4 w-full rounded bg-ink/10 animate-pulse" />
                        <div className="h-4 w-11/12 rounded bg-ink/10 animate-pulse" />
                    </div>
                </div>
            </section>

            <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
                <header className="flex items-center gap-3 pb-6 pt-2">
                    <h2 className="md-typescale-title-medium font-bold text-ink">دورات البرنامج</h2>
                    <span aria-hidden className="h-px flex-1 bg-ink/10" />
                </header>
                <ul role="list" className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {Array.from({ length: 3 }).map((_, i) => (
                        <li key={i}>
                            <CourseCardSkeleton />
                        </li>
                    ))}
                </ul>
            </section>
        </div>
    )
}

export function ProgramDetailPage({ program }: Props) {
    const router = useRouter()
    const auth = useAuthState()
    const onEnterApp = useCallback(() => router.push('/login'), [router])

    const courses = getCoursesByProgram(program.id)
    const details = getProgramDetails(program.slug)
    const badge = STATUS_BADGE_META[program.status]
    const label = STATUS_LABELS[program.status]
    const categoryName =
        PROGRAM_CATEGORIES.find((c) => c.id === program.categoryId)?.nameAr ?? null

    return (
        <main className="min-h-screen bg-surface-page text-ink">
            <NavBar auth={auth} onEnterApp={onEnterApp} />

            <div className="pt-[var(--nav-h)]">
                <div className="mx-auto flex max-w-7xl items-center gap-2 px-4 pt-8 pb-4 sm:px-6 lg:px-8">
                    <Link
                        href="/all-programs"
                        className="inline-flex items-center gap-1 rounded-full px-2 py-1 md-typescale-label-medium text-muted transition hover:bg-surface-card-alt hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring-brand)]"
                    >
                        <ChevronRight size={14} />
                        جميع البرامج
                    </Link>
                    <span aria-hidden>/</span>
                    <span className="px-2 py-1 md-typescale-label-medium font-bold text-ink">
                        {program.titleAr}
                    </span>
                </div>
            </div>

            <section className="mx-auto flex max-w-7xl flex-col gap-8 px-4 pb-12 pt-2 sm:px-6 lg:flex-row lg:items-stretch lg:gap-10 lg:px-8">
                <div className="relative aspect-[5/4] w-full overflow-hidden rounded-3xl shadow-elevation-2 lg:max-w-sm">
                    <div
                        className="absolute inset-0"
                        style={{
                            background: `linear-gradient(135deg, ${program.thumb[0]}, ${program.thumb[1]})`,
                        }}
                    >
                        <Image
                            src={program.image}
                            alt={program.titleAr}
                            fill
                            sizes="(min-width: 1024px) 384px, 100vw"
                            className="object-cover opacity-70"
                            priority
                        />
                    </div>
                </div>

                <div className="flex flex-1 flex-col gap-4">
                    <div className="flex flex-wrap items-center gap-2">
                        {categoryName && (
                            <span className="rounded-full bg-surface-card/90 px-2.5 py-1 md-typescale-label-medium font-bold text-ink shadow-sm ring-1 ring-divider">
                                {categoryName}
                            </span>
                        )}
                        <span
                            aria-label={label.aria}
                            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 md-typescale-label-medium font-bold shadow-sm ${badge.classes}`}
                        >
                            <span className={`h-1.5 w-1.5 rounded-full ${badge.dot}`} />
                            {label.short}
                        </span>
                    </div>
                    <h1 className="md-typescale-headline-small font-bold text-ink">
                        {program.titleAr}
                    </h1>
                    <p className="max-w-2xl md-typescale-body-large leading-7 text-secondary-gray">
                        {program.descriptionAr}
                    </p>
                </div>
            </section>

            <section className="mx-auto grid max-w-7xl gap-4 px-4 pb-4 sm:px-6 lg:grid-cols-2 lg:gap-5 lg:px-8">
                <ProgramBriefChips brief={details?.brief} />
                <ProgramInfoButtons sections={details?.infoSections} />
            </section>

            <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
                <header className="flex items-center gap-3 pb-6 pt-2">
                    <h2 className="md-typescale-title-medium font-bold text-ink">دورات البرنامج</h2>
                    <span aria-hidden className="h-px flex-1 bg-ink/10" />
                    <span className="md-typescale-label-medium text-muted">
                        <span className="font-bold">{courses.length}</span> دورة
                    </span>
                </header>

                {courses.length === 0 ? (
                    <div className="rounded-3xl border border-dashed border-divider bg-surface-card px-6 py-14 text-center">
                        <p className="md-typescale-body-large font-bold text-ink">
                            لا توجد دورات في هذا البرنامج بعد
                        </p>
                        <p className="mt-2 md-typescale-body-medium text-muted">
                            تابعنا قريباً لإطلاع جديد على دورات هذا البرنامج.
                        </p>
                        <ButtonLink
                            href="/all-programs"
                            size="lg"
                            className="mt-6 font-bold shadow-[0_8px_24px_-8px_rgba(var(--color-accent-green-rgb),0.28)]"
                        >
                            استعرض البرامج
                        </ButtonLink>
                    </div>
                ) : (
                    <ul role="list" className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {courses.map((course) => {
                            const lessons = getLessonsByCourse(course.id)
                            return (
                                <li key={course.id}>
                                    <CourseCard
                                        course={course}
                                        programSlug={program.slug}
                                        lessonCount={lessons.length}
                                        totalDurationSec={getCourseTotalDuration(lessons)}
                                    />
                                </li>
                            )
                        })}
                    </ul>
                )}
            </section>

            <footer className="border-t border-divider bg-surface-card">
                <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-6 md-typescale-label-medium text-secondary-gray sm:flex-row sm:px-6 lg:px-8">
                    <span>
                        © {new Date().getFullYear()} أكاديمية غراس العلم. جميع الحقوق محفوظة.
                    </span>
                </div>
            </footer>
        </main>
    )
}