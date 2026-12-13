"use client"

import { useEffect, useRef, useState } from 'react'
import {ArrowRight, CheckCircle2, Mail} from 'lucide-react'
import { OtpInput } from '@/src/features/auth/components/OtpInput'
import { MOCK_OTP, verifyMockOtp } from '@/src/features/auth/data/mockData'

type OtpVerificationProps = {
    email: string
    onVerified: () => void
    onBack: () => void
}

const RESEND_SECONDS = 60

function maskEmail(email: string): string {
    const [local, domain] = email.split('@')
    if (!local || !domain) return email
    if (local.length <= 2) return `${local[0] ?? '*'}***@${domain}`
    const start = local.slice(0, 2)
    const end = local.slice(-1)
    return `${start}***${end}@${domain}`
}

export default function OtpVerification({ email, onVerified, onBack }: OtpVerificationProps) {
    const [code, setCode] = useState('')
    const [cooldown, setCooldown] = useState(RESEND_SECONDS)
    const [status, setStatus] = useState<'idle' | 'verifying' | 'success' | 'error'>('idle')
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

    const handleComplete = (full: string) => {
        setCode(full)
        setStatus('verifying')
        window.setTimeout(() => {
            if (verifyMockOtp(full)) {
                setStatus('success')
                window.setTimeout(() => onVerified(), 700)
            } else {
                setStatus('error')
            }
        }, 700)
    }

    const handleResend = () => {
        if (cooldown > 0) return
        setCode('')
        setResent(true)
        setStatus('idle')
        setCooldown(RESEND_SECONDS)
        window.setTimeout(() => setResent(false), 2000)
    }

    const masked = maskEmail(email)

    return (
        <div className="otp-shell w-full py-4">
            <div className="signup-header">
                <div className="signup-header-text">
                    <h2 className="md-typescale-title-large font-bold leading-tight text-ink sm:md-typescale-headline-small">
                        تحقق من بريدك الإلكتروني
                    </h2>
                    <p className="md-typescale-label-medium text-muted sm:md-typescale-label-large">
                        إذا لم يكن هذا البريد الإلكتروني مسجلاً لدينا، فقد أرسلنا رمز تأكيد مكون من 6 أرقام إلى بريدك الإلكتروني.
                        يرجى إدخال الرمز لإكمال إعداد حسابك.
                    </p>
                </div>
                <button
                    type="button"
                    onClick={onBack}
                    className="signup-back cursor-pointer"
                    aria-label="رجوع"
                >
                    <ArrowRight size={14} />
                    <span>رجوع</span>
                </button>
            </div>

            <div className="rounded-md border border-divider bg-surface-subtle px-3 py-2 text-center md-typescale-label-medium text-secondary-gray sm:md-typescale-label-large">
                <span className="inline-flex items-center gap-1.5">
                    <Mail size={13} className="shrink-0 text-muted" />
                    <span>{masked}</span>
                </span>
            </div>

            {status === 'success' ? (
                <div className="otp-step mt-6 flex flex-col items-center gap-2 text-center">
                    <CheckCircle2 size={32} className="text-emerald-500" />
                    <p className="font-bold md-typescale-label-large text-secondary-gray sm:md-typescale-body-medium">تم التحقق من البريد الإلكتروني. جارٍ التحويل إلى تسجيل الدخول…</p>
                </div>
            ) : (
                <div className="otp-step mt-6 space-y-5">
                    <OtpInput
                        value={code}
                        onChange={(v) => { setCode(v); setStatus('idle') }}
                        onComplete={handleComplete}
                    />

                    {status === 'verifying' && (
                        <p className="text-center font-bold md-typescale-label-medium text-muted">جارٍ التحقق من الرمز…</p>
                    )}
                    {status === 'error' && (
                        <p className="text-center font-bold md-typescale-label-medium text-rose-600">رمز غير صالح. يرجى المحاولة مرة أخرى.</p>
                    )}

                    <div className="flex items-center justify-center gap-1.5 md-typescale-label-medium sm:md-typescale-label-large">
                        <span className="text-secondary-gray">لم يصلك رمز؟</span>
                        <button
                            type="button"
                            onClick={handleResend}
                            disabled={cooldown > 0}
                            className="font-bold text-ink transition hover:text-ink-hover disabled:cursor-not-allowed disabled:text-muted cursor-pointer"
                        >
                            {cooldown > 0 ? `إعادة الإرسال خلال ${cooldown} ثانية` : 'إعادة إرسال الرمز'}
                        </button>
                    </div>

                    {resent && <p className="text-center font-bold md-typescale-label-small text-emerald-600">تم إرسال رمز جديد.</p>}

                    <p className="text-center md-typescale-label-small text-muted">
                        رمز تجريبي: <span className="font-medium text-secondary-gray">{MOCK_OTP}</span>
                    </p>
                </div>
            )}
        </div>
    )
}