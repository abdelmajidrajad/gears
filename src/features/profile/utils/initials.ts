function firstGrapheme(s: string): string {
    const trimmed = s.trim()
    if (!trimmed) return ''
    return Array.from(trimmed)[0] ?? ''
}

export function getInitials(firstName?: string, lastName?: string): string {
    const a = firstGrapheme(firstName ?? '')
    const b = firstGrapheme(lastName ?? '')
    const combined = `${a}${b}`.trim()
    if (combined) return combined.toUpperCase()
    return '؟'
}

export function displayName(nameAr?: string, firstName?: string, lastName?: string): string {
    if (nameAr && nameAr.trim()) return nameAr
    const full = `${firstName ?? ''} ${lastName ?? ''}`.trim()
    return full
}
