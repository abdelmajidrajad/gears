import { useEffect, useState } from 'react'
import { PERCENT, PROGRESS_TONE_CLASS } from '../labels'
import type { ProgressTone } from '../types'
import { formatNumber, formatPercent } from '../utils/format'

type Props = {
    value: number
    tone: ProgressTone
    label: string
    visibleLabel?: string
    compact?: boolean
    className?: string
}

export function ProgressBar({
    value,
    tone,
    label,
    visibleLabel,
    compact = false,
    className = '',
}: Props) {
    const pct = formatPercent(value)
    const [width, setWidth] = useState(0)

    useEffect(() => {
        let inner = 0
        const outer = requestAnimationFrame(() => {
            inner = requestAnimationFrame(() => setWidth(pct))
        })
        return () => {
            cancelAnimationFrame(outer)
            cancelAnimationFrame(inner)
        }
    }, [pct])

    return (
        <div className={className}>
            {visibleLabel && (
                <div className="mb-1.5 flex items-center justify-between md-typescale-label-medium">
                    <span className="font-medium text-secondary-gray">{visibleLabel}</span>
                    <span className="font-bold tabular-nums text-ink">
                        {formatNumber(pct)}
                        {PERCENT.symbol}
                    </span>
                </div>
            )}
            <div
                role="progressbar"
                aria-label={label}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={pct}
                className={`${compact ? 'h-1.5' : 'h-2.5'} w-full overflow-hidden rounded-full bg-ink/10/80`}
            >
                <div
                    className={`h-full rounded-full transition-[width] duration-700 ease-out motion-reduce:transition-none ${PROGRESS_TONE_CLASS[tone]}`}
                    style={{ width: `${width}%` }}
                />
            </div>
        </div>
    )
}
