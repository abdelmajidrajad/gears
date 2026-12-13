"use client"

import React from 'react'
import SignUp from "@/src/features/auth/pages/SignUp";
import { useEffect, useState } from 'react'
import {ArrowLeft, Eye, EyeOff, Lock} from 'lucide-react'
import { Button } from '@/src/components/Button'
import OtpVerification from './OtpVerification'
import ForgetPassword from './ForgetPassword'
import { MOCK_CREDENTIALS, findMockUser } from '../data/mockData'
import '../animations.css'
import type { LoginMethod } from '../type/index';
import {LOGIN_METHODS} from "@/src/features/auth/config/loginMethods";
import { loginSchema } from '../schema';
import { User} from "@/src/types/user";
import { AuthSplitLayout } from '../components/AuthSplitLayout'
import { Input } from '@/src/components/Input'

const SESSION_KEY = 'mock.session.v1'

interface LoginFormErrors {
    identifier?: string;
    password?: string;
    server?: string;
}

type Mode = 'signIn' | 'signUp' | 'forgot' | 'otp'

interface LoginFormData {
    identifier: string;
    password: string;
    method: LoginMethod;
}

export default function LoginPage() {
    const [loginMethod, setLoginMethod] = useState<LoginMethod>('email')
    const [loginData, setLoginData] = useState<LoginFormData>({
        identifier: "",
        password: "",
        method: loginMethod,
    });
    const [showPassword, setShowPassword] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [authError, setAuthError] = useState<LoginFormErrors>({});
    const [signedInAs, setSignedInAs] = useState('');
    const [touched, setTouched] = useState<{ identifier: boolean; password: boolean }>({
        identifier: false,
        password: false,
    });
    const [mode, setMode] = useState<Mode>('signIn');
    const [otpEmail, setOtpEmail] = useState('');
    const config = LOGIN_METHODS[loginMethod];

    const openSignUp = () => setMode('signUp');
    const closeSignUp = () => setMode('signIn');

    const openForgot = () => {
        setOtpEmail(loginData.identifier)
        setMode('forgot')
    }

    const onSignupSuccess = (user: User) => {
        setOtpEmail(user.email)
        setMode('otp')
    }

    const onOtpVerified = () => {
        setLoginData((prev) => ({
            ...prev,
            identifier: otpEmail,
            password: '',
        }))
        setSubmitted(false)
        setMode('signIn')
    }

    const onForgotBack = (backEmail: string) => {
        if (backEmail)
            setLoginData((prev) => ({ ...prev, identifier: backEmail }))
            setMode('signIn')
    }

    useEffect(() => {
        const onPop = () => {
            setMode((m) => (m === 'signUp' ? 'signIn' : m))
        }
        window.addEventListener('popstate', onPop)
        return () => window.removeEventListener('popstate', onPop)
    }, [])

    const handleFieldValue = (name: string, value: string) => {
        setLoginData((prev) => ({ ...prev, [name]: value }))
        setTouched((prev) => ({ ...prev, [name]: true }))
    }

    const handleBlur = (field: 'identifier' | 'password') => {
        setTouched((prev) => ({ ...prev, [field]: true }));
    };

    const validateForm = (field?: 'identifier' | 'password'): LoginFormErrors => {
        const result = loginSchema.safeParse({
            method: loginMethod,
            identifier: loginData.identifier,
            password: loginData.password,
        });

        if (result.success) return {};

        const errors: LoginFormErrors = {};
        for (const issue of result.error.issues) {
            const path = issue.path[0] as 'identifier' | 'password';

            if (field && path !== field) continue;

            if (!errors[path]) {
                errors[path] = issue.message;
            }
        }
        return errors;
    };

    const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        const validationErrors = validateForm();
        if (Object.keys(validationErrors).length > 0) {
            setAuthError(validationErrors);
            setTouched({ identifier: true, password: true });
            return;
        }
        setAuthError({});
        setSubmitted(true);

        try {
            const user = findMockUser(loginData.identifier, loginData.password, loginData.method);
            window.setTimeout(() => {
                if (user) {
                    setSignedInAs(`${user.firstname} ${user.lastname}`);
                    // Persist session to localStorage
                    window.localStorage.setItem(SESSION_KEY, JSON.stringify({
                        email: user.email,
                        userId: user.id,
                        firstname: user.firstname,
                        lastname: user.lastname,
                    }));
                    if (process.env.NODE_ENV === 'development') {
                        console.log('signed in:', user);
                    }
                } else {
                    setAuthError({server: 'بيانات الدخول غير صحيحة، يرجى التحقق وإعادة المحاولة'});
                    if (process.env.NODE_ENV === 'development') {
                        console.warn('mock auth failed for:', loginData.identifier);
                    }
                }
                setSubmitted(false);
            }, 600);
        } catch (error) {
            setAuthError({server: 'حدث خطأ أثناء تسجيل الدخول'});
            console.error('SignUp error:', error);
        } finally {
            setSubmitted(false);
        }
    }

    const identifierError = touched.identifier ? validateForm('identifier').identifier : undefined;
    const passwordError = touched.password ? validateForm('password').password : undefined;

    const Icon = config.icon;
    const id = `identifier-${loginMethod}`;

    return (
        <AuthSplitLayout onEnterApp={() => setMode('signIn')}>
            <div key={mode} className="form-fade mx-auto w-full max-w-md">
                {mode === 'signIn' && (
                    <>
                        <div className="mb-6 md:mb-8">
                            <div className="mb-3 flex items-center justify-between gap-2">
                                 <h2 className="md-typescale-title-medium font-bold! leading-tight text-ink">
                                     تسجيل الدخول
                                 </h2>
                                <Lock size={16} className="shrink-0 text-muted sm:hidden" aria-hidden="true" />
                            </div>
                            <p className="md-typescale-label-large leading-relaxed text-muted">
                                مرحبًا بعودتك. سجّل دخولك إلى منصة غراس للمتابعة.
                            </p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label htmlFor={id}
                                          className="mb-1.5 block md-typescale-label-large font-bold! text-secondary-gray">
                                    {config.label}
                                </label>
                                <Input
                                    id={id}
                                    name="identifier"
                                    type={config.type}
                                    value={loginData.identifier}
                                    placeholder={config.placeholder}
                                    onChange={(v) => handleFieldValue('identifier', v)}
                                    onBlur={() => handleBlur('identifier')}
                                    autoComplete={config.type}
                                    icon={<Icon size={15} />}
                                    required
                                />
                                {identifierError && (
                                    <p className="mt-1 field-error font-bold! md-typescale-label-small text-rose-600">{identifierError}</p>
                                )}
                            </div>
                            <div>
                                <div className="mb-1.5 flex items-center justify-between gap-2">
                                    <label htmlFor="password" className="block md-typescale-label-large font-bold! text-secondary-gray">
                                        كلمة المرور
                                    </label>
                                    <button
                                        type="button"
                                        onClick={openForgot}
                                        className="md-typescale-label-small font-medium text-ink hover:text-ink-hover cursor-pointer"
                                    >
                                        نسيت كلمة المرور؟
                                    </button>
                                </div>
                                <Input
                                    id="password"
                                    name="password"
                                    type={showPassword ? 'text' : 'password'}
                                    value={loginData.password}
                                    onChange={(v) => handleFieldValue('password', v)}
                                    onBlur={() => handleBlur('password')}
                                    placeholder='أدخل كلمة المرور'
                                    icon={<Lock size={15} />}
                                    required
                                    trailing={
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            aria-label={showPassword ? 'إخفاء كلمة المرور' : 'إظهار كلمة المرور'}
                                            className="shrink-0 text-muted hover:text-secondary-gray cursor-pointer"
                                        >
                                            {showPassword ? <EyeOff size={15}/> : <Eye size={15}/>}
                                        </button>
                                    }
                                />
                                {passwordError && (
                                    <p className="mt-1 field-error font-bold! md-typescale-label-small text-rose-600">{passwordError}</p>
                                )}
                            </div>

                            <Button
                                type="submit"
                                disabled={submitted}
                                fullWidth
                                icon={submitted ? undefined : ArrowLeft}
                                iconPosition="end"
                                iconSize={15}
                            >
                                {submitted ? 'جارٍ المصادقة…' : 'تسجيل الدخول'}
                            </Button>

                            {authError.server && (
                                <p className="text-center font-bold md-typescale-label-medium text-rose-600" role="alert">
                                    {authError.server}
                                </p>
                            )}
                            {signedInAs && (
                                <p className="text-center font-bold md-typescale-label-medium text-emerald-600" role="status">
                                    تم تسجيل الدخول باسم {signedInAs}.
                                </p>
                            )}

                            <details className="rounded-md border border-divider bg-surface-subtle px-3 py-2 md-typescale-label-small text-secondary-gray sm:md-typescale-label-medium">
                                <summary className="cursor-pointer list-none font-bold text-ink">
                                    بيانات اعتماد تجريبية
                                </summary>
                                <ul className="mt-2 space-y-1 leading-snug">
                                    {MOCK_CREDENTIALS.map((c) => (
                                        <li key={c.email}
                                            className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
                                            <span className="font-medium text-secondary-gray">{c.role}</span>
                                            <span className="text-muted">·</span>
                                            <span className="font-mono md-typescale-label-small text-secondary-gray">{c.email}</span>
                                            <span className="text-muted">/</span>
                                            <span className="font-mono md-typescale-label-small text-secondary-gray">{c.password}</span>
                                        </li>
                                    ))}
                                    <li className="mt-1 md-typescale-label-small text-muted">
                                        رمز التحقق التجريبي: <span className="font-mono font-bold text-secondary-gray">123456</span>
                                    </li>
                                </ul>
                            </details>
                        </form>

                        <div className="mt-5 border-t border-divider pt-4 text-center sm:mt-6">
                            <p className="md-typescale-label-small text-secondary-gray">
                                هل تسجل دخولك لأول مرة؟{' '}
                                <button
                                    type="button"
                                    onClick={openSignUp}
                                    className="font-bold text-ink hover:text-ink-hover cursor-pointer"
                                >
                                    سجّل الآن
                                </button>
                            </p>
                        </div>
                    </>
                )}

                {mode === 'signUp' && (
                    <SignUp
                        onBackToSignInAction={closeSignUp}
                        onCompleteAction={onSignupSuccess}
                    />
                )}

                {mode === 'forgot' && (
                    <ForgetPassword onBackToSignInAction={onForgotBack} />
                )}

                {mode === 'otp' && (
                    <OtpVerification
                        email={otpEmail}
                        onVerified={onOtpVerified}
                        onBack={() => setMode('signIn')}
                    />
                )}
            </div>
        </AuthSplitLayout>
    )
}