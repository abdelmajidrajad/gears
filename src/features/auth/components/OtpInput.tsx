import { useEffect, useRef, type ChangeEvent, type ClipboardEvent, type KeyboardEvent } from 'react'
import { toWesternDigits } from '@/src/utils/digits'

type OtpInputProps = {
    length?: number
    value: string
    onChange: (v: string) => void
    onComplete?: (v: string) => void
    autoFocus?: boolean
}

export function OtpInput({ length = 6, value, onChange, onComplete, autoFocus = true }: OtpInputProps) {
    const refs = useRef<Array<HTMLInputElement | null>>([])
    const digits = value.padEnd(length, ' ').split('').slice(0, length)

    useEffect(() => {
        if (autoFocus && refs.current[0]) refs.current[0]?.focus()
    }, [autoFocus])

    const setDigit = (idx: number, ch: string) => {
        const next = digits.slice()
        next[idx] = ch
        const joined = next.join('').replace(/ /g, '')
        onChange(joined)
        if (ch && idx < length - 1) refs.current[idx + 1]?.focus()
        if (joined.length === length) onComplete?.(joined)
    }

    const focusIndex = (idx: number) => {
        window.requestAnimationFrame(() => refs.current[idx]?.focus())
    }

    const normalize = (raw: string) => toWesternDigits(raw).replace(/\D/g, '')

    const handleChange = (idx: number) => (e: ChangeEvent<HTMLInputElement>) => {
        const raw = normalize(e.target.value)
        if (!raw) {
            setDigit(idx, ' ')
            return
        }
        const ch = raw.slice(-1)
        setDigit(idx, ch)
        if (raw.length > 1 && idx < length - 1) {
            const rest = raw.slice(0, -1).slice(0, length - 1 - idx)
            let cursor = idx + 1
            let full = (digits.join('') + rest).slice(0, length)
            for (let i = 0; i < full.length; i++) {
                if (full[i] === ' ') full = full.slice(0, i) + full[i + 1] + ' '.repeat(length)
            }
            onChange(full.replace(/ /g, '').slice(0, length))
            cursor = Math.min(cursor + rest.length, length - 1)
            focusIndex(cursor)
        }
    }

    const handleKey = (idx: number) => (e: KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Backspace') {
            e.preventDefault()
            if (digits[idx] && digits[idx] !== ' ') {
                setDigit(idx, ' ')
            }
            if (idx > 0) {
                focusIndex(idx - 1)
            }
        } else if (e.key === 'ArrowLeft' && idx > 0) {
            refs.current[idx - 1]?.focus()
            e.preventDefault()
        } else if (e.key === 'ArrowRight' && idx < length - 1) {
            refs.current[idx + 1]?.focus()
            e.preventDefault()
        }
    }

    const handlePaste = (e: ClipboardEvent<HTMLInputElement>) => {
        const data = normalize(e.clipboardData.getData('text')).slice(0, length)
        if (!data) return
        e.preventDefault()
        onChange(data)
        const last = Math.min(data.length, length) - 1
        refs.current[Math.max(0, last)]?.focus()
        if (data.length === length) onComplete?.(data)
    }

    return (
        <div className="flex justify-center gap-2 sm:gap-2.5">
            {Array.from({ length }).map((_, i) => (
                <input
                    key={i}
                    ref={(el) => { refs.current[i] = el }}
                    name={`otp-${i}`}
                    inputMode="numeric"
                    pattern="[0-9]*"
                    maxLength={1}
                    value={digits[i] && digits[i] !== ' ' ? digits[i] : ''}
                    onChange={handleChange(i)}
                    onKeyDown={handleKey(i)}
                    onPaste={handlePaste}
                    aria-label={`الرقم ${i + 1}`}
                    className="otp-box h-12 w-10 rounded-md border border-divider bg-surface-card text-center md-typescale-body-large font-bold text-ink focus:outline-none sm:h-14 sm:w-12 sm:md-typescale-title-medium"
                />
            ))}
        </div>
    )
}