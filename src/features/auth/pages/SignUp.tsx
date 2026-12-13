"use client"

import React, {useMemo, useState, type FormEvent, useCallback} from 'react'
import {
    ArrowLeft, ArrowRight, AtSign, CheckCircle2, Eye, EyeOff, Lock, Mail, User as UserIcon,AlertCircle,
} from 'lucide-react'
import { FieldInput } from '../components/Field'
import { Button } from '@/src/components/Button'
import { PasswordStrengthMeter } from '../components/PasswordStrength'
import { PhoneInput } from '../components/PhoneInput'
import type { User } from '@/src/types/user'
import { usePhoneInput } from '../hooks/usePhoneInput';
import {registerSchema} from  './../schema/index'
import {registerUser} from "../data/mockData";

type SignUpProps = {
    onBackToSignInAction: () => void
    showBackButton?: boolean
    onCompleteAction?: (user: User) => void
}

interface RegisterFormErrors {
    firstName?: string;
    lastName?: string;
    email?: string;
    phone?: string;
    telegramName?: string;
    password?: string;
    confirmPassword?: string;
    server?: string;
}

function emptyUser(): User {
    return {
        id: '',
        firstname: '',
        lastname: '',
        username: '',
        email: '',
        phone: '',
        password: '',
        telegramName: '',
        registrationDate: '',
    }
}

