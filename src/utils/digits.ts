const DIGIT_MAP: Record<string, string> = {
    '٠': '0', '١': '1', '٢': '2', '٣': '3', '٤': '4',
    '٥': '5', '٦': '6', '٧': '7', '٨': '8', '٩': '9',
    '۰': '0', '۱': '1', '۲': '2', '۳': '3', '۴': '4',
    '۵': '5', '۶': '6', '۷': '7', '۸': '8', '۹': '9',
}

export function toWesternDigits(input: string): string {
    if (!input) return input
    let out = ''
    for (const ch of input) {
        out += DIGIT_MAP[ch] ?? ch
    }
    return out
}

export function stripToNational(raw: string, dial: string): string {
    let s = raw.trim().replace(/[\s\-()]/g, '')
    if (dial && dial !== '+' && s.startsWith(dial)) {
        s = s.slice(dial.length)
    } else if (dial && dial !== '+' && s.startsWith('00' + dial.slice(1))) {
        s = s.slice('00'.length + dial.length - 1)
    }
    while (s.startsWith('0')) s = s.slice(1)
    return s
}

export function onlyDigits(input: string): string {
    return toWesternDigits(input).replace(/\D/g, '')
}