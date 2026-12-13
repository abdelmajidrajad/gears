import { ArrowLeft } from 'lucide-react'
import { Button } from '@/src/components/Button'
import { CourseIconByName } from './icons'
import { CountdownTimer } from '../hooks/useCountDown'
import type { Course, Offer } from '../schema'

const BADGE_LABEL: Record<Offer['badge'], { ar: string; className: string }> = {
    upcoming:  { ar: 'تبدأ قريباً', className: 'bg-peach/95 text-ink' },
    open:      { ar: 'مفتوحة الآن', className: 'bg-accent-green/95 text-brand-indigo' },
    featured:  { ar: 'مميزة',       className: 'bg-brand-indigo/95 text-white' },
    new:       { ar: 'جديد',        className: 'bg-brand-indigo/95 text-peach' },
}

type Props = {
    offer: Offer
    course: Course
    onEnterApp?: () => void
}

export function OfferCard({ offer, course, onEnterApp }: Props) {
    const [a, b] = course.thumb
    const badge = BADGE_LABEL[offer.badge]

    return (
        <article className="lift-card group relative flex h-full flex-col overflow-hidden rounded-[15px] border border-divider bg-surface-card-alt shadow-elevation-2 hover:border-ink/50">
            <div
                className="relative aspect-video overflow-hidden"
                style={{ background: `linear-gradient(135deg, ${a}, ${b})` }}
            >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.3),transparent_55%)]" />

                <div className="absolute start-3 top-3">
                    {offer.badge === 'upcoming' && offer.startsAt ? (
                        <div className="rounded-lg bg-black/40 backdrop-blur-sm border border-white/10 px-3 py-2">
                            <CountdownTimer target={offer.startsAt} daysHoursOnly />
                        </div>
                    ) : (
                        <span className={`badge-pop inline-flex items-center gap-1 rounded-full px-2.5 py-1 md-typescale-label-small font-extrabold uppercase backdrop-blur ${badge.className}`}>
                            {badge.ar}
                        </span>
                    )}
                </div>

                <div className="absolute inset-0 flex flex-col items-start justify-end p-5">
                    <div className="icon-spin-on-hover flex items-center gap-2 text-white/85">
                        <div className="rounded-xl bg-white/15 p-2 ring-1 ring-white/25 backdrop-blur transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6">
                            <CourseIconByName name={course.icon} className="text-white" size={20} />
                        </div>
                        <span className="md-typescale-label-small font-extrabold uppercase text-white/85">
                            {offer.highlightAr}
                        </span>
                    </div>
                </div>
            </div>

            <div className="flex flex-1 flex-col gap-3 p-5">
                <div>
                    <h3 className="line-clamp-2 md-typescale-body-medium font-extrabold leading-snug text-ink">
                        {course.titleAr}
                    </h3>
                    <p className="mt-1 line-clamp-2 md-typescale-label-medium leading-6 text-muted">
                        {course.descriptionAr}
                    </p>
                </div>

                <Button
                    type="button"
                    onClick={onEnterApp}
                    size="sm"
                    fullWidth
                    icon={ArrowLeft}
                    iconSize={13}
                    className="mt-auto font-extrabold hover:opacity-95"
                >
                    عرض التفاصيل
                </Button>
            </div>
        </article>
    )
}
