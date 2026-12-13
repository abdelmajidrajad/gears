export const DASH = '—'

export function withDash<T extends string | number | null | undefined>(value: T): T | string {
    if (value === null || value === undefined) return DASH
    if (typeof value === 'string' && value.trim() === '') return DASH
    return value
}

export function formatPercent(value: number): number {
    if (Number.isNaN(value)) return 0
    return Math.max(0, Math.min(100, Math.round(value)))
}

const latinLocaleNumber = new Intl.NumberFormat('ar-EG-u-nu-latn')

export function formatNumber(value: number): string {
    return latinLocaleNumber.format(value)
}

const arabicMonthYear = new Intl.DateTimeFormat('ar-u-nu-latn', { month: 'long', year: 'numeric' })

export function formatMonthYear(iso: string): string {
    const d = new Date(iso)
    if (Number.isNaN(d.getTime())) return DASH
    return arabicMonthYear.format(d)
}

export function formatMonthYearParts(iso: string): { month: string; year: string } {
    const d = new Date(iso)
    if (Number.isNaN(d.getTime())) return { month: DASH, year: '' }
    const parts = arabicMonthYear.formatToParts(d)
    const month = parts.find((p) => p.type === 'month')?.value ?? DASH
    const year = parts.find((p) => p.type === 'year')?.value ?? ''
    return { month, year }
}

const arabicLongDate = new Intl.DateTimeFormat('ar-EG-u-nu-latn', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
})

export function formatLongDate(iso: string): string {
    const d = new Date(iso)
    if (Number.isNaN(d.getTime())) return DASH
    return arabicLongDate.format(d)
}
