import { useReveal } from '@/src/features/landing/hooks/useReveal'
import { SECTION, STAT_LABELS } from '../labels'
import type { ProfileStats } from '../types'
import { StatTile, type StatIconKey } from './StatTile'

type Props = {
    stats: ProfileStats
}

const STAT_META: Array<{ key: keyof ProfileStats; iconKey: StatIconKey; iconBg: string; iconColor: string }> = [
    { key: 'enrolled', iconKey: 'graduation', iconBg: 'bg-teal/10', iconColor: 'text-green-leaf' },
    { key: 'completed', iconKey: 'check', iconBg: 'bg-emerald-100', iconColor: 'text-emerald-700' },
    { key: 'certificates', iconKey: 'award', iconBg: 'bg-amber-100', iconColor: 'text-amber-600' },
    { key: 'wishlist', iconKey: 'heart', iconBg: 'bg-brand/10', iconColor: 'text-brand-text' },
]

export function QuickStatsGrid({ stats }: Props) {
    const { ref, revealed } = useReveal<HTMLDivElement>()
    return (
        <section id="quick-stats" aria-labelledby="quick-stats-heading" className="mt-10">
            <h2 id="quick-stats-heading" className="md-typescale-headline-small font-bold text-ink">
                {SECTION.A.title}
            </h2>
            <div
                ref={ref}
                className={`reveal-stagger mt-4 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 ${
                    revealed ? 'is-revealed' : ''
                }`}
            >
                {STAT_META.map(({ key, iconKey, iconBg, iconColor }) => (
                    <StatTile
                        key={key}
                        value={stats[key]}
                        label={STAT_LABELS[key]}
                        iconKey={iconKey}
                        iconBg={iconBg}
                        iconColor={iconColor}
                    />
                ))}
            </div>
        </section>
    )
}
