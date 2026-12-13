import { memo, type CSSProperties } from 'react'
import Link from 'next/link'
import { Play } from 'lucide-react'
import type { Course } from '../types'
import { COURSE_LEVEL_LABELS } from '../labels'
import { formatDurationLong } from '../data/lookup'

type Props = {
    course: Course
    /** Slug of the program the course belongs to; used to build the course URL. */
    programSlug: string
    lessonCount: number
    totalDurationSec: number
    style?: CSSProperties
}

const LEVEL_CLASS: Record<NonNullable<Course['level']>, string> = {
    beginner: 'bg-emerald-100 text-emerald-800 ring-1 ring-emerald-200',
    intermediate: 'bg-amber-100 text-amber-800 ring-1 ring-amber-200',
    advanced: 'bg-rose-100 text-rose-800 ring-1 ring-rose-200',
}

function CourseCardBase({ course, programSlug, lessonCount, totalDurationSec, style }: Props) {
    const [a, b] = course.thumb
    const levelClass = course.level ? LEVEL_CLASS[course.level] : ''

    return (
        <Link
            href={`/programs/${programSlug}/${course.slug}`}
            aria-label={`استعراض محاضرات دورة ${course.titleAr}`}
            className="lift-card group relative flex h-full flex-col overflow-hidden rounded-3xl border border-divider/80 bg-surface-card shadow-[0_8px_30px_-18px_rgba(15,23,42,0.18)] hover:border-brand/40 hover:shadow-[0_24px_60px_-22px_rgba(30,58,95,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring-brand)]"
            style={style}
        >
            <article className="flex h-full flex-col">
                <div
                    className="relative aspect-[16/9] overflow-hidden"
                    style={{ background: `linear-gradient(135deg, ${a}, ${b})` }}
                >
                    {/* Play glyph */}
                    <div
                        aria-hidden
                        className="absolute inset-0 flex items-center justify-center opacity-95 transition-opacity duration-300 group-hover:opacity-100"
                    >
                        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/15 ring-1 ring-white/40 backdrop-blur-sm transition-transform duration-300 group-hover:scale-110">
                            <Play
                                size={28}
                                strokeWidth={2.25}
                                className="translate-x-0.5 text-white drop-shadow"
                                fill="currentColor"
                            />
                        </span>
                    </div>

                    {/* Bottom legibility gradient */}
                    <div
                        aria-hidden
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/55 via-black/15 to-transparent"
                    />

                    {/* Level chip (top-left in RTL = visually top-right of card) */}
                    {course.level && (
                        <span
                            className={`absolute top-3 start-3 rounded-full px-2.5 py-1 md-typescale-label-medium font-bold ${levelClass}`}
                        >
                            {COURSE_LEVEL_LABELS[course.level]}
                        </span>
                    )}

                    {/* Lesson count — bottom */}
                    <div className="absolute bottom-3 end-3 flex items-center gap-2 md-typescale-label-medium font-bold text-white drop-shadow">
                        <Play size={11} fill="currentColor" />
                        <span>{lessonCount} محاضرة</span>
                    </div>

                    {/* Duration — bottom left */}
                    <div className="absolute bottom-3 start-3 md-typescale-label-medium font-bold text-white/95 drop-shadow">
                        {formatDurationLong(totalDurationSec)}
                    </div>
                </div>

                <div className="flex flex-1 flex-col gap-3 p-6">
                    <h3 className="line-clamp-2 md-typescale-body-large font-extrabold text-ink transition-colors duration-300 group-hover:text-green-leaf">
                        {course.titleAr}
                    </h3>
                    <p className="line-clamp-2 md-typescale-body-medium leading-6 text-muted">
                        {course.descriptionAr}
                    </p>
                    <p className="mt-auto md-typescale-label-medium text-muted">
                        بقلم: {course.instructorAr}
                    </p>
                </div>
            </article>
        </Link>
    )
}

export const CourseCard = memo(CourseCardBase)