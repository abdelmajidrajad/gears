'use client'

import { SOCIAL_LINKS } from '../data/contact'
import { useReveal } from '@/src/features/landing/hooks/useReveal'
import { SOCIAL_ICON_MAP } from './iconRegistry'

export function ContactSocialLinks() {
    const { ref, revealed } = useReveal<HTMLDivElement>()

    return (
        <div
            ref={ref}
            className={`flex items-center gap-3 sm:gap-4 ${
                revealed ? 'is-revealed reveal' : 'reveal'
            }`}
            aria-label="روابط التواصل الاجتماعي"
        >
            {SOCIAL_LINKS.map((link) => {
                const IconComponent = SOCIAL_ICON_MAP[link.iconName]
                return (
                    <a
                        key={link.id}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${link.label} - فتح في نافذة جديدة`}
                        className="lift-card flex h-11 w-11 items-center justify-center rounded-2xl border border-divider bg-surface-card text-muted transition hover:border-brand-primary/40 hover:text-brand-primary"
                    >
                        <IconComponent size={20} aria-hidden="true" />
                    </a>
                )
            })}
        </div>
    )
}
