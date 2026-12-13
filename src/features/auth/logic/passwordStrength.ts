export type PasswordStrength = 'empty' | 'veryWeak' | 'weak' | 'medium' | 'strong' | 'veryStrong'

export type PasswordCheck = {
    length: boolean
    lower: boolean
    upper: boolean
    digit: boolean
    special: boolean
}

export type PasswordEvaluation = {
    score: number
    checks: PasswordCheck
    strength: PasswordStrength
    accepted: boolean
}

export function evaluatePassword(pw: string): PasswordEvaluation {
    const checks: PasswordCheck = {
        length: pw.length >= 8,
        lower: /[a-z]/.test(pw),
        upper: /[A-Z]/.test(pw),
        digit: /\d/.test(pw),
        special: /[^A-Za-z0-9]/.test(pw),
    }
    const score = Object.values(checks).filter(Boolean).length

    let strength: PasswordStrength
    if (pw.length === 0) strength = 'empty'
    else if (score <= 1) strength = 'veryWeak'
    else if (score === 2) strength = 'weak'
    else if (score === 3) strength = 'medium'
    else if (score === 4) strength = 'strong'
    else strength = 'veryStrong'

    return { score, checks, strength, accepted: strength === 'strong' || strength === 'veryStrong' }
}