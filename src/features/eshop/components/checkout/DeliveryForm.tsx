'use client'

import { useId, useState } from 'react'
import { Asterisk } from 'lucide-react'
import { Button } from '@/src/components/Button'
import { Input } from '@/src/components/Input'
import { useAuthState } from '@/src/features/landing/hooks/useAuthState'
import { getAllUsers } from '@/src/features/auth/data/mockData'

type Payload = {
    clientName: string
    phone: string
    telegramUsername?: string
    city: string
    address: string
    notes?: string
}

type Props = {
    defaultName?: string
    defaultPhone?: string
    onSubmit: (payload: Payload) => void
    submitting?: boolean
}

type Errors = Partial<Record<keyof Payload, string>>

const PHONE_RE = /^[\d+\s()-]{7,}$/
const TELEGRAM_RE = /^[A-Za-z0-9_]{5,32}$/

function readSessionUser(): { firstname: string; lastname: string; phone: string } | null {
    if (typeof window === 'undefined') return null
    try {
        const sessionId = window.localStorage.getItem('mock.session.v1')
        if (!sessionId) return null
        const users = getAllUsers()
        const matchById = users.find((u) => u.id === sessionId)
        const user = matchById ?? users.find((u) => u.email === sessionId)
        if (!user) return null
        return {
            firstname: user.firstname,
            lastname: user.lastname,
            phone: user.phone,
        }
    } catch {
        return null
    }
}

export function DeliveryForm({
    defaultName = '',
    defaultPhone = '',
    onSubmit,
    submitting,
}: Props) {
    const auth = useAuthState()

    const sessionUser = readSessionUser()
    const initialName =
        defaultName ||
        (auth === 'authenticated' && sessionUser
            ? `${sessionUser.firstname} ${sessionUser.lastname}`.trim()
            : '')
    const initialPhone =
        defaultPhone || (auth === 'authenticated' && sessionUser ? sessionUser.phone : '')

    const [clientName, setClientName] = useState(initialName)
    const [phone, setPhone] = useState(initialPhone)
    const [telegram, setTelegram] = useState('')
    const [city, setCity] = useState('')
    const [address, setAddress] = useState('')
    const [notes, setNotes] = useState('')
    const [errors, setErrors] = useState<Errors>({})

    const nameId = useId()
    const phoneId = useId()
    const telegramId = useId()
    const cityId = useId()
    const addressId = useId()
    const notesId = useId()

    const validate = (): Errors => {
        const next: Errors = {}
        if (!clientName.trim()) next.clientName = 'الاسم مطلوب.'
        if (!phone.trim()) next.phone = 'رقم الهاتف مطلوب.'
        else if (!PHONE_RE.test(phone.trim())) next.phone = 'صيغة الهاتف غير صحيحة.'
        const tg = telegram.trim().replace(/^@/, '')
        if (tg && !TELEGRAM_RE.test(tg))
            next.telegramUsername =
                'معرف تيليجرام غير صحيح (5–32 حرفًا إنجليزيًا/أرقام/شرطة سفلية).'
        if (!city.trim() || city.trim().length < 2)
            next.city = 'المدينة مطلوبة.'
        if (!address.trim() || address.trim().length < 5)
            next.address = 'العنوان يجب أن يكون 5 أحرف على الأقل.'
        return next
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        const next = validate()
        setErrors(next)
        if (Object.keys(next).length > 0) return
        const tg = telegram.trim().replace(/^@/, '')
        onSubmit({
            clientName: clientName.trim(),
            phone: phone.trim(),
            telegramUsername: tg || undefined,
            city: city.trim(),
            address: address.trim(),
            notes: notes.trim() || undefined,
        })
    }

    return (
        <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-5"
            data-visual="checkout-form"
            noValidate
        >
            <Field
                id={nameId}
                label="الاسم الكامل"
                required
                value={clientName}
                onChange={setClientName}
                error={errors.clientName}
                placeholder="أدخل اسمك الكامل"
                autoComplete="name"
            />
            <Field
                id={phoneId}
                label="رقم الهاتف"
                required
                value={phone}
                onChange={setPhone}
                error={errors.phone}
                placeholder="مثال: 0790000000"
                autoComplete="tel"
                inputMode="tel"
                type="tel"
            />
            <Field
                id={telegramId}
                label="معرف تيليجرام"
                value={telegram}
                onChange={setTelegram}
                error={errors.telegramUsername}
                placeholder="مثال: gheras_academy"
                hint="اختياري — للتواصل السريع عبر تيليجرام (بدون @)"
            />
            <Field
                id={cityId}
                label="المدينة"
                required
                value={city}
                onChange={setCity}
                error={errors.city}
                placeholder="مثال: عمّان"
                autoComplete="address-level2"
            />
            <Field
                id={addressId}
                label="العنوان"
                required
                value={address}
                onChange={setAddress}
                error={errors.address}
                placeholder="الحي، الشارع، أقرب نقطة دالة"
                autoComplete="street-address"
            />

            <div>
                <label
                    htmlFor={notesId}
                    className="mb-1.5 flex items-center gap-1 md-typescale-label-medium font-bold text-secondary-gray"
                >
                    <span>ملاحظات</span>
                    <span className="md-typescale-label-small text-muted">(اختياري)</span>
                </label>
                <textarea
                    id={notesId}
                    rows={4}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="أي تعليمات إضافية للتوصيل"
                    className="field-focus min-h-24 rounded-md border border-divider bg-surface-card px-3 py-2.5 md-typescale-body-medium text-ink placeholder:text-muted focus:outline-none sm:py-3"
                />
            </div>

            <Button type="submit" tone="primary" fullWidth disabled={submitting}>
                {submitting ? 'جارٍ التأكيد…' : 'تأكيد الطلب'}
            </Button>
        </form>
    )
}

type FieldProps = {
    id: string
    label: string
    required?: boolean
    value: string
    onChange: (v: string) => void
    error?: string
    hint?: string
    placeholder?: string
    autoComplete?: string
    inputMode?: 'text' | 'tel'
    type?: 'text' | 'tel'
}

function Field({
    id,
    label,
    required,
    value,
    onChange,
    error,
    hint,
    placeholder,
    autoComplete,
    inputMode,
    type = 'text',
}: FieldProps) {
    const errId = `${id}-err`
    return (
        <div>
            <label
                htmlFor={id}
                className="mb-1.5 flex items-center gap-1 md-typescale-label-medium font-bold text-secondary-gray"
            >
                <span>{label}</span>
                {required && (
                    <Asterisk size={11} className="text-rose-500" aria-label="مطلوب" />
                )}
            </label>
            <Input
                id={id}
                type={type}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                autoComplete={autoComplete}
                inputMode={inputMode}
                hasError={!!error}
                aria-describedby={error ? errId : undefined}
                aria-invalid={error ? true : undefined}
                required={required}
            />
            {hint && !error && (
                <p className="mt-1 md-typescale-label-small text-muted">{hint}</p>
            )}
            {error && (
                <p
                    id={errId}
                    role="alert"
                    className="field-error mt-1 md-typescale-label-small text-rose-500"
                >
                    {error}
                </p>
            )}
        </div>
    )
}