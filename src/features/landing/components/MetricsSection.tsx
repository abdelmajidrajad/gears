'use client'

import { useReveal } from '../hooks/useReveal'
import { CountUp } from './CountUp'
import type { PlatformMetrics } from '../schema'

type StatKey = keyof PlatformMetrics

const STATS: {
    key: StatKey
    prefix: '+' | ''
    label: string
    caption: string
    icon: React.ReactNode
}[] = [
    {
        key: 'students',
        prefix: '+',
        label: 'طالب',
        caption: 'مستفيد من برامج الأكاديمية.',
        icon: <StudentsIcon />,
    },
    {
        key: 'annotatedWorks',
        prefix: '+',
        label: 'مصنّف',
        caption: 'من كتب التراث شرح أو علّق عليه.',
        icon: <BookIcon />,
    },
    {
        key: 'lectures',
        prefix: '',
        label: 'محاضرة',
        caption: 'صوّرت وأُثبتت في العلوم الشرعية المتخصصة.',
        icon: <VideoIcon />,
    },
    {
        key: 'countries',
        prefix: '+',
        label: 'دولة',
        caption: 'وأكثر استفدها من قِبل البرامج.',
        icon: <MapIcon />,
    },
    {
        key: 'followersInThousands',
        prefix: '+',
        label: 'ألف',
        caption: 'متابع لمواقع التواصل الاجتماعي.',
        icon: <FollowersIcon />,
    },
]

export function MetricsSection({ metrics }: { metrics: PlatformMetrics }) {
    const { ref, revealed } = useReveal<HTMLDivElement>()

    return (
        <section
            id="statistics"
            className="relative isolate w-full overflow-hidden scroll-mt-20"
        >
            {/* Deep gradient background — flipped by .male */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 metrics-deep-gradient"
            />
            {/* Soft warm golden light glow — top right */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                    background:
                        'radial-gradient(ellipse 70% 50% at 85% 15%, rgba(224,159,62,0.18), transparent 60%)',
                }}
            />
            {/* Soft pink bloom — bottom left */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 metrics-bloom"
            />
            {/* Subtle center warm haze */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                    background:
                        'radial-gradient(ellipse 90% 60% at 50% 55%, rgba(245,203,92,0.06), transparent 70%)',
                }}
            />

            {/* Islamic geometric pattern — extremely low opacity */}
            <svg
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.05]"
                xmlns="http://www.w3.org/2000/svg"
            >
                <defs>
                    <pattern
                        id="islamic-geo"
                        x="0"
                        y="0"
                        width="80"
                        height="80"
                        patternUnits="userSpaceOnUse"
                    >
                        <g
                            fill="none"
                            stroke="#f5f1e8"
                            strokeWidth="0.6"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            {/* 8-point star (rub el hizb) outline */}
                            <path d="M40 8 L48 32 L72 40 L48 48 L40 72 L32 48 L8 40 L32 32 Z" />
                            <circle cx="40" cy="40" r="14" />
                            <path d="M40 26 L40 54 M26 40 L54 40" />
                        </g>
                    </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#islamic-geo)" />
            </svg>

            {/* Top hairline accent — gold */}
            <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 mx-auto h-px w-32"
                style={{
                    background:
                        'linear-gradient(90deg, transparent, rgba(224,159,62,0.6), transparent)',
                }}
            />

            <div
                ref={ref}
                className={`relative mx-auto flex max-w-7xl flex-col items-center px-6 py-24 text-center sm:py-28 lg:py-32 reveal-stagger ${
                    revealed ? 'is-revealed' : ''
                }`}
            >
                {/* Eyebrow */}
                <span className="reveal-item inline-flex items-center gap-3 md-typescale-title-medium font-extrabold uppercase text-accent-gold-deep/90 sm:md-typescale-title-large">
                    <span className="h-px w-8 bg-accent-gold-deep/50" />
                    أثرٌ يتسع
                    <span className="h-px w-8 bg-accent-gold-deep/50" />
                </span>

                {/* Heading */}
                <h2 className="reveal-item mt-6 max-w-3xl text-balance font-extrabold leading-9 text-cream md-typescale-headline-large sm:md-typescale-display-small lg:md-typescale-display-medium">
                    الإحصائيّات الإعلاميّة لأكاديميّة غراس العلم
                </h2>

                {/* Divider — small gold ornament */}
                <div
                    aria-hidden="true"
                    className="reveal-item mt-10 flex items-center justify-center gap-2"
                >
                    <span className="h-px w-10 bg-accent-gold-deep/30" />
                    <span className="h-1 w-1 rotate-45 bg-accent-gold-deep/60" />
                    <span className="h-px w-10 bg-accent-gold-deep/30" />
                </div>

                {/* Stats row */}
                <div className="reveal-item mt-10 grid w-full max-w-6xl grid-cols-2 gap-6 sm:grid-cols-3 sm:gap-8 lg:mt-12 lg:grid-cols-5 lg:gap-0 lg:divide-x lg:divide-white/10">
                    {STATS.map(stat => (
                        <div
                            key={stat.key}
                            className="flex flex-col items-center justify-center px-3 py-8 md:px-6 md:py-6"
                        >
                            {/* Icon */}
                            <div className="mb-4 text-accent-gold-deep/80 transition-colors duration-500">
                                {stat.icon}
                            </div>

                            {/* Number */}
                            <div
                                dir="ltr"
                                className="font-extrabold text-cream tabular-nums leading-none md-typescale-title-large md:md-typescale-display-small"
                                style={{
                                    fontFeatureSettings: '"lnum", "tnum"',
                                }}
                            >
                                {stat.prefix}
                                <CountUp value={metrics[stat.key]} />
                            </div>

                            {/* Label */}
                            <div className="mt-4 md-typescale-title-small font-extrabold uppercase text-cream/65 sm:md-typescale-title-medium">
                                {stat.label}
                            </div>

                            {/* Caption */}
                            <p className="mt-2 max-w-48 text-pretty md-typescale-label-medium leading-6 text-cream/45">
                                {stat.caption}
                            </p>

                            {/* Small gold underline accent */}
                            <div
                                aria-hidden="true"
                                className="mt-5 h-px w-6 bg-accent-gold-deep/40"
                            />
                        </div>
                    ))}
                </div>

                {/* Bottom phrase */}
                <div className="reveal-item mt-12 flex items-center justify-center gap-3 sm:mt-16">
                    <span className="text-accent-gold-deep/60 md-typescale-title-small">◆</span>
                    <p className="md-typescale-label-large font-extrabold text-cream/55 uppercase">
                        ونواصل بناء أثرٍ يدوم
                    </p>
                    <span className="text-accent-gold-deep/60 md-typescale-title-small">◆</span>
                </div>
            </div>
        </section>
    )
}

