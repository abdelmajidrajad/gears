'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { ContactSocialLinks } from './ContactSocialLinks'
import { FATAYAT_GHERAS } from '../data/contact'
import { FATAYAT_ICON_MAP } from './iconRegistry'
import { useReveal } from '@/src/features/landing/hooks/useReveal'

export function ContactCommunityBand() {
    const { ref, revealed } = useReveal<HTMLDivElement>()
    const [expanded, setExpanded] = useState(false)

    return (
        <div
            ref={ref}
            className={`mt-5 overflow-hidden rounded-3xl border border-divider bg-surface-card p-6 sm:p-8 ${
                revealed ? 'is-revealed reveal' : 'reveal'
            }`}
        >
            <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
                <div className="flex-1">
                    <button
                        type="button"
                        onClick={() => setExpanded((p) => !p)}
                        className="flex w-full items-center justify-between gap-2 text-start lg:hidden"
                        aria-expanded={expanded}
                        aria-controls="fatayat-channels"
                    >
                        <p className="md-typescale-title-large font-bold text-ink">
                            {FATAYAT_GHERAS.label}
                        </p>
                        <ChevronDown
                            size={18}
                            aria-hidden="true"
                            className={`shrink-0 text-muted transition-transform duration-300 ${
                                expanded ? 'rotate-180' : ''
                            }`}
                        />
                    </button>

                    <div className="hidden lg:block">
                        <p className="md-typescale-title-large font-bold text-ink">
                            {FATAYAT_GHERAS.label}
                        </p>
                    </div>

                    <p className="mt-1 md-typescale-label-medium text-muted">
                        {FATAYAT_GHERAS.description}
                    </p>

                    <div
                        id="fatayat-channels"
                        className={`mt-4 flex flex-wrap gap-2 ${
                            expanded ? 'block' : 'hidden lg:flex'
                        }`}
                    >
                        {FATAYAT_GHERAS.channels.map((channel) => {
                            const Icon = FATAYAT_ICON_MAP[channel.iconName]
                            return (
                                <a
                                    key={channel.label}
                                    href={channel.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="lift-card flex items-center gap-2 rounded-xl border border-divider bg-surface-page px-3 py-2 md-typescale-label-medium font-medium text-ink transition hover:border-brand-primary/40"
                                    aria-label={`${channel.label} - فتح في نافذة جديدة`}
                                >
                                    <Icon
                                        size={16}
                                        aria-hidden="true"
                                        className="text-brand-primary"
                                    />
                                    <span>{channel.label}</span>
                                </a>
                            )
                        })}
                    </div>
                </div>

                <div className="flex flex-col items-center gap-3 lg:items-end">
                    <p className="md-typescale-label-large font-medium text-muted">
                        تابعنا على
                    </p>
                    <ContactSocialLinks />
                </div>
            </div>
        </div>
    )
}
