'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, Clock3, Target } from 'lucide-react'
import { useReveal } from '@/src/features/landing/hooks/useReveal'
import { CURRENT_COURSE, ENROLLED_COURSE, SECTION } from '../labels'
import type { CurrentCourse } from '../types'
import { relativeTime } from '../utils/relativeTime'

type Props = {
    course: CurrentCourse
}

const RING_RADIUS = 46
const RING_STROKE = 7
const RING_SIZE = (RING_RADIUS + RING_STROKE) * 2

function useAnimatedProgress(targetPct: number) {
    const [pct, setPct] = useState(0)
    const rafRef = useRef<number>(0)
    const startRef = useRef<number>(0)
    const FROM_EFFECT = 1800

    useEffect(() => {
        startRef.current = performance.now()
        const animate = (now: number) => {
            const elapsed = now - startRef.current
            const t = Math.min(elapsed / FROM_EFFECT, 1)
            const ease = t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t
            setPct(Math.round(ease * targetPct))
            if (t < 1) rafRef.current = requestAnimationFrame(animate)
        }
        rafRef.current = requestAnimationFrame(animate)
        return () => cancelAnimationFrame(rafRef.current)
    }, [targetPct])

    return pct
}

function AttendanceBadge({ value }: { value: number }) {
    return (
        <div className="mt-2 flex flex-col items-center gap-0.5">
            <span className="md-typescale-label-medium font-bold tabular-nums text-ink">{value}%</span>
            <span className="md-typescale-label-small text-muted">{CURRENT_COURSE.attendanceBadge}</span>
        </div>
    )
}

export function CurrentCourseCard({ course }: Props) {
    const { ref, revealed } = useReveal<HTMLElement>()
    const lastAccessed = relativeTime(course.lastAccessedAt)
    const milestone = course.nextMilestone.labelAr.trim() || CURRENT_COURSE.milestoneFallback
    const animatedPct = useAnimatedProgress(course.progressPct)

    const circumference = 2 * Math.PI * RING_RADIUS
    const strokeDashoffset = circumference * (1 - animatedPct / 100)

    return (
        <section id="current-course" aria-labelledby="current-course-heading" className="mt-2">
            <h2
                id="current-course-heading"
                className="md-typescale-body-large font-bold text-ink"
            >
                {SECTION.C.title}
            </h2>
            <article
                ref={ref}
                aria-labelledby="current-course-title"
                className={`reveal lift-card mt-3 overflow-hidden rounded-2xl border border-divider bg-surface-card shadow-[0_8px_30px_-18px_rgba(15,23,42,0.18)] ${
                    revealed ? 'is-revealed' : ''
                }`}
            >
                <div className="flex flex-col sm:flex-row">
                    <div
                        aria-hidden
                        className={`relative flex shrink-0 flex-col items-center justify-center p-6 sm:w-52 sm:p-8 ${
                            course.thumb
                                ? ''
                                : 'current-course-thumb-fallback'
                        }`}
                        style={
                            course.thumb
                                ? {
                                      background: `linear-gradient(135deg, ${course.thumb[0]} 0%, ${course.thumb[1]} 100%)`,
                                  }
                                : undefined
                        }
                    >
                        <div className="relative">
                            <svg
                                width={RING_SIZE}
                                height={RING_SIZE}
                                viewBox={`0 0 ${RING_SIZE} ${RING_SIZE}`}
                                aria-hidden
                                className="-rotate-90"
                            >
                                <circle
                                    cx={RING_SIZE / 2}
                                    cy={RING_SIZE / 2}
                                    r={RING_RADIUS}
                                    fill="none"
                                    stroke="rgba(255,255,255,0.25)"
                                    strokeWidth={RING_STROKE}
                                />
                                <circle
                                    cx={RING_SIZE / 2}
                                    cy={RING_SIZE / 2}
                                    r={RING_RADIUS}
                                    fill="none"
                                    stroke="#ffffff"
                                    strokeWidth={RING_STROKE}
                                    strokeLinecap="round"
                                    strokeDasharray={circumference}
                                    strokeDashoffset={strokeDashoffset}
                                    className="transition-[stroke-dashoffset] duration-700 ease-out"
                                />
                            </svg>
                            <div
                                aria-hidden
                                className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center"
                            >
                                <span className="text-2xl font-bold tabular-nums leading-none text-white">
                                    {animatedPct}
                                </span>
                                <span className="md-typescale-label-small text-white/70">%</span>
                            </div>
                        </div>
                        <AttendanceBadge value={course.attendancePct} />
                    </div>

                    <div className="flex flex-1 flex-col p-5 sm:p-6 sm:pe-5">
                        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                            <div className="min-w-0 flex-1">
                                <h3
                                    id="current-course-title"
                                    className="line-clamp-2 md-typescale-body-large font-extrabold text-ink"
                                >
                                    {course.titleAr}
                                </h3>
                                {course.instructorAr && (
                                    <p className="mt-1 md-typescale-label-medium text-muted">
                                        {ENROLLED_COURSE.instructorPrefix} {course.instructorAr}
                                    </p>
                                )}
                            </div>

                            <div className="shrink-0 rounded-xl border border-ink/20 bg-ink/8 px-4 py-2.5">
                                <div className="flex items-center gap-1.5">
                                    <Target size={14} className="shrink-0 text-green-leaf" aria-hidden />
                                    <span className="md-typescale-label-medium font-bold text-ink">
                                        {CURRENT_COURSE.ariaMilestone}:
                                    </span>
                                </div>
                                <p className="mt-0.5 md-typescale-label-medium text-secondary-gray">{milestone}</p>
                            </div>
                        </div>

                        {lastAccessed && (
                            <p className="mt-4 inline-flex items-center gap-1.5 md-typescale-label-medium text-muted">
                                <Clock3 size={13} className="shrink-0 text-muted" aria-hidden />
                                {CURRENT_COURSE.lastAccessedPrefix} {lastAccessed}
                            </p>
                        )}

                        <div className="mt-auto pt-4">
                            <a
                                href={course.resumeUrl}
                                aria-label={CURRENT_COURSE.ariaResume(course.titleAr)}
                                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-indigo px-6 py-3 md-typescale-body-medium font-bold text-white transition-all hover:bg-brand-hover hover:shadow-[0_8px_20px_-6px_rgba(110,193,228,0.32)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring-brand)] sm:w-auto"
                            >
                                {CURRENT_COURSE.resumeCta}
                                <ArrowLeft size={15} aria-hidden />
                            </a>
                        </div>
                    </div>
                </div>
            </article>
        </section>
    )
}