export default function SignUp({ onBackToSignInAction, showBackButton = true, onCompleteAction }: SignUpProps) {
    const [form, setForm] = useState<User>(emptyUser)
    const [confirm, setConfirm] = useState('')
    const [showPassword, setShowPassword] = useState(false)
    const [showConfirm, setShowConfirm] = useState(false)
    const [submitting, setSubmitting] = useState(false)
    const [formStatus, setFormStatus] = useState<"idle" | "success" | "error" >("idle");
    const [errors, setErrors] = useState<RegisterFormErrors>({})
    const [touched, setTouched] = useState<Record<string, boolean>>({})
    const phoneInput = usePhoneInput('+962');


    const update = <K extends keyof User>(key: K, value: User[K]) => {
        setForm((prev) => ({...prev, [key]: value}))
    }

    const validateForm = useCallback((field?: keyof RegisterFormErrors): RegisterFormErrors => {
        const result = registerSchema.safeParse({
            firstName: form.firstname,
            lastName: form.lastname,
            email: form.email,
            phone: phoneInput.phone,
            telegramName: form.telegramName || '',
            password: form.password,
            confirmPassword: confirm,
        });
        const errors: RegisterFormErrors = {};

        if (result.success) return {};
        for (const issue of result.error.issues) {
            const path = issue.path[0] as keyof RegisterFormErrors;

            if (field && path !== field) continue;

            if (!errors[path]) {
                errors[path] = issue.message;
               }
        }
        return errors;
    },[confirm, form, phoneInput.phone]);

    const handleBlur = (field: keyof RegisterFormErrors) => {
        setTouched((prev) => ({ ...prev, [field]: true }));
        const fieldError = validateForm(field);
        setErrors((prev) => ({ ...prev, ... fieldError }));
    };

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        const validationErrors = validateForm();
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            setTouched({
                firstName: true,
                lastName: true,
                email: true,
                phone: true,
                telegramName: true,
                password: true,
                confirmPassword: true,
            });
            phoneInput.setPhoneTouched(true);
            return;
        }
        const telegram = form.telegramName?.trim()
        const finalUser: User = {
            ...form,
            firstname: form.firstname.trim(),
            lastname: form.lastname.trim(),
            email: form.email.trim().toLowerCase(),
            phone: form.phone.trim(),
            telegramName: telegram ? telegram : '',
            password: form.password,
        }

        setSubmitting(true);
        setFormStatus("idle");
        setErrors({})
        try {
            const result = registerUser(finalUser);
            if(!result.ok && process.env.NODE_ENV === 'development')
                console.warn('[signup] duplicate email:', result.reason);
            // simulate for api
            await new Promise<void>((resolve) => {
                setTimeout(() => {
                    resolve();
                }, 700);
            });
            setFormStatus("success");
            setErrors({});

            if (result.ok && process.env.NODE_ENV === 'development')
                console.log('[signup] new user', result.user)
            if (onCompleteAction && result.ok) {
                window.setTimeout(() => {
                    onCompleteAction(result.user);
                    setFormStatus("idle");
                }, 5000)
            }
        } catch (error: unknown) {
            const message = error instanceof Error
                ? error.message
                : typeof error ==="string"
                    ? error
                    : 'حدث خطأ غير متوقع أثناء إنشاء الحساب';
            setFormStatus("error");
            setErrors({server: message});
            if (process.env.NODE_ENV === 'development') {
                console.error('[signup] error:', message);
            }
        }finally {
            setSubmitting(false);
        }
    }

    const fieldErrors = useMemo(() => {
        const allErrors = validateForm();
        const visibleErrors: RegisterFormErrors = {};

        for (const [key, value] of Object.entries(allErrors)) {
            const field = key as keyof RegisterFormErrors;
            if (touched[field]) {
                visibleErrors[field] = value;
            }
        }

        return visibleErrors;
    }, [validateForm, touched]);

    return (
        <div className="otp-shell w-full py-4">
            <div className="signup-header">
                <div className="signup-header-text flex-1">
                    <h2 className="md-typescale-label-large font-bold leading-tight text-ink">
                        أنشئ حسابك
                    </h2>
                    <p className="md-typescale-label-medium text-muted">
                        املأ التفاصيل أدناه للانضمام إلى مجتمع غراس.
                    </p>
                </div>
            </div>
            {formStatus ==="success" ? (
                <SuccessPanel
                    onBackToSignIn={onBackToSignInAction}
                    showBackButton={showBackButton as boolean}
                />
            ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                    <Section title="البيانات الشخصية">
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <FieldInput
                                id="su-firstName" label="الاسم الأول" required
                                value={form.firstname} onChange={(v) => update('firstname', v)}
                                onBlur={() => handleBlur('firstName')}
                                icon={<UserIcon size={15} />} placeholder="اكتب اسمك"
                                autoComplete="given-name"
                            />
                            {touched.firstName && fieldErrors.firstName && (
                                <p className="mt-1 field-error font-bold! md-typescale-label-small text-rose-600">{fieldErrors.firstName}</p>
                            )}
                            <FieldInput
                                id="su-lastName" label="اسم العائلة" required
                                value={form.lastname} onChange={(v) => update('lastname', v)}
                                onBlur={() => handleBlur('lastName')}
                                icon={<UserIcon size={15} />} placeholder="اكتب اسم عائلتك"
                                autoComplete="family-name"
                            />
                            {touched.lastName && fieldErrors.lastName && (
                                <p className="mt-1 field-error font-bold! md-typescale-label-small text-rose-600">{fieldErrors.lastName}</p>
                            )}
                        </div>
                    </Section>

                    <Section title="بيانات التواصل">
                        <div>
                            <FieldInput
                                id="su-email" label="البريد الإلكتروني" required
                                type="email"
                                value={form.email} onChange={(v) => update('email', v)}
                                onBlur={() => handleBlur('email')}
                                icon={<Mail size={15} />} placeholder="name@example.com"
                                autoComplete="email" inputMode="email"
                            />
                            {touched.email && fieldErrors.email && (
                                <p className="mt-1 field-error font-bold! md-typescale-label-small text-rose-600">{fieldErrors.email}</p>
                            )}
                        </div>
                        <PhoneInput
                            id="su-phone"
                            label="رقم الهاتف"
                            required
                            country={phoneInput.country}
                            onCountryChange={phoneInput.handleCountryChange}
                            value={phoneInput.phone}
                            onChange={(v) => {
                                phoneInput.setPhone(v);
                                update('phone', v);
                                phoneInput.setPhoneTouched(true);
                                handleBlur('phone');
                            }}
                            errorText={phoneInput.phoneErrorText || (touched.phone ? fieldErrors.phone : undefined)}
                            placeholder={`${phoneInput.expectedPhoneLength} أرقام`}
                        />
                    </Section>


                    <FieldInput
                        id="su-telegram" label="معرّف تيليجرام"
                        value={form.telegramName ?? ''}
                        onBlur={() => handleBlur('telegramName')}
                        onChange={(v) => update('telegramName', v.trim() ? v.trim() : '')}
                        icon={<AtSign size={15} />} placeholder="username"
                        autoComplete="off"
                        hint="يُستخدم للانضمام إلى مجموعة الدعم."
                    />
                    {touched.telegramName && fieldErrors.telegramName && (
                        <p className="mt-1 field-error font-bold! md-typescale-label-small text-rose-600">{fieldErrors.telegramName}</p>
                    )}


                    <Section title="الأمان">
                        <div>
                            <FieldInput
                                id="su-password" label="كلمة المرور" required
                                type={showPassword ? 'text' : 'password'}
                                value={form.password} onChange={(v) => update('password', v)}
                                onBlur={() => handleBlur('password')}
                                icon={<Lock size={15} />} placeholder="8 أحرف على الأقل"
                                autoComplete="new-password"
                                trailing={
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword((v) => !v)}
                                        aria-label={showPassword ? 'إخفاء كلمة المرور' : 'إظهار كلمة المرور'}
                                        className="shrink-0 text-muted hover:text-secondary-gray cursor-pointer"
                                    >
                                        {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                                    </button>
                                }
                            />
                            <PasswordStrengthMeter password={form.password} />
                            {touched.password && fieldErrors.password && (
                                <p className="mt-1 field-error font-bold! md-typescale-label-small text-rose-600">{fieldErrors.password}</p>
                            )}
                        </div>
                        <div>
                            <FieldInput
                                id="su-confirm" label="تأكيد كلمة المرور" required
                                type={showConfirm ? 'text' : 'password'}
                                value={confirm} onChange={setConfirm}
                                onBlur={() => handleBlur('confirmPassword')}
                                icon={<Lock size={15} />} placeholder="أعد إدخال كلمة المرور"
                                autoComplete="new-password"
                                trailing={
                                    <button
                                        type="button"
                                        onClick={() => setShowConfirm((v) => !v)}
                                        aria-label={showConfirm ? 'إخفاء كلمة المرور' : 'إظهار كلمة المرور'}
                                        className="shrink-0 text-muted hover:text-secondary-gray cursor-pointer"
                                    >
                                        {showConfirm ? <EyeOff size={15} /> : <Eye size={15} />}
                                    </button>
                                }
                            />
                            {touched.confirmPassword && fieldErrors.confirmPassword && (
                                <p className="mt-1 field-error font-bold! md-typescale-label-small text-rose-600">{fieldErrors.confirmPassword}</p>
                            )}
                        </div>
                    </Section>

                    {formStatus === "error" && errors.server && (
                        <ErrorPanel message={errors.server} />
                    )}

                    <Button
                        type="submit"
                        disabled={submitting}
                        fullWidth
                        icon={submitting ? undefined : ArrowLeft}
                        iconPosition="end"
                        iconSize={15}
                    >
                        {submitting ? 'جارٍ إنشاء الحساب…' : 'إنشاء الحساب'}
                    </Button>

                    {showBackButton && (
                        <div className="text-center">
                            <button
                                type="button"
                                onClick={onBackToSignInAction}
                                className="signup-back cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 md-typescale-label-small"
                                aria-label="العودة إلى تسجيل الدخول"
                            >
                                <ArrowRight size={14} />
                                <span>العودة إلى تسجيل الدخول</span>
                            </button>
                        </div>
                    )}
                </form>
            )}
        </div>
    )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
    return (
        <fieldset className="otp-step space-y-3">
            <legend className="mb-1 md-typescale-label-small font-bold! uppercase text-muted">
                {title}
            </legend>
            <div className="space-y-3">{children}</div>
        </fieldset>
    )
}

