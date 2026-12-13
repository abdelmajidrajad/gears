'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { UserRound } from 'lucide-react'
import { ThemeToggle, GenderModeToggle } from '@/src/features/theme'
import { useScrollThreshold } from '../hooks/useScrollThreshold'
import { isActiveTab, DEFAULT_LINKS, type NavLink } from './NavBar.types'
import type { AuthState } from '../schema'
import gherasLogo from '@/src/public/gheras-logo.png'

type Props = {
    auth: AuthState
    onEnterApp: () => void
    showProfile?: boolean
    showAuthCta?: boolean
    /**
     * Override the auto-computed transparent state.
     * Use this on pages that have a full-bleed hero — it forces the
     * navbar into transparent/hero-blend mode so the hero gradient shows through.
     * By default (undefined) the navbar is transparent only on the home page.
     */
    forceTransparent?: boolean
    /**
     * Generic right-side slot rendered between the theme toggle and the
     * auth CTAs on desktop, and inside the auth cluster on mobile. Pages
     * that need extra navigation (e.g. cart trigger on e-shop pages)
     * pass a node here so the navbar stays the single source of truth
     * for the chrome.
     */
    trailing?: ReactNode
    /**
     * Override the nav links rendered in the center. When omitted the
     * landing-default links are used. Pages that own a different section
     * of the site (e.g. the e-shop) pass their own contextually relevant
     * links so the navbar chrome surfaces a useful entry point.
     */
    links?: NavLink[]
}

const HERO_BLEND_FADE_PX = 800

function NavTab({ l, pathname, transparent }: { l: NavLink; pathname: string; transparent: boolean }) {
    const active = isActiveTab(pathname, l)
    const base =
        'rounded-[20em] px-4 py-2 md-typescale-label-medium font-extrabold whitespace-nowrap transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring-brand)]'

    if (active) {
        return (
            <Link
                href={l.href}
                aria-current="page"
                className={`${base} bg-accent-green/20 text-accent-green dark:text-green-leaf`}
            >
                {l.label}
            </Link>
        )
    }
    return (
        <Link
            href={l.href}
            className={`${base} ${
                transparent
                    ? 'text-white/85 hover:text-white'
                    : 'text-secondary hover:text-foreground'
            }`}
        >
            {l.label}
        </Link>
    )
}

