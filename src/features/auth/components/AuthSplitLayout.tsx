"use client"

import Image from 'next/image'
import React from 'react'
import gherasLogo from '@/src/public/gheras-logo.png'
import { NavBar } from '@/src/features/landing/components/NavBar'
import '../animations.css'

interface AuthSplitLayoutProps {
    onEnterApp: () => void
    children: React.ReactNode
}

export function AuthSplitLayout({ onEnterApp, children }: AuthSplitLayoutProps) {
    return (
        <main className="relative min-h-screen w-full overflow-x-hidden bg-surface-page p-0 pt-[var(--nav-h)] font-sans text-ink md:p-10 md:pt-[var(--nav-h)] lg:p-16 lg:pt-[var(--nav-h)]">
            <NavBar
                auth="guest"
                onEnterApp={onEnterApp}
                showProfile={false}
                showAuthCta={false}
            />
            <div className="mt-[30px] grid min-h-[calc(100vh-64px)] w-full overflow-hidden bg-surface-card shadow-[0_24px_70px_rgba(24,50,47,0.12)] md:min-h-[calc(100vh-144px)] md:rounded-[28px] lg:min-h-[calc(100vh-192px)] md:grid-cols-[7fr_3fr] lg:grid-cols-[7fr_3fr]">
                <div className="auth-split-gradient login-gradient relative hidden overflow-hidden p-10 text-white md:flex md:flex-col md:justify-between lg:p-14">
                    <div className="relative z-10 flex items-center gap-3 md-typescale-body-medium font-bold uppercase">
                        <Image
                            src={gherasLogo}
                            alt="شعار غراس"
                            width={276}
                            height={276}
                            className="flex size-20 items-center justify-center border md-typescale-label-medium"
                            priority
                        />
                        <span>غراس العلم</span>
                    </div>

                    <div className="relative z-10 max-w-xl">
                        <h4 className="max-w-lg md-typescale-headline-large font-bold leading-[1.02] lg:md-typescale-display-medium">
                            اكاديمية غراس العلم
                        </h4>
                        <p className="mt-7 max-w-md md-typescale-body-large text-white/78">
                            نسعى لصناعة جيل من طلبة العلم المؤصّلين في مختلف العلوم الشرعية من خلال منهج علمي متكامل ورؤية شاملة تنطلق من تراث العلماء الراسخين لترتبط بواقعنا المعاصر ليبقى هذا الدين حياً نابضاً في حياة الأمة المسلمة
                        </p>
                    </div>

                    <div className="relative z-10 flex items-end justify-between md-typescale-label-large text-white/65">
                        <span>منذ 2017</span>
                    </div>

                    <div className="float-shape absolute inset-e-24 top-20 h-72 w-72 rounded-[35%] border border-white/25 bg-white/10 blur-[1px]" />
                    <div className="float-shape absolute -bottom-28 inset-s-1/3 h-80 w-80 rounded-full border border-white/20 bg-peach/20 blur-sm" />
                    <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,.45) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.45) 1px, transparent 1px)', backgroundSize: '54px 54px' }} />
                </div>

                <div className="relative flex min-h-[calc(100vh-64px)] flex-col justify-center px-5 py-10 sm:px-6 sm:py-12 md:min-h-0 md:px-6 md:py-0 lg:px-8 xl:px-10">
                    {children}
                </div>
            </div>
        </main>
    )
}
