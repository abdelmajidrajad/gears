'use client'

import { useEffect, useRef, useState } from 'react'
import { Loader2, X } from 'lucide-react'
import { PROFILE_EDIT } from '../labels'
import type { ProfileStudent } from '../types'
import { Input } from '@/src/components/Input'

type Props = {
    open: boolean
    student: ProfileStudent
    onClose: () => void
    onSave: (next: ProfileStudent) => void
}

const SAVE_LATENCY_MS = 600

export function ProfileEditModal({ open, student, onClose, onSave }: Props) {
    const [isSaving, setIsSaving] = useState(false)
    const previousFocusRef = useRef<HTMLElement | null>(null)

    useEffect(() => {
        if (open) {
            previousFocusRef.current = document.activeElement as HTMLElement | null
            const id = window.setTimeout(() => {
                const el = document.getElementById('profile-edit-nameAr')
                el?.focus()
            }, 50)
            return () => window.clearTimeout(id)
        }
        if (previousFocusRef.current) {
            previousFocusRef.current.focus()
            previousFocusRef.current = null
        }
        return undefined
    }, [open])

    useEffect(() => {
        if (!open) return
        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape' && !isSaving) onClose()
        }
        document.addEventListener('keydown', onKey)
        const previousOverflow = document.body.style.overflow
        document.body.style.overflow = 'hidden'
        return () => {
            document.removeEventListener('keydown', onKey)
            document.body.style.overflow = previousOverflow
        }
    }, [open, isSaving, onClose])

    if (!open) return null

    return (
        <ProfileEditModalContent
            key={student.id}
            student={student}
            isSaving={isSaving}
            onClose={onClose}
            onSave={onSave}
            onSavingChange={setIsSaving}
        />
    )
}

type ContentProps = {
    student: ProfileStudent
    isSaving: boolean
    onClose: () => void
    onSave: (next: ProfileStudent) => void
    onSavingChange: (v: boolean) => void
}

function ProfileEditModalContent({
    student,
    isSaving,
    onClose,
    onSave,
    onSavingChange,
}: ContentProps) {
    const [form, setForm] = useState<ProfileStudent>(student)

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        if (isSaving) return
        onSavingChange(true)
        window.setTimeout(() => {
            onSave(form)
            onSavingChange(false)
            onClose()
        }, SAVE_LATENCY_MS)
    }

    const update = <K extends keyof ProfileStudent>(key: K, value: ProfileStudent[K]) => {
        setForm((prev: ProfileStudent) => ({ ...prev, [key]: value }))
    }

    return (
        <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="profile-edit-title"
            className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/50 p-0 backdrop-blur-sm sm:items-center sm:p-4"
            onClick={(e) => {
                if (e.target === e.currentTarget && !isSaving) onClose()
            }}
        >
            <div className="flex max-h-[90vh] w-full max-w-lg flex-col overflow-hidden rounded-t-3xl bg-surface-card shadow-2xl sm:rounded-3xl">
                <div className="flex shrink-0 items-start justify-between gap-3 border-b border-divider px-5 py-4 sm:px-6">
                    <div>
                        <h2
                            id="profile-edit-title"
                            className="md-typescale-body-large font-bold text-ink"
                        >
                            {PROFILE_EDIT.title}
                        </h2>
                        <p className="mt-0.5 md-typescale-label-medium text-muted">
                            {PROFILE_EDIT.description}
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        disabled={isSaving}
                        aria-label={PROFILE_EDIT.cancelCta}
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-muted transition-colors hover:bg-surface-card-alt hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring-brand)] disabled:cursor-wait disabled:opacity-50"
                    >
                        <X size={16} aria-hidden />
                    </button>
                </div>
                <form onSubmit={handleSubmit} className="flex min-h-0 flex-col">
                    <div className="flex-1 space-y-4 overflow-y-auto px-5 py-5 sm:px-6">
                        <Field
                            id="profile-edit-nameAr"
                            label={PROFILE_EDIT.nameArLabel}
                            required
                            value={form.nameAr ?? ''}
                            onChange={(v) => update('nameAr', v)}
                        />
                        <Field
                            id="profile-edit-email"
                            label={PROFILE_EDIT.emailLabel}
                            required
                            type="email"
                            autoComplete="email"
                            value={form.email}
                            onChange={(v) => update('email', v)}
                            hint={PROFILE_EDIT.emailHint}
                        />
                        <Field
                            id="profile-edit-phone"
                            label={PROFILE_EDIT.phoneLabel}
                            type="tel"
                            inputMode="tel"
                            autoComplete="tel"
                            value={form.phone}
                            onChange={(v) => update('phone', v)}
                        />
                        <Field
                            id="profile-edit-telegram"
                            label={PROFILE_EDIT.telegramLabel}
                            value={form.telegramName}
                            onChange={(v) => update('telegramName', v)}
                        />
                        <Field
                            id="profile-edit-dob"
                            label={PROFILE_EDIT.dateOfBirthLabel}
                            type="date"
                            autoComplete="bday"
                            value={form.dateOfBirth ?? ''}
                            onChange={(v) => update('dateOfBirth', v)}
                        />
                    </div>
                    <div className="flex shrink-0 flex-col-reverse gap-2 border-t border-divider bg-surface-subtle px-5 py-4 sm:flex-row sm:justify-end sm:px-6">
                        <button
                            type="button"
                            onClick={onClose}
                            disabled={isSaving}
                            className="inline-flex items-center justify-center rounded-full border border-divider bg-surface-card px-5 py-2.5 md-typescale-body-medium font-bold text-ink transition-colors hover:bg-surface-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring-brand)] disabled:cursor-wait disabled:opacity-50"
                        >
                            {PROFILE_EDIT.cancelCta}
                        </button>
                        <button
                            type="submit"
                            disabled={isSaving}
                            className="inline-flex items-center justify-center gap-1.5 rounded-full bg-teal px-5 py-2.5 md-typescale-body-medium font-bold text-brand-indigo transition-colors hover:bg-accent-green-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring-brand)] disabled:cursor-wait disabled:opacity-75"
                        >
                            {isSaving ? (
                                <>
                                    <Loader2 size={14} aria-hidden className="animate-spin" />
                                    {PROFILE_EDIT.savingCta}
                                </>
                            ) : (
                                PROFILE_EDIT.saveCta
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}

type FieldProps = {
    id: string
    label: string
    value: string
    onChange: (v: string) => void
    type?: 'text' | 'email' | 'tel' | 'date'
    required?: boolean
    autoComplete?: string
    inputMode?: 'text' | 'email' | 'tel' | 'numeric' | 'url'
    hint?: string
}

function Field({
    id,
    label,
    value,
    onChange,
    type = 'text',
    required = false,
    autoComplete,
    inputMode,
    hint,
}: FieldProps) {
    const req = PROFILE_EDIT.requiredIndicator
    return (
        <div>
            <label htmlFor={id} className="md-typescale-label-medium font-bold! text-secondary-gray">
                {label}
                {required && (
                    <span aria-hidden className="ms-1 text-rose-500">
                        {req}
                    </span>
                )}
            </label>
            <Input
                id={id}
                type={type}
                value={value}
                onChange={(v) => onChange(v)}
                required={required}
                autoComplete={autoComplete}
                inputMode={inputMode}
                spellCheck={type === 'email' ? false : undefined}
                className="mt-1.5 rounded-xl"
            />
            {hint && <p className="field-hint mt-1 md-typescale-label-medium text-muted">{hint}</p>}
        </div>
    )
}
