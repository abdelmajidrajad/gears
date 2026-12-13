'use client'

import { useMemo } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import gherasLogo from '@/src/public/gheras-logo.png'
import { PRIVACY_POLICY } from '../data/privacyPolicy'
import { useActiveSection } from '../hooks/useActiveSection'
import { PolicyContact } from '../components/PolicyContact'
import { PolicySection } from '../components/PolicySection'
import { PolicyToc } from '../components/PolicyToc'
import '../privacy.css'

/**
 * Public privacy policy page.
 *
 * Read-only by design: there is no consent management, no data request form and
 * no legal logic here. Consent banners live elsewhere, requests are handled by
 * email, and the wording comes from the legal team via `data/privacyPolicy.ts`.
 */
export default function PrivacyPolicyPage() {
    const sectionIds = useMemo(
        () => PRIVACY_POLICY.sections.map((section) => section.id),
        [],
    )
    const activeId = useActiveSection(sectionIds)
    const { meta, ui } = PRIVACY_POLICY

    return (
        <div className="min-h-screen bg-surface-page text-ink">
            <header className="print:hidden border-b border-divider bg-surface-card">
                <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-4 sm:px-6 lg:px-8">
                    <Link
                        href="/"
                        className="flex items-center gap-2.5 text-ink transition hover:text-green-leaf"
                    >
                        <Image
                            src={gherasLogo}
                            alt={meta.organization}
                            width={32}
                            height={32}
                            className="h-8 w-8 rounded-full object-cover ring-1 ring-ink/10"
                        />
                        <span className="md-typescale-body-medium font-bold sm:md-typescale-body-medium">
                            {meta.organization}
                        </span>
                    </Link>

                    <Link
                        href="/"
                        className="flex items-center gap-1.5 rounded-full border border-divider px-3 py-1.5 md-typescale-label-medium font-bold text-ink transition hover:bg-surface-subtle"
                    >
                        <ArrowRight size={13} aria-hidden="true" />
                        {ui.backToHome}
                    </Link>
                </div>
            </header>

            <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
                <div className="flex flex-col gap-3">
                    <h1 className="md-typescale-headline-small font-bold leading-tight text-ink sm:md-typescale-headline-medium print:md-typescale-headline-medium">
                        {meta.title}
                    </h1>
                    <p className="md-typescale-label-medium font-medium text-green-leaf">
                        {meta.lastUpdated}
                    </p>
                    <p className="max-w-3xl md-typescale-body-medium leading-8 text-secondary-gray sm:md-typescale-body-large">
                        {meta.intro}
                    </p>
                </div>

                <div className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-14">
                    <PolicyToc
                        sections={PRIVACY_POLICY.sections}
                        activeId={activeId}
                        label={ui.onThisPage}
                        hint={ui.tocHint}
                    />

                    <article className="flex min-w-0 flex-col gap-8 rounded-2xl border border-divider bg-surface-card p-5 shadow-sm sm:p-8 print:p-0">
                        {PRIVACY_POLICY.sections.map((section, index) => (
                            <PolicySection key={section.id} section={section} index={index} />
                        ))}

                        <PolicyContact
                            channels={PRIVACY_POLICY.contact.details}
                            heading={ui.contactHeading}
                            responseTime={ui.responseTime}
                        />
                    </article>
                </div>
            </main>

            <footer className="print:hidden border-t border-divider bg-surface-card">
                <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-6 md-typescale-label-medium text-muted sm:flex-row sm:px-6 lg:px-8">
                    <span>© {new Date().getFullYear()} {meta.organization}</span>
                    <Link href="/privacy-policy" className="transition hover:text-green-leaf">
                        {meta.title}
                    </Link>
                </div>
            </footer>
        </div>
    )
}