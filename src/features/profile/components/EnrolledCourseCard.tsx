'use client'

import { memo, useEffect, useState } from 'react'
import { ArrowLeft } from 'lucide-react'
import { ENROLLED_COURSE, PERCENT } from '../labels'
import type { EnrolledCourse } from '../types'
import { formatNumber, formatPercent } from '../utils/format'

type Props = {
    course: EnrolledCourse
}

function EnrolledCourseCardBase({ course }: Props) {
    const pct = formatPercent(course.progressPct)
    const [fill, setFill] = useState(0)

    useEffect(() => {
        const raf = requestAnimationFrame(() => setFill(pct))
        return () => cancelAnimationFrame(raf)
    }, [pct])

    return (
        <article
            aria-labelledby={`enrolled-${course.id}-title`}
            className="enrolled-course-poster lift-card flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 shadow-[0_8px_30px_-18px_rgba(15,23,42,0.35)]"
        >
            <div className="flex flex-1 flex-col p-5">
                <h3
                    id={`enrolled-${course.id}-title`}
                    className="line-clamp-2 md-typescale-body-large font-extrabold text-white"
                >
                    {course.titleAr}
                </h3>
                {course.instructorAr && (
                    <p className="mt-1 md-typescale-label-medium text-white/75">
                        {ENROLLED_COURSE.instructorPrefix} {course.instructorAr}
                    </p>
                )}
                <div className="mt-auto pt-5">
                    <p className="md-typescale-label-small font-medium text-white/70">
                        {ENROLLED_COURSE.progressLabel}
                    </p>
                    <div className="mt-1.5 flex items-center gap-2.5">
                        <div
                            role="progressbar"
                            aria-label={ENROLLED_COURSE.progressAria(course.titleAr)}
                            aria-valuemin={0}
                            aria-valuemax={100}
                            aria-valuenow={pct}
                            className="h-1.5 w-full overflow-hidden rounded-full bg-white/25"
                        >
                            <div
                                className="h-full rounded-full bg-white transition-[width] duration-700 ease-out motion-reduce:transition-none"
                                style={{ width: `${fill}%` }}
                            />
                        </div>
                        <span
                            className="shrink-0 md-typescale-label-medium font-bold tabular-nums text-white"
                        >
                            {formatNumber(pct)}
                            {PERCENT.symbol}
                        </span>
                    </div>
                </div>
            </div>
            <div className="border-t border-white/15 bg-white/10 px-5 py-4 backdrop-blur-sm">
                <a
                    href={course.resumeUrl}
                    aria-label={ENROLLED_COURSE.ariaResume(course.titleAr)}
                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-white px-4 py-2.5 md-typescale-body-medium font-bold text-brand-indigo transition-colors hover:bg-white/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                    {ENROLLED_COURSE.resumeCta}
                    <ArrowLeft size={14} aria-hidden />
                </a>
            </div>
        </article>
    )
}

export const EnrolledCourseCard = memo(EnrolledCourseCardBase)
