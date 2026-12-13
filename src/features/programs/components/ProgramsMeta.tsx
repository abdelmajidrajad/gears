import { STATUS_LABELS } from '../labels'

type Props = {
    displayedCount: number
    enrollableCount: number
    followableCount: number
    upcomingCount: number
}

export function ProgramsMeta({
    displayedCount,
    enrollableCount,
    followableCount,
    upcomingCount,
}: Props) {
    return (
        <div
            role="status"
            aria-live="polite"
            aria-atomic="true"
            className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-divider bg-surface-card px-4 py-3 shadow-[0_4px_12px_-8px_rgba(15,23,42,0.05)]"
        >
            <p className="md-typescale-body-medium font-bold text-ink">
                عرض <span className="font-bold text-brand-text">{displayedCount}</span> برنامج
            </p>
            <ul className="flex flex-wrap items-center gap-x-4 gap-y-1 md-typescale-label-medium text-secondary-gray">
                <li className="inline-flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-emerald-500" />
                    <span>
                        <span className="font-bold text-ink">{enrollableCount}</span> للانتساب
                    </span>
                </li>
                <li className="inline-flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-amber-500" />
                    <span>
                        <span className="font-bold text-ink">{followableCount}</span> للمتابعة
                    </span>
                </li>
                <li className="inline-flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-muted" />
                    <span>
                        <span className="font-bold text-ink">{upcomingCount}</span>{' '}
                        {STATUS_LABELS.upcoming.short}
                    </span>
                </li>
            </ul>
        </div>
    )
}