export function NavBar({
    auth,
    onEnterApp,
    showProfile = true,
    showAuthCta = true,
    forceTransparent,
    trailing,
    links,
}: Props) {
    const navLinks = links ?? DEFAULT_LINKS
    const scrolled = useScrollThreshold()
    const pathname = usePathname()
    const [mobileOpen, setMobileOpen] = useState(scrolled)
    const wrapperRef = useRef<HTMLDivElement>(null)

    const onHome = pathname === '/'
    const transparent =
        forceTransparent !== undefined ? forceTransparent : !scrolled && onHome

    // ── Hero blend ─────────────────────────────────────────────────────────────
    // Passive listener sets the CSS variable directly — no React re-renders on scroll.
    useEffect(() => {
        const onScroll = () => {
            if (!wrapperRef.current) return
            const opacity =
                transparent
                    ? Math.max(0, 1 - window.scrollY / HERO_BLEND_FADE_PX)
                    : 0
            wrapperRef.current.style.setProperty('--hero-blend-opacity', String(opacity))
        }
        onScroll()
        window.addEventListener('scroll', onScroll, { passive: true })
        return () => window.removeEventListener('scroll', onScroll)
    }, [transparent])

    if (scrolled && mobileOpen) {
        setMobileOpen(false)
    }

    const barClass = transparent
        ? 'border-b border-transparent bg-transparent'
        : 'border-b border-divider bg-surface-card/95 shadow-elevation-2 backdrop-blur supports-backdrop-filter:bg-surface-card/80'

    const logoTextColor =
        transparent ? 'text-white' : 'text-foreground'

    const profileClass =
        transparent
            ? 'border border-white/30 bg-white/10 text-white backdrop-blur hover:bg-white/20'
            : 'border border-border bg-surface-card text-secondary hover:text-foreground'

    const toggleClass =
        transparent
            ? 'border border-white/30 bg-white/10 text-white backdrop-blur'
            : 'border border-border bg-surface-card text-secondary'

    const themeVariant = transparent ? 'ghost' : 'solid'

    return (
        <div
            ref={wrapperRef}
            className={`fixed inset-x-0 top-0 z-40 ${
                transparent ? 'navbar-hero-blend' : 'navbar-blend-off'
            }`}
            style={{ '--hero-blend-opacity': transparent ? undefined : '0' } as React.CSSProperties}
        >
            <header className={`w-full transition-all duration-300 ${barClass}`}>
                <div className="mx-auto flex navbar-compact max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
                    {/* Logo — max-right in RTL, max-left in LTR */}
                    <Link
                        href="/"
                        className={`flex items-center gap-2.5 transition-colors duration-300 ${logoTextColor}`}
                    >
                        <Image
                            src={gherasLogo}
                            alt=""
                            width={32}
                            height={32}
                            className="h-8 w-8 rounded-full object-cover ring-1 ring-ink/10"
                        />
                        <span className="md-typescale-body-medium font-extrabold whitespace-nowrap">
                            أكاديمية غراس العلم
                        </span>
                    </Link>

                    {/* Centered nav links */}
                    <nav
                        aria-label="التنقل الرئيسي"
                        className="hidden flex-1 items-center justify-center lg:flex"
                    >
                        <GenderModeToggle variant={themeVariant} />
                        {navLinks.map((l) => (
                            <NavTab
                                key={l.href}
                                l={l}
                                pathname={pathname}
                                transparent={transparent}
                            />
                        ))}
                    </nav>

                    {/* Auth cluster — max-left in RTL, max-right in LTR */}
                    <div className="hidden items-center gap-2 lg:flex">
                        {showProfile && (
                            <Link
                                href="/profile"
                                aria-label="ملفي الشخصي"
                                title="ملفي الشخصي"
                                className={`flex h-9 w-9 items-center justify-center rounded-[20em] transition-colors duration-300 ${profileClass}`}
                            >
                                <UserRound size={18} aria-hidden="true" />
                            </Link>
                        )}
                        <ThemeToggle variant={themeVariant} />
                        {trailing}
                        {showAuthCta && <AuthCtas auth={auth} onEnterApp={onEnterApp} />}
                    </div>

                    {/* Mobile hamburger */}
                    <div className="flex items-center gap-2 lg:hidden">
                        <Link
                            href="/"
                            className={`flex items-center gap-2 transition-colors duration-300 ${logoTextColor}`}
                        >
                            <Image
                                src={gherasLogo}
                                alt=""
                                width={32}
                                height={32}
                                className="h-8 w-8 rounded-full object-cover ring-1 ring-ink/10"
                            />
                        </Link>
                        {trailing}
                        <button
                            type="button"
                            onClick={() => setMobileOpen((v) => !v)}
                            aria-label="القائمة"
                            aria-expanded={mobileOpen}
                            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-[20em] border transition-colors duration-300 ${toggleClass}`}
                        >
                            <svg
                                width="18"
                                height="18"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                            >
                                {mobileOpen ? (
                                    <path d="M18 6 6 18M6 6l12 12" />
                                ) : (
                                    <path d="M3 6h18M3 12h18M3 18h18" />
                                )}
                            </svg>
                        </button>
                    </div>
                </div>

                {/* Mobile panel */}
                {mobileOpen && (
                    <div className="lg:hidden border-t border-border bg-surface-elevated">
                        <nav
                            aria-label="التنقل الرئيسي"
                            className="mx-auto flex max-w-7xl flex-col divide-y divide-divider px-4 py-2 sm:px-6"
                        >
                            {/* Gender mode toggle — top of mobile menu */}
                            <div className="flex items-center justify-start py-3">
                                <GenderModeToggle variant="solid" />
                            </div>
                            {navLinks.map((l) => {
                                const active = isActiveTab(pathname, l)
                                return (
                                    <Link
                                        key={l.href}
                                        href={l.href}
                                        aria-current={active ? 'page' : undefined}
                                        onClick={() => setMobileOpen(false)}
                                        className={`rounded-md px-3 py-3 md-typescale-body-medium font-extrabold transition-colors text-start ${
                                            active
                                                ? 'bg-accent-green/15 text-accent-green dark:bg-accent-green/20 dark:text-green-leaf'
                                                : 'text-secondary hover:bg-surface-card-alt'
                                        }`}
                                    >
                                        {l.label}
                                    </Link>
                                )
                            })}
                            {showAuthCta && (
                                <div className="flex flex-col divide-y divide-divider py-2">
                                    <button
                                        type="button"
                                        onClick={onEnterApp}
                                            className="rounded-md px-3 py-3 md-typescale-body-medium font-extrabold text-secondary hover:bg-surface-card-alt text-start"
                                    >
                                        {auth === 'authenticated' ? 'لوحتي' : 'تسجيل الدخول'}
                                    </button>
                                    {auth !== 'authenticated' && (
                                        <Link
                                            href="/auth/signup"
                                            onClick={() => setMobileOpen(false)}
                                    className="rounded-md px-3 py-3 md-typescale-body-medium font-extrabold text-secondary hover:bg-surface-card-alt text-start"
                                        >
                                            أنشئ حسابًا
                                        </Link>
                                    )}
                                </div>
                            )}
                        </nav>
                    </div>
                )}
            </header>
        </div>
    )
}

function AuthCtas({ auth, onEnterApp }: { auth: AuthState; onEnterApp: () => void }) {
    return (
        <>
            <button
                type="button"
                onClick={onEnterApp}
                className="shrink-0 whitespace-nowrap rounded-[20em] bg-accent-green px-4 py-2 md-typescale-label-large font-extrabold text-brand-indigo transition-colors duration-300 hover:bg-accent-green-hover"
            >
                {auth === 'authenticated' ? 'لوحتي' : 'تسجيل الدخول'}
            </button>
            {auth !== 'authenticated' && (
                <Link
                    href="/auth/signup"
                    className="shrink-0 whitespace-nowrap rounded-[20em] bg-accent-green px-4 py-2.5 md-typescale-body-medium font-extrabold text-brand-indigo transition-colors duration-300 hover:bg-accent-green-hover"
                >
                    أنشئ حسابًا
                </Link>
            )}
        </>
    )
}
