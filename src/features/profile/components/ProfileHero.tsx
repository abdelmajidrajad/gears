import { CalendarDays, Mail, Pencil } from 'lucide-react'
import { useReveal } from '@/src/features/landing/hooks/useReveal'
import { PROFILE_HEADER, PROFILE_HERO, STAT_LABELS } from '../labels'
import type { ProfileStats, ProfileStudent } from '../types'
import { formatLongDate, withDash } from '../utils/format'
import { displayName, getInitials } from '../utils/initials'
import { Avatar } from './Avatar'
import { StatTile } from './StatTile'

const STAT_CONFIG: Array<{
    key: keyof ProfileStats
    iconBg: string
    iconColor: string
    iconKey: 'graduation' | 'check' | 'award' | 'heart'
}> = [
    { key: 'enrolled', iconBg: 'bg-teal/10', iconColor: 'text-teal', iconKey: 'graduation' },
    { key: 'completed', iconBg: 'bg-emerald-100', iconColor: 'text-emerald-700', iconKey: 'check' },
    { key: 'certificates', iconBg: 'bg-amber-100', iconColor: 'text-amber-600', iconKey: 'award' },
    { key: 'wishlist', iconBg: 'bg-brand/10', iconColor: 'text-brand-text', iconKey: 'heart' },
]

/* Static scrim over the animated brand gradient: heavier toward the physical
   right edge, where the RTL identity block sits, to keep white text AA-safe. */
const COVER_SCRIM =
    'linear-gradient(to left, rgba(34, 32, 95, 0.66) 0%, rgba(34, 32, 95, 0.30) 45%, rgba(34, 32, 95, 0.10) 100%)'

type Props = {
    student: ProfileStudent
    stats: ProfileStats
    onEdit: () => void
}

export function ProfileHero({ student, stats, onEdit }: Props) {
    const { ref, revealed } = useReveal<HTMLElement>()
    const name = displayName(student.nameAr, student.firstname, student.lastname)
    const initials = getInitials(student.firstname, student.lastname)
    const memberSince = student.registrationDate
        ? formatLongDate(student.registrationDate)
        : null
    const email = withDash(student.email)

    return (
        <header
            ref={ref}
            aria-labelledby="profile-hero-greeting"
            className={`reveal overflow-hidden rounded-3xl border border-divider bg-surface-card shadow-[0_8px_30px_-18px_rgba(15,23,42,0.18)] ${
                revealed ? 'is-revealed' : ''
            }`}
        >
            <div className="page-hero-gradient relative">
                <span aria-hidden className="absolute inset-0" style={{ background: COVER_SCRIM }} />
                <div className="relative flex flex-col items-start gap-5 px-5 pb-7 pt-7 sm:flex-row sm:items-center sm:gap-6 sm:px-8 sm:pb-8 sm:pt-9">
                    <div className="shrink-0 rounded-2xl bg-white/15 p-1.5 ring-1 ring-white/25 backdrop-blur-sm">
                        <Avatar
                            name={name || student.username}
                            initials={initials}
                            src={student.avatarUrl}
                            size={88}
                        />
                    </div>
                    <div className="min-w-0 flex-1">
                        <span className="inline-flex items-center rounded-full bg-white/15 px-3 py-1 md-typescale-label-medium font-bold text-white ring-1 ring-white/25">
                            {PROFILE_HEADER.eyebrow}
                        </span>
                        <h1
                            id="profile-hero-greeting"
                            className="mt-2 md-typescale-headline-small font-bold text-white"
                        >
                            {name
                                ? `${PROFILE_HEADER.greetingPrefix} ${name}`
                                : PROFILE_HEADER.fallbackGreeting}
                        </h1>
                        <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2">
                            <p className="inline-flex items-center gap-1.5 md-typescale-label-medium text-white/80">
                                <Mail size={13} aria-hidden className="shrink-0" />
                                <span className="truncate">
                                    {email}
                                </span>
                            </p>
                            {memberSince && (
                                <p className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 md-typescale-label-medium font-medium text-white/85 ring-1 ring-white/25">
                                    <CalendarDays size={12} aria-hidden className="shrink-0" />
                                    {PROFILE_HERO.memberSincePrefix} {memberSince}
                                </p>
                            )}
                        </div>
                    </div>
                    <button
                        type="button"
                        onClick={onEdit}
                        aria-label={PROFILE_HERO.editAria}
                        className="inline-flex shrink-0 items-center justify-center gap-1.5 self-start rounded-full bg-white px-4 py-2 md-typescale-label-medium font-bold text-brand-indigo transition-colors hover:bg-white/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:self-auto"
                    >
                        <Pencil size={13} aria-hidden />
                        {PROFILE_HERO.editCta}
                    </button>
                </div>
            </div>
            <div className="px-5 pb-6 pt-5 sm:px-8 sm:pb-8">
                <h2 className="md-typescale-headline-small font-bold text-ink">
                    {PROFILE_HERO.statsHeading}
                </h2>
                <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
                    {STAT_CONFIG.map(({ key, iconBg, iconColor, iconKey }) => (
                        <StatTile
                            key={key}
                            value={stats[key]}
                            label={STAT_LABELS[key]}
                            iconKey={iconKey}
                            iconBg={iconBg}
                            iconColor={iconColor}
                            compact
                        />
                    ))}
                </div>
            </div>
        </header>
    )
}
