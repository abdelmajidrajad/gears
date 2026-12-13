'use client'

import type { PageHeroProps } from './types'
export type { PageHeroProps }
import './PageHero.css'

export function PageHero({
    eyebrow,
    eyebrowAccent = 'none',
    eyebrowIcon: EyebrowIcon,
    eyebrowAccentColor = 'white',
    title,
    titleSize = 'md',
    subtitle,
    contentAlign = 'start',
    showDotGrid = false,
    showSvgBlob = false,
    stats,
    identityChips,
}: PageHeroProps) {
    const titleClass = { sm: 'page-hero__title-sm', md: 'page-hero__title-md', lg: 'page-hero__title-lg' }[titleSize]
    const subtitleWidth = contentAlign === 'center' ? 'page-hero__subtitle--wide' : 'page-hero__subtitle--narrow'

    return (
        <section className="page-hero page-hero-gradient" aria-label={eyebrow}>
            {showSvgBlob && (
                <div
                    className="pointer-events-none absolute"
                    style={{ insetInlineEnd: '-30px', top: '-20px', opacity: 0.16 }}
                    aria-hidden="true"
                >
                    <svg width="380" height="380" viewBox="0 0 100 100" fill="white">
                        <path d="M10 90C10 40 40 10 90 10C90 60 60 90 10 90Z" />
                    </svg>
                </div>
            )}

            {showDotGrid && <div className="page-hero__dot-grid" aria-hidden="true" />}

            <div
                className={[
                    'page-hero__content',
                    contentAlign === 'center' ? 'page-hero__content--center' : 'page-hero__content--start',
                ].join(' ')}
            >
                {eyebrowAccent === 'bar' && (
                    <span className="hero-eyebrow page-hero__eyebrow-glass">
                        <span className="page-hero__accent-bar" style={{ background: eyebrowAccentColor }} />
                        {eyebrow}
                    </span>
                )}

                {eyebrowAccent === 'icon' && EyebrowIcon && (
                    <span className="hero-eyebrow page-hero__eyebrow-glass">
                        <EyebrowIcon size={13} aria-hidden="true" style={{ color: eyebrowAccentColor }} />
                        {eyebrow}
                    </span>
                )}

                {eyebrowAccent === 'none' && (
                    <span className="hero-eyebrow page-hero__eyebrow-minimal">{eyebrow}</span>
                )}

                <h1 className={`hero-title ${titleClass}`}>{title}</h1>

                {subtitle && (
                    <p className={`hero-sub page-hero__subtitle ${subtitleWidth}`}>{subtitle}</p>
                )}

                {stats && stats.length > 0 && (
                    <ul className="hero-stats mt-8 flex flex-wrap items-center gap-2.5" aria-label="ملخص">
                        {stats.map(({ value, label, dotColor }) => (
                            <li key={label} className="page-hero__pill">
                                {dotColor && (
                                    <span className={`inline-block h-2 w-2 rounded-full ${dotColor}`} aria-hidden="true" />
                                )}
                                <span className="font-bold">{value}</span>
                                <span>{label}</span>
                            </li>
                        ))}
                    </ul>
                )}

                {identityChips && identityChips.length > 0 && (
                    <ul className="hero-stats mt-8 flex flex-wrap items-center gap-2.5" aria-label="معلومات">
                        {identityChips.map(({ icon: Icon, label, iconColor }) => (
                            <li key={label} className="page-hero__pill">
                                <Icon size={14} aria-hidden="true" style={{ color: iconColor }} />
                                {label}
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </section>
    )
}