function SuccessPanel({ onBackToSignIn, showBackButton }: {
    onBackToSignIn: () => void
    showBackButton: boolean
}) {
    return (
        <div
            className="signup-success relative overflow-hidden bg-green-100 p-4 text-green-800 rounded-md animate-success dark:bg-emerald-950 dark:text-emerald-100"
            role="status"
            aria-live="polite"
        >
            <div className="flex items-center gap-2">
                <CheckCircle2 size={24} className="text-emerald-500 dark:text-emerald-400" />
                <p className="font-bold md-typescale-label-large leading-relaxed sm:md-typescale-body-medium">
                    تم استلام طلبك. تحقق من بريدك الإلكتروني لمعرفة الخطوات التالية.
                </p>
            </div>
            {showBackButton && (
                <button
                    type="button"
                    onClick={onBackToSignIn}
                    className="signup-back mt-3 flex items-center gap-1 cursor-pointer"
                >
                    <ArrowRight size={14} />
                    <span>العودة</span>
                </button>
            )}
            <div className="absolute bottom-0 end-0 h-1 bg-green-600 success-progress-bar dark:bg-emerald-500" />
        </div>
    )
}

function ErrorPanel({ message, details }: { message: string; details?: string }) {
    return (
        <div
            className="relative overflow-hidden bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200 p-4 rounded-md animate-error"
            role="alert"
            aria-live="assertive"
        >
            <div className="flex items-center gap-2">
                <AlertCircle size={20} className="text-red-600 dark:text-red-400 shrink-0" />
                <span className="font-bold md-typescale-label-large leading-relaxed sm:md-typescale-body-medium">{message}</span>
            </div>
            {details && (
                <div className="mt-2 md-typescale-label-medium text-red-700 dark:text-red-300">
                    {details}
                </div>
            )}
        </div>
    )
}