import { ArrowLeft, Clock, Star, Users } from 'lucide-react'
import { CourseIconByName } from './icons'
import type { AuthState, Course } from '../schema'

type CourseCardVariant = 'popular' | 'new' | 'continue'

type Props = {
    course: Course
    auth: AuthState
    variant?: CourseCardVariant
    progressPct?: number
    onEnterApp?: () => void
}

export function CourseCard({ course, auth, variant = 'popular', progressPct, onEnterApp }: Props) {
    const [a, b] = course.thumb
    const category = course.status.includes('new') ? 'جديد' : null
    const isContinue = variant === 'continue'

    return (
 <article className="lift-card group relative flex h-full flex-col overflow-hidden rounded-[15px] border border-divider bg-surface-card-alt shadow-elevation-2 hover:border-ink/50">            {/* Thumbnail */}
            <div
                className="relative aspect-16/10 overflow-hidden"
                style={{ background: `linear-gradient(135deg, ${a}, ${b})` }}
            >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(255,255,255,0.3),transparent_50%)]" />

                <div className="absolute start-3 top-3 flex items-center gap-1.5">
                    {category && (
 <span className="badge-pop inline-flex items-center gap-1 rounded-full bg-emerald-500 px-2 py-0.5 md-typescale-label-small font-extrabold uppercase text-white shadow-sm">
                            {category}
                        </span>
                    )}
                    {course.status.includes('featured') && (
                        <span
                        style={{ animationDelay: '120ms' }}
                        className="badge-pop inline-flex items-center gap-1 rounded-full bg-amber-500 px-2 py-0.5 md-typescale-label-small font-extrabold uppercase text-white shadow-sm">
                            مميزة
                        </span>
                    )}
                </div>

                <div className="icon-spin-on-hover absolute inset-0 flex items-center justify-center">
                    <div className="rounded-2xl bg-white/15 p-3 ring-1 ring-white/25 backdrop-blur transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6">
                        <CourseIconByName name={course.icon} className="text-white" size={32} />
                    </div>
                </div>

                {isContinue && typeof progressPct === 'number' && (
                    <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/55 to-transparent p-3">
                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/20">
                            <div
                                className="h-full rounded-full bg-emerald-400 transition-all"
                                style={{ width: `${Math.min(100, Math.max(0, progressPct))}%` }}
                            />
                        </div>
                        <div className="mt-1 md-typescale-label-small font-extrabold text-white/90">
                            {progressPct}% مُكتمل
                        </div>
                    </div>
                )}
            </div>

            {/* Body */}
            <div className="flex flex-1 flex-col gap-3 p-5">
                <div>
                    <h3 className="line-clamp-2 md-typescale-body-medium font-extrabold leading-snug text-ink">
                        {course.titleAr}
                    </h3>
                    <p className="mt-1 line-clamp-2 md-typescale-label-medium leading-6 text-muted">
                        {course.descriptionAr}
                    </p>
                </div>

                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 md-typescale-label-small text-muted">
                    <span className="inline-flex items-center gap-1">
                        <Users size={11} /> {course.studentsCount.toLocaleString('ar-EG-u-nu-latn')} طالباً
                    </span>
                    {course.rating && (
                        <span className="inline-flex items-center gap-1">
                            <Star size={11} className="fill-amber-400 text-amber-400" /> {course.rating.toFixed(1)}
                        </span>
                    )}
                    {course.durationWeeks && (
                        <span className="inline-flex items-center gap-1">
                            <Clock size={11} /> {course.durationWeeks} أسابيع
                        </span>
                    )}
                </div>

                    <p className="md-typescale-label-small text-muted/70">المحاضر: {course.instructor}</p>

                <div className="mt-auto flex items-center justify-between gap-2 pt-2">
                    <span className="inline-flex items-center gap-1 rounded-[20em] bg-accent-green/15 px-2 py-0.5 md-typescale-label-small font-extrabold uppercase text-green-leaf">
                        مجانية بالكامل
                    </span>

                    {auth === 'authenticated' ? (
                        <a
                            href={`#course-${course.slug}`}
                            className="inline-flex items-center gap-1 md-typescale-label-medium font-extrabold text-ink transition hover:text-ink"
                            onClick={(e) => {
                                if (!onEnterApp) return
                                e.preventDefault()
                                onEnterApp()
                            }}
                        >
                            {isContinue ? 'استكمال التعلم' : 'ابدأ التعلم'}
                            <ArrowLeft size={13} />
                        </a>
                    ) : (
                        <button
                            type="button"
                            onClick={onEnterApp}
                            className="inline-flex items-center gap-1 md-typescale-label-medium font-extrabold text-ink transition hover:text-ink"
                        >
                            سجّل الدخول للوصول
                            <ArrowLeft size={13} />
                        </button>
                    )}
                </div>

                {auth !== 'authenticated' && (
                    <p className="-mt-1 md-typescale-label-small text-muted/70">(تسجيل الدخول مطلوب للوصول إلى الدورات)</p>
                )}
                {auth === 'authenticated' && !isContinue && (
                    <p className="-mt-1 md-typescale-label-small text-muted/70">(انقر لبدء التعلم)</p>
                )}
            </div>
        </article>
    )
}