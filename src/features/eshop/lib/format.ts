export const SHIPPING_FEE = 5
export const FREE_SHIPPING_THRESHOLD = 50

const formatter = new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
})

export function formatPrice(amount: number): string {
    if (typeof amount !== 'number' || Number.isNaN(amount)) return '$0'
    return `$${formatter.format(Math.max(0, amount))}`
}

export function formatDateAr(date: string | Date): string {
    const d = typeof date === 'string' ? new Date(date) : date
    if (Number.isNaN(d.getTime())) return ''
    return d.toLocaleDateString('ar-EG', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    })
}

export function generateOrderId(): string {
    const digits = Math.floor(100000 + Math.random() * 900000)
    return `GH-${digits}`
}
