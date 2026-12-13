'use client'

import { useState } from 'react'
import { Button } from '@/src/components/Button'
import { Send, Mail, CheckCircle, AlertCircle, Info } from 'lucide-react'
import { ContactFieldInput, ContactFieldSelect, ContactFieldTextarea } from './ContactFormField'
import { contactSchema, type ContactFormData } from '../schema'
import { CONTACT_FORM_COPY, INQUIRY_TYPES } from '../config/contact-config'

const MESSAGE_MAX = 2000

type FieldErrors = Partial<Record<keyof ContactFormData, string>>

type SubmitState = 'idle' | 'submitting' | 'submitted' | 'error'

function getFieldErrors(data: ContactFormData): FieldErrors {
    const result = contactSchema.safeParse(data)
    if (result.success) return {}
    const errors: FieldErrors = {}
    for (const issue of result.error.issues) {
        const key = issue.path[0] as keyof ContactFormData
        if (key && !(key in errors)) {
            errors[key] = issue.message
        }
    }
    return errors
}

const INITIAL_DATA: ContactFormData = {
    fullName: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    honeypot: '',
}

export function ContactForm() {
    const [formData, setFormData] = useState<ContactFormData>(INITIAL_DATA)
    const [errors, setErrors] = useState<FieldErrors>({})
    const [touched, setTouched] = useState<Record<string, boolean>>({})
    const [submitState, setSubmitState] = useState<SubmitState>('idle')

    const update = (field: keyof ContactFormData) => (value: string) => {
        setFormData((prev) => ({ ...prev, [field]: value }))
        if (touched[field]) {
            const newData = { ...formData, [field]: value }
            const newErrors = getFieldErrors(newData)
            setErrors((prev) => ({ ...prev, [field]: newErrors[field] }))
        }
    }

    const handleBlur = (field: keyof ContactFormData) => () => {
        setTouched((prev) => ({ ...prev, [field]: true }))
        const newErrors = getFieldErrors(formData)
        setErrors((prev) => ({ ...prev, [field]: newErrors[field] }))
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()

        if (formData.honeypot) {
            setSubmitState('submitted')
            return
        }

        const allErrors = getFieldErrors(formData)
        setErrors(allErrors)
        setTouched({
            fullName: true,
            email: true,
            phone: true,
            subject: true,
            message: true,
        })

        if (Object.keys(allErrors).length > 0) return

        setSubmitState('submitting')

        try {
            const subjectLine = `[${CONTACT_FORM_COPY.formTitle}] ${formData.subject} - ${formData.fullName}`
            const body = encodeURIComponent(
                `الاسم: ${formData.fullName}\nالبريد: ${formData.email}${
                    formData.phone ? `\nالهاتف: ${formData.phone}` : ''
                }\n\n${formData.message}`,
            )
            window.location.href = `mailto:info@gheras-3elm.com?subject=${encodeURIComponent(subjectLine)}&body=${body}`
            setSubmitState('submitted')
        } catch {
            setSubmitState('error')
        }
    }

    const handleSendAnother = () => {
        setFormData(INITIAL_DATA)
        setTouched({})
        setErrors({})
        setSubmitState('idle')
    }

    const handleRetry = () => {
        setSubmitState('idle')
    }

    if (submitState === 'submitted') {
        return (
            <div
                role="status"
                aria-live="polite"
                className="flex flex-col items-center gap-4 rounded-2xl border border-brand-primary/30 bg-brand-primary/10 p-8 text-center"
            >
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-primary/20">
                    <CheckCircle size={32} aria-hidden="true" className="text-brand-primary" />
                </div>
                <div className="flex items-start gap-2">
                    <Info size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-brand-primary" />
                    <div>
                        <p className="text-lg font-bold text-ink">
                            {CONTACT_FORM_COPY.successTitle}
                        </p>
                        <p className="mt-1 text-secondary-gray">
                            {CONTACT_FORM_COPY.successBody}
                        </p>
                    </div>
                </div>
                <Button
                    type="button"
                    tone="primary"
                    size="md"
                    onClick={handleSendAnother}
                    className="mt-2 font-bold"
                >
                    {CONTACT_FORM_COPY.sendAnother}
                </Button>
            </div>
        )
    }

    return (
        <form
            onSubmit={handleSubmit}
            noValidate
            className="flex flex-col gap-5"
            aria-label="نموذج التواصل"
        >
            {submitState === 'error' && (
                <div
                    role="alert"
                    className="flex items-center justify-between gap-3 rounded-xl border border-rose-500/30 bg-rose-50 px-4 py-3"
                >
                    <div className="flex items-center gap-3">
                        <AlertCircle size={20} aria-hidden="true" className="shrink-0 text-rose-500" />
                        <p className="text-sm text-rose-700">{CONTACT_FORM_COPY.errorBody}</p>
                    </div>
                    <button
                        type="button"
                        onClick={handleRetry}
                        className="shrink-0 text-sm font-bold text-rose-600 hover:text-rose-800"
                    >
                        {CONTACT_FORM_COPY.retry}
                    </button>
                </div>
            )}

            <div className="grid gap-5 sm:grid-cols-2">
                <ContactFieldInput
                    id="fullName"
                    label={CONTACT_FORM_COPY.fullName.label}
                    placeholder={CONTACT_FORM_COPY.fullName.placeholder}
                    value={formData.fullName}
                    onChange={update('fullName')}
                    onBlur={handleBlur('fullName')}
                    hasError={!!errors.fullName}
                    error={touched.fullName ? errors.fullName : undefined}
                    required
                    autoComplete="name"
                    icon={<Mail size={16} />}
                />
                <ContactFieldInput
                    id="email"
                    label={CONTACT_FORM_COPY.email.label}
                    type="email"
                    placeholder={CONTACT_FORM_COPY.email.placeholder}
                    value={formData.email}
                    onChange={update('email')}
                    onBlur={handleBlur('email')}
                    hasError={!!errors.email}
                    error={touched.email ? errors.email : undefined}
                    required
                    autoComplete="email"
                    icon={<Mail size={16} />}
                />
            </div>

            <ContactFieldSelect
                id="subject"
                label={CONTACT_FORM_COPY.subject.label}
                placeholder={CONTACT_FORM_COPY.subject.placeholder}
                value={formData.subject}
                onChange={update('subject')}
                options={[...INQUIRY_TYPES]}
                hasError={!!errors.subject}
                error={touched.subject ? errors.subject : undefined}
                required
            />

            <ContactFieldTextarea
                id="message"
                label={CONTACT_FORM_COPY.message.label}
                placeholder={CONTACT_FORM_COPY.message.placeholder}
                value={formData.message}
                onChange={update('message')}
                onBlur={handleBlur('message')}
                hasError={!!errors.message}
                error={touched.message ? errors.message : undefined}
                required
                rows={6}
                maxLength={MESSAGE_MAX}
                showCount
            />

            <input
                type="text"
                name="website"
                id="honeypot"
                tabIndex={-1}
                autoComplete="off"
                value={formData.honeypot}
                onChange={(e) => update('honeypot')(e.target.value)}
                className="absolute -m-px h-px w-px overflow-hidden border-0 p-0 opacity-0"
                aria-hidden="true"
            />

            <Button
                type="submit"
                tone="primary"
                size="lg"
                fullWidth
                disabled={submitState === 'submitting'}
                icon={Send}
                iconSize={18}
                className="font-bold"
            >
                {submitState === 'submitting'
                    ? CONTACT_FORM_COPY.submitting
                    : CONTACT_FORM_COPY.submit}
            </Button>
        </form>
    )
}
