import { evaluatePassword, type PasswordStrength } from '../logic/passwordStrength'

export type { PasswordStrength }

const SEGMENT_COUNT = 4

const STRENGTH_COLORS: Record<PasswordStrength, string> = {
    empty: 'bg-ink/10',
    veryWeak: 'bg-rose-500',
    weak: 'bg-orange-500',
    medium: 'bg-amber-400',
    strong: 'bg-lime-500',
    veryStrong: 'bg-emerald-500',
}

const STRENGTH_LABEL: Record<PasswordStrength, string> = {
    empty: '—',
    veryWeak: 'ضعيفة جدًا',
    weak: 'ضعيفة',
    medium: 'متوسطة',
    strong: 'قوية',
    veryStrong: 'قوية جدًا',
}

const STRENGTH_TEXT_COLOR: Record<PasswordStrength, string> = {
    empty: 'text-muted',
    veryWeak: 'text-rose-600 dark:text-rose-400',
    weak: 'text-orange-600 dark:text-orange-400',
    medium: 'text-amber-600 dark:text-amber-400',
    strong: 'text-lime-700 dark:text-lime-400',
    veryStrong: 'text-emerald-700 dark:text-emerald-400',
}

function filledSegments(strength: PasswordStrength): number {
    switch (strength) {
        case 'empty': return 0
        case 'veryWeak': return 1
        case 'weak': return 1
        case 'medium': return 2
        case 'strong': return 3
        case 'veryStrong': return 4
    }
}

type PasswordStrengthMeterProps = {
    password: string
    className?: string
}

export function PasswordStrengthMeter({ password, className = '' }: PasswordStrengthMeterProps) {
    const { strength, checks, accepted } = evaluatePassword(password)
    const filled = filledSegments(strength)

    return (
        <div className={`mt-2 ${className}`} aria-live="polite">
            <div className="flex items-center gap-2">
                <div
                    className="flex flex-1 gap-1"
                    role="meter"
                    aria-valuemin={0}
                    aria-valuemax={SEGMENT_COUNT}
                    aria-valuenow={filled}
                    aria-label="قوة كلمة المرور"
                >
                    {Array.from({ length: SEGMENT_COUNT }).map((_, i) => (
                        <span
                            key={i}
                            className={`h-1.5 flex-1 rounded-full transition-colors duration-300 ${i < filled ? STRENGTH_COLORS[strength] : 'bg-ink/10'}`}
                        />
                    ))}
                </div>
                <span className={`md-typescale-label-small font-bold sm:md-typescale-label-medium ${STRENGTH_TEXT_COLOR[strength]}`}>
                    {STRENGTH_LABEL[strength]}
                </span>
            </div>

            {password.length > 0 && (
                <ul className="mt-2 grid grid-cols-1 gap-x-3 gap-y-1 md-typescale-label-small text-secondary-gray sm:grid-cols-2">
                    <CheckRow ok={checks.length} label="8 أحرف على الأقل" />
                    <CheckRow ok={checks.lower} label="حرف صغير" />
                    <CheckRow ok={checks.upper} label="حرف كبير" />
                    <CheckRow ok={checks.digit} label="رقم" />
                    <CheckRow ok={checks.special} label="رمز خاص" />
                </ul>
            )}

            {password.length > 0 && !accepted && (
                <p className="field-hint mt-1.5 md-typescale-label-small text-muted">
                    اجعلها أقوى بإضافة القواعد المفقودة.
                </p>
            )}
        </div>
    )
}

function CheckRow({ ok, label }: { ok: boolean; label: string }) {
    return (
        <li className={`flex items-center gap-1.5 ${ok ? 'text-emerald-700 dark:text-emerald-400' : 'text-muted'}`}>
            <span
                aria-hidden="true"
                className={`inline-flex h-3 w-3 items-center justify-center rounded-full ${ok ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/60 dark:text-emerald-300' : 'bg-surface-card-alt text-muted'}`}
            >
                {ok ? (
                    <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12" />
                    </svg>
                ) : (
                    <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
                        <line x1="18" y1="6" x2="6" y2="18" />
                        <line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                )}
            </span>
            <span className="font-bold">{label}</span>
        </li>
    )
}