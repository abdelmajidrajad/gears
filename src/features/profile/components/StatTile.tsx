import { Award, CircleCheck, GraduationCap, Heart } from 'lucide-react'
import { formatNumber } from '../utils/format'

export type StatIconKey = 'graduation' | 'check' | 'award' | 'heart'

type Props = {
    value: number
    label: string
    iconKey?: StatIconKey
    iconBg?: string
    iconColor?: string
    compact?: boolean
}

const ICON_MAP: Record<StatIconKey, typeof GraduationCap> = {
    graduation: GraduationCap,
    check: CircleCheck,
    award: Award,
    heart: Heart,
}

export function StatTile({
    value,
    label,
    iconKey = 'graduation',
    iconBg = 'bg-teal/10',
    iconColor = 'text-green-leaf',
    compact = false,
}: Props) {
    const Icon = ICON_MAP[iconKey]
    return (
        <div
            className={`lift-card rounded-2xl border border-divider bg-surface-card shadow-[0_8px_30px_-18px_rgba(15,23,42,0.18)] ${
                compact ? 'p-3.5 sm:p-4' : 'p-4 sm:p-5'
            }`}
        >
            <div className="flex items-center gap-2.5">
                <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${iconBg} ${iconColor}`}
                >
                    <Icon size={14} aria-hidden />
                </span>
                <p className="md-typescale-headline-large font-bold tabular-nums leading-none text-ink">
                    {formatNumber(value)}
                </p>
            </div>
            <p className="mt-1.5 md-typescale-label-large text-secondary-gray font-medium">{label}</p>
        </div>
    )
}
