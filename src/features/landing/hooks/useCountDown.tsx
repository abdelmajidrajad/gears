'use client'

import { useEffect, useState, useSyncExternalStore } from 'react'

type TimeLeft = {
    d: number
    h: number
    m: number
    s: number
    done: boolean
}

function diff(target: number): TimeLeft {
    const ms = Math.max(0, target - Date.now())
    const d = Math.floor(ms / 86_400_000)
    const h = Math.floor((ms % 86_400_000) / 3_600_000)
    const m = Math.floor((ms % 3_600_000) / 60_000)
    const s = Math.floor((ms % 60_000) / 1000)
    return { d, h, m, s, done: ms === 0 }
}

/** Empty subscribe — the "store" never notifies; we drive updates ourselves. */
const emptySubscribe = () => () => {}

/** True on the client after hydration, false during SSR and the first client render. */
function useIsClient() {
    return useSyncExternalStore(
        emptySubscribe,
        () => true,   // client snapshot
        () => false,  // server snapshot
    )
}

type Props = {
    /** ISO 8601 date string */
    target: string
    className?: string
    /** Compact style: one line "dd:hh:mm:ss" */
    compact?: boolean
    /** Show only days and hours */
    daysHoursOnly?: boolean
}

export function CountdownTimer({
    target,
    className = '',
    compact = false,
    daysHoursOnly = false,
}: Props) {
    const t = new Date(target).getTime()
    const isClient = useIsClient()

    // First client render matches the server exactly (placeholder), then ticks.
    const [t_left, set] = useState<TimeLeft | null>(null)

    useEffect(() => {
        if (!isClient) return
        // Defer the first set so it doesn't run synchronously in the effect body.
        const id = window.setInterval(() => set(diff(t)), 1000)
        return () => window.clearInterval(id)
    }, [isClient, t])
    // ...but we also want the very first tick immediately, not after 1s:
    // seed it via a microtask instead.
    useEffect(() => {
        if (!isClient) return
        queueMicrotask(() => set(diff(t)))
    }, [isClient, t])

    if (!isClient || t_left === null) {
        return compact ? (
            <span
                className={`font-mono md-typescale-label-medium tabular-nums ${className}`}
            >
                --:--:--:--
            </span>
        ) : (
            <div
                className={`flex items-center gap-1.5 md-typescale-label-medium tabular-nums ${className}`}
            >
                <Cell value="--" label="يوم" />
                <Sep />
                <Cell value="--" label="ساعة" />
                <Sep />
                <Cell value="--" label="دقيقة" />
                <Sep />
                <Cell value="--" label="ثانية" />
            </div>
        )
    }

    if (compact) {
        return (
            <span
                className={`font-mono md-typescale-label-medium tabular-nums ${className}`}
            >
                {String(t_left.d).padStart(2, '0')}:
                {String(t_left.h).padStart(2, '0')}:
                {String(t_left.m).padStart(2, '0')}:
                {String(t_left.s).padStart(2, '0')}
            </span>
        )
    }

    if (daysHoursOnly) {
        return (
            <div
                className={`flex items-center gap-1.5 md-typescale-label-medium tabular-nums ${className}`}
            >
                <Cell value={String(t_left.d).padStart(2, '0')} label="يوم" />
                <Sep />
                <Cell value={String(t_left.h).padStart(2, '0')} label="ساعة" />
            </div>
        )
    }

    return (
        <div
            className={`flex items-center gap-1.5 md-typescale-label-medium tabular-nums ${className}`}
        >
            <Cell value={String(t_left.d).padStart(2, '0')} label="يوم" />
            <Sep />
            <Cell value={String(t_left.h).padStart(2, '0')} label="ساعة" />
            <Sep />
            <Cell value={String(t_left.m).padStart(2, '0')} label="دقيقة" />
            <Sep />
            <Cell value={String(t_left.s).padStart(2, '0')} label="ثانية" />
        </div>
    )
}

function Cell({ value, label }: { value: string; label: string }) {
    return (
        <span className="inline-flex flex-col items-center">
            <span className="rounded-md bg-white/15 px-2 py-1 font-mono md-typescale-body-medium font-bold text-white backdrop-blur">
                {value}
            </span>
            <span className="mt-0.5 md-typescale-label-small uppercase text-white/65">
                {label}
            </span>
        </span>
    )
}

function Sep() {
    return <span className="text-white/40">:</span>
}