/* -------------------- Custom line-art icons -------------------- */

function BookIcon() {
    return (
        <svg
            width="28"
            height="28"
            viewBox="0 0 28 28"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            stroke="currentColor"
            strokeWidth="1.1"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
        >
            <path d="M4 6.5C4 5.67 4.67 5 5.5 5H13v18H5.5C4.67 23 4 22.33 4 21.5V6.5Z" />
            <path d="M24 6.5C24 5.67 23.33 5 22.5 5H15v18h7.5c.83 0 1.5-.67 1.5-1.5V6.5Z" />
            <path d="M6.5 9H11" />
            <path d="M6.5 12.5H11" />
            <path d="M17 9H21.5" />
            <path d="M17 12.5H21.5" />
        </svg>
    )
}

function StudentsIcon() {
    return (
        <svg
            width="30"
            height="28"
            viewBox="0 0 30 28"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            stroke="currentColor"
            strokeWidth="1.1"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
        >
            {/* Center person */}
            <circle cx="15" cy="8" r="3.2" />
            <path d="M9.5 20c0-3 2.46-5.5 5.5-5.5s5.5 2.46 5.5 5.5" />
            {/* Left person */}
            <circle cx="5.5" cy="10" r="2.6" />
            <path d="M1.5 19.5c0-2.4 1.79-4.4 4-4.4" />
            {/* Right person */}
            <circle cx="24.5" cy="10" r="2.6" />
            <path d="M28.5 19.5c0-2.4-1.79-4.4-4-4.4" />
        </svg>
    )
}

function VideoIcon() {
    return (
        <svg
            width="30"
            height="28"
            viewBox="0 0 30 28"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            stroke="currentColor"
            strokeWidth="1.1"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
        >
            {/* Screen */}
            <rect x="3" y="5" width="24" height="18" rx="2.5" />
            {/* Play triangle */}
            <path d="M13 11.5 L19 14 L13 16.5 Z" />
            {/* Stand */}
            <path d="M11 26 H19" />
            <path d="M15 23 V26" />
        </svg>
    )
}

function MapIcon() {
    return (
        <svg
            width="28"
            height="28"
            viewBox="0 0 28 28"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            stroke="currentColor"
            strokeWidth="1.1"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
        >
            {/* Pin body */}
            <path d="M14 25c4-4.5 6-7.6 6-10a6 6 0 1 0-12 0c0 2.4 2 5.5 6 10Z" />
            {/* Pin hole */}
            <circle cx="14" cy="15" r="2.2" />
            {/* Base line */}
            <path d="M8 25h12" />
        </svg>
    )
}

function FollowersIcon() {
    return (
        <svg
            width="30"
            height="28"
            viewBox="0 0 30 28"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            stroke="currentColor"
            strokeWidth="1.1"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
        >
            {/* Person */}
            <circle cx="11" cy="8" r="3.2" />
            <path d="M5.5 20c0-3 2.46-5.5 5.5-5.5s5.5 2.5 5.5 5.5" />
            {/* Heart */}
            <path d="M22.5 21.5c-1.9-1.4-3.5-2.6-3.5-4.3a1.9 1.9 0 0 1 3.5-1 1.9 1.9 0 0 1 3.5 1c0 1.7-1.6 2.9-3.5 4.3Z" />
        </svg>
    )
}
