const UNITS: Array<{ unit: Intl.RelativeTimeFormatUnit; seconds: number }> = [
    { unit: 'year', seconds: 60 * 60 * 24 * 365 },
    { unit: 'month', seconds: 60 * 60 * 24 * 30 },
    { unit: 'week', seconds: 60 * 60 * 24 * 7 },
    { unit: 'day', seconds: 60 * 60 * 24 },
    { unit: 'hour', seconds: 60 * 60 },
    { unit: 'minute', seconds: 60 },
]

const rtf = new Intl.RelativeTimeFormat('ar-u-nu-latn', { numeric: 'auto' })

export function relativeTime(iso: string, now: number = Date.now()): string {
    const then = new Date(iso).getTime()
    if (Number.isNaN(then)) return '—'
    const diffSeconds = Math.round((then - now) / 1000)
    const abs = Math.abs(diffSeconds)
    for (const { unit, seconds } of UNITS) {
        if (abs >= seconds || unit === 'minute') {
            const value = Math.round(diffSeconds / seconds)
            return rtf.format(value, unit)
        }
    }
    return rtf.format(0, 'second')
}
