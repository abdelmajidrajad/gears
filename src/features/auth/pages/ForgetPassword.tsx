"use client"

import { useEffect, useRef, useState } from 'react'
import { ArrowRight, CheckCircle2, Eye, EyeOff, Lock, Mail, Send } from 'lucide-react'
import { Button } from '@/src/components/Button'
import { OtpInput } from '@/src/features/auth/components/OtpInput'
import { PasswordStrengthMeter } from '@/src/features/auth/components/PasswordStrength'
import { Input } from '@/src/components/Input'
import { evaluatePassword } from '@/src/features/auth/logic/passwordStrength'
import { MOCK_OTP, verifyMockOtp,emailExists } from '@/src/features/auth/data/mockData'

type ForgetPasswordProps = {
    onBackToSignInAction: (email: string) => void
}

const RESEND_SECONDS = 60

function maskEmail(email: string): string {
    const [local, domain] = email.split('@')
    if (!local || !domain) return email
    if (local.length <= 2) return `${local[0] ?? '*'}***@${domain}`
    return `${local.slice(0, 2)}***${local.slice(-1)}@${domain}`
}

const isValidEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)

export default function ForgetPassword({ onBackToSignInAction }: ForgetPasswordProps) {
    const [step, setStep] = useState<1 | 2>(1)

    const [email, setEmail] = useState('')
    const [emailTouched, setEmailTouched] = useState(false)
    const [emailError, setEmailError] = useState('')

    const [code, setCode] = useState('')
    const [codeStatus, setCodeStatus] = useState<'idle' | 'verifying' | 'error'>('idle')
    const [otpVerified, setOtpVerified] = useState(false)

    const [password, setPassword] = useState('')
    const [confirm, setConfirm] = useState('')
    const [showPassword, setShowPassword] = useState(false)
    const [showConfirm, setShowConfirm] = useState(false)
    const [submitting, setSubmitting] = useState(false)
    const [done, setDone] = useState(false)

    const [cooldown, setCooldown] = useState(RESEND_SECONDS)
    const [resent, setResent] = useState(false)
    const tickRef = useRef<number | null>(null)

    useEffect(() => {
        if (cooldown <= 0) {
            if (tickRef.current) window.clearInterval(tickRef.current)
            return
        }
        tickRef.current = window.setInterval(() => {
            setCooldown((c) => (c > 0 ? c - 1 : 0))
        }, 1000)
        return () => {
            if (tickRef.current) window.clearInterval(tickRef.current)
        }
    }, [cooldown])

    const emailValid = isValidEmail(email)

    const handleEmailSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        setEmailTouched(true)
        if (!emailValid) return

        if (!emailExists(email)) {
            setEmailError('لا يوجد حساب مرتبط بهذا البريد الإلكتروني.')
            return
        }
        setEmailError('')
        setStep(2)
        setCooldown(RESEND_SECONDS)
    }

    const handleCodeComplete = (full: string) => {
        setCode(full)
        setCodeStatus('verifying')
        window.setTimeout(() => {
            if (verifyMockOtp(full)) {
                setCodeStatus('idle')
                setOtpVerified(true)
            } else {
                setCodeStatus('error')
            }
        }, 900)
    }

    const handleResend = () => {
        if (cooldown > 0) return
        setCode('')
        setCodeStatus('idle')
        setOtpVerified(false)
        setResent(true)
        setCooldown(RESEND_SECONDS)
        window.setTimeout(() => setResent(false), 2000)
    }

    const passwordStrong = evaluatePassword(password).accepted
    const passwordsMatch = password.length > 0 && password === confirm

    const handleResetSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        if (!passwordStrong || !passwordsMatch) return
        setSubmitting(true)
        window.setTimeout(() => {
            setSubmitting(false)
            setDone(true)
            window.setTimeout(() => onBackToSignInAction(email), 1200)
        }, 700)
    }

    const masked = maskEmail(email)

    const heading = step === 1 || !otpVerified
        ? { title: 'إعادة تعيين كلمة المرور', sub: 'أدخل بريدك الإلكتروني وسنرسل لك رمز تحقق لإعادة تعيين كلمة المرور.' }
        : { title: 'عيّن كلمة مرور جديدة', sub: 'أدخل الرمز الذي أرسلناه إلى بريدك واختر كلمة مرور جديدة.' }

    return (
        <div className="otp-shell w-full py-4">
            <div className="signup-header">
                <div className="signup-header-text">
                    <h2 className="md-typescale-title-large font-bold leading-tight text-ink sm:md-typescale-headline-small">
                        {heading.title}
                    </h2>
                    <p className="md-typescale-label-medium leading-5 text-muted sm:md-typescale-label-large">
                        {heading.sub}
                    </p>
                </div>
                <button
                    type="button"
                    onClick={() => onBackToSignInAction(email)}
                    className="signup-back cursor-pointer"
                    aria-label="رجوع"
                >
                    <ArrowRight size={14}/>
                    <span>رجوع</span>
                </button>
            </div>

            {step === 1 ? (
                <form onSubmit={handleEmailSubmit} noValidate className="space-y-4">
                    <div className="otp-step">
                        <label htmlFor="fp-email" className="mb-1.5 block md-typescale-label-medium font-bold! text-secondary-gray sm:md-typescale-label-large">
                            البريد الإلكتروني
                        </label>
                        <Input
                            id="fp-email"
                            type="email"
                            value={email}
                            onChange={(v) => { setEmail(v); setEmailError('') }}
                            onBlur={() => setEmailTouched(true)}
                            placeholder="name@example.com"
                            autoComplete="email"
                            icon={<Mail size={15} />}
                            required
                        />
                        {emailTouched && email && !emailValid && (
                            <p className="mt-1 field-error font-bold! md-typescale-label-small text-rose-600">يرجى إدخال بريد إلكتروني صالح.</p>
                        )}
                        {emailError && (
                            <p className="mt-1 field-error font-bold! md-typescale-label-small text-rose-600">{emailError}</p>
                        )}
                    </div>

                    <Button
                        type="submit"
                        disabled={!emailValid}
                        fullWidth
                        icon={Send}
                        iconSize={14}
                        iconPosition="start"
                    >
                        إرسال رمز التحقق
                    </Button>
                </form>
            ) : done ? (
                <div className="otp-step mt-4 flex flex-col items-center gap-2 text-center">
                    <CheckCircle2 size={32} className="text-emerald-500" />
                    <p className="font-bold md-typescale-label-large text-secondary-gray sm:md-typescale-body-medium">تم تحديث كلمة المرور. جارٍ التحويل إلى تسجيل الدخول…</p>
                </div>
            ) : !otpVerified ? (
                <div className="space-y-5" aria-busy={codeStatus === 'verifying'}>
                    <div className="rounded-md border border-divider bg-surface-subtle px-3 py-2 text-center md-typescale-label-medium text-secondary-gray sm:md-typescale-label-large">
                        <span className="inline-flex items-center gap-1.5">
                            <Mail size={13} className="shrink-0 text-muted" />
                            <span>{masked}</span>
                        </span>
                    </div>

                    <div className="otp-step space-y-2">
                        <OtpInput
                            value={code}
                            onChange={(v) => { setCode(v); setCodeStatus('idle') }}
                            onComplete={handleCodeComplete}
                            autoFocus={false}
                        />

                        <div className="flex items-center justify-center gap-2 md-typescale-label-medium sm:md-typescale-label-large">
                            {codeStatus === 'verifying' && (
                                <>
                                    <span className="spinner" aria-hidden="true" />
                                    <span className="font-bold text-secondary-gray">جارٍ التحقق من الرمز…</span>
                                </>
                            )}
                            {codeStatus === 'error' && (
                                <span className="font-bold text-rose-600">رمز غير صالح. يرجى المحاولة مرة أخرى.</span>
                            )}
                            {codeStatus === 'idle' && (
                                <span className="font-bold text-muted">أدخل الرمز المكوّن من 6 أرقام.</span>
                            )}
                        </div>

                        <div className="flex items-center justify-center gap-1.5 md-typescale-label-medium sm:md-typescale-label-large">
                            <span className="text-secondary-gray">لم يصلك رمز؟</span>
                            <button
                                type="button"
                                onClick={handleResend}
                                disabled={cooldown > 0 || codeStatus === 'verifying'}
                                className="font-medium text-ink transition hover:text-ink-hover disabled:cursor-not-allowed disabled:text-muted cursor-pointer"
                            >
                                {cooldown > 0 ? `إعادة الإرسال خلال ${cooldown} ثانية` : 'إعادة إرسال الرمز'}
                            </button>
                        </div>
                        {resent && <p className="text-center font-bold md-typescale-label-small text-emerald-600">تم إرسال رمز جديد.</p>}
                        <p className="text-center md-typescale-label-small text-muted">
                            رمز تجريبي: <span className="font-bold text-secondary-gray">{MOCK_OTP}</span>
                        </p>
                    </div>
                </div>
            ) : (
                <form onSubmit={handleResetSubmit} className="space-y-5">
                    <div className="rounded-md border border-divider bg-surface-subtle px-3 py-2 text-center md-typescale-label-medium text-secondary-gray sm:md-typescale-label-large">
                        <span className="inline-flex items-center gap-1.5">
                            <CheckCircle2 size={13} className="text-emerald-500" />
                            <span className="text-secondary-gray">تم التحقق من الرمز</span>
                            <span className="text-muted">·</span>
                            <span>{masked}</span>
                        </span>
                    </div>

                    <div className="otp-step">
                        <label htmlFor="fp-password" className="mb-1.5 block md-typescale-label-medium font-bold! text-secondary-gray sm:md-typescale-label-large">
                            كلمة المرور الجديدة
                        </label>
                        <Input
                            id="fp-password"
                            type={showPassword ? 'text' : 'password'}
                            value={password}
                            onChange={(v) => setPassword(v)}
                            autoComplete="new-password"
                            icon={<Lock size={15} />}
                            required
                            trailing={
                                <button
                                    type="button"
                                    onClick={() => setShowPassword((s) => !s)}
                                    aria-label={showPassword ? 'إخفاء كلمة المرور' : 'إظهار كلمة المرور'}
                                    className="shrink-0 text-muted hover:text-secondary-gray cursor-pointer"
                                >
                                    {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                                </button>
                            }
                        />
                        <PasswordStrengthMeter password={password} />
                    </div>

                    <div className="otp-step">
                        <label htmlFor="fp-confirm" className="mb-1.5 block md-typescale-label-medium font-bold! text-secondary-gray sm:md-typescale-label-large">
                            تأكيد كلمة المرور
                        </label>
                        <Input
                            id="fp-confirm"
                            type={showConfirm ? 'text' : 'password'}
                            value={confirm}
                            onChange={(v) => setConfirm(v)}
                            autoComplete="new-password"
                            icon={<Lock size={15} />}
                            required
                            trailing={
                                <button
                                    type="button"
                                    onClick={() => setShowConfirm((s) => !s)}
                                    aria-label={showConfirm ? 'إخفاء كلمة المرور' : 'إظهار كلمة المرور'}
                                    className="shrink-0 text-muted hover:text-secondary-gray cursor-pointer"
                                >
                                    {showConfirm ? <EyeOff size={15} /> : <Eye size={15} />}
                                </button>
                            }
                        />
                        {confirm && !passwordsMatch && (
                            <p className="mt-1 field-error font-bold! md-typescale-label-small text-rose-600">كلمتا المرور غير متطابقتين.</p>
                        )}
                    </div>

                    <Button
                        type="submit"
                        disabled={submitting || !passwordStrong || !passwordsMatch}
                        fullWidth
                    >
                        {submitting ? (
                            <>
                                <span className="spinner" style={{ borderTopColor: 'var(--color-brand-indigo)' }} aria-hidden="true" />
                                <span>جارٍ التعيين…</span>
                            </>
                        ) : (
                            'إعادة تعيين كلمة المرور'
                        )}
                    </Button>
                </form>
            )}
        </div>
    )
}