'use client'

import { useState } from 'react'
import Image, { type StaticImageData } from 'next/image'
import Link from 'next/link'
import gherasLogo from '@/src/public/gheras-logo.png'
import {
    ACADEMY_NAME,
    ACADEMY_TAGLINE,
    SUPERVISOR_NAME,
    SUPERVISOR_SUMMARY,
} from '@/src/lib/academy'
import ibrahimAlTaweel from '@/src/public/ibrahimAlTaweel.webp'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

type Badge = { text: string; tone: 'navy' | 'green' }

type Slide = {
    id: string
    image: { src: StaticImageData; alt: string; contain?: boolean }
    badges: readonly Badge[]
    body: string
    quoted: boolean
    cta: { label: string; href: string }
}

const SLIDES: readonly Slide[] = [
    {
        id: 'academy',
        image: { src: gherasLogo, alt: 'أكاديمية غراس العلم', contain: true },
        badges: [
            { text: ACADEMY_NAME, tone: 'green' },
            { text: ACADEMY_TAGLINE, tone: 'green' },
        ],
        body: 'وما هذا المشروع إلَّا لبنة نضعها في بناء هذه الأمَّة، مع اعترافنا بقلَّة البضاعة وعظم الأمانة، لكنَّنا نطمع من ربِّنا الكريم أن يبارك فيها، وأن يتولَّاها بحفظه وتوفيقه وتسديده، فهو المؤمَّل في الآخرة والأولى.',
        quoted: true,
        cta: { label: 'اكتشف الأكاديمية', href: '/about-us' },
    },
    {
        id: 'sheikh',
        image: { src: ibrahimAlTaweel, alt: 'فضيلة الشيخ د. إبراهيم رفيق الطويل' },
        badges: [
            { text: SUPERVISOR_NAME, tone: 'navy' },
            { text: 'دكتوراه في الفقه وأصوله', tone: 'navy' },
            { text: 'المشرف العام على أكاديميَّة غراس العلم', tone: 'green' },
        ],
        body: SUPERVISOR_SUMMARY,
        quoted: false,
        cta: { label: 'اقرأ المزيد', href: '/about-us' },
    },
]

function CommendationCard({ slide }: { slide: Slide }) {
    const navyBadges = slide.badges.filter(b => b.tone === 'navy')
    const greenBadges = slide.badges.filter(b => b.tone === 'green')

    return (
        <article className="relative w-1/2 shrink-0">
            <div className="relative mx-4 my-4 overflow-hidden rounded-[2.25rem] bg-gradient-to-br from-[#f4f6f5] via-[#eef3f0] to-[#e6ede9] p-7 shadow-[0_30px_80px_-30px_rgba(15,23,42,0.25)] ring-1 ring-slate-200/70 sm:mx-6 sm:my-6 sm:p-10 lg:mx-10 lg:my-8 lg:p-14">
                {/* Soft green corner accent — top-end */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -end-24 -top-24 h-64 w-64 rounded-full bg-[#48a942]/10 blur-3xl"
                />
                {/* Soft teal accent — bottom-start */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-32 -start-20 h-72 w-72 rounded-full bg-[#0f766e]/10 blur-3xl"
                />

                <div className="relative flex flex-col items-center gap-8 md:flex-row md:items-start md:gap-10 lg:gap-14">
                    {/* Portrait slot — circular wrapper with a solid green border */}
                    <div className="shrink-0">
                        <div className="rounded-full border-[3px] border-[#48a942] p-2 shadow-xl shadow-[#48a942]/15">
                            <Image
                                src={slide.image.src}
                                alt={slide.image.alt}
                                width={256}
                                height={256}
                                className={`h-44 w-44 rounded-full ring-2 ring-white sm:h-56 sm:w-56 lg:h-64 lg:w-64 ${
                                    slide.image.contain ? 'bg-white object-contain' : 'object-cover'
                                }`}
                                priority={false}
                            />
                        </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1 text-center md:text-start">
                        <div className="flex flex-wrap items-center justify-center gap-3 md:justify-start">
                            {navyBadges.length > 0 && (
                                <span className="inline-flex items-center rounded-full bg-[#1e3a5f] px-4 py-2.5 text-sm font-semibold leading-none text-white shadow-md sm:text-base lg:text-lg">
                                    {navyBadges[0].text}
                                    {navyBadges.length > 1 && (
                                        <>
                                            <span
                                                aria-hidden="true"
                                                className="mx-3 inline-block h-4 w-px bg-white/30"
                                            />
                                            <span className="font-medium text-white/90">
                                                {navyBadges[1].text}
                                            </span>
                                        </>
                                    )}
                                </span>
                            )}
                            {greenBadges.map(badge => (
                                <span
                                    key={badge.text}
                                    className="inline-flex items-center rounded-full bg-[#48a942]/10 px-4 py-2.5 text-sm font-semibold leading-none text-[#3d9138] ring-1 ring-inset ring-[#48a942]/30 sm:text-base lg:text-lg"
                                >
                                    {badge.text}
                                </span>
                            ))}
                        </div>

                        {slide.quoted ? (
                            <blockquote className="mt-7 text-lg font-semibold leading-9 text-slate-800 sm:text-xl sm:leading-10 lg:text-[1.7rem] lg:leading-[2.05]">
                                <span
                                    aria-hidden="true"
                                    className="me-1 font-serif text-3xl leading-none text-[#48a942]/70 lg:text-4xl"
                                >
                                    &ldquo;
                                </span>
                                {slide.body}
                                <span
                                    aria-hidden="true"
                                    className="ms-1 font-serif text-3xl leading-none text-[#48a942]/70 lg:text-4xl"
                                >
                                    &rdquo;
                                </span>
                            </blockquote>
                        ) : (
                            <p className="mt-7 text-lg font-semibold leading-9 text-slate-800 sm:text-xl sm:leading-10 lg:text-[1.7rem] lg:leading-[2.05]">
                                {slide.body}
                            </p>
                        )}

                        <div className="mt-8 flex justify-center md:justify-start">
                            <Link
                                href={slide.cta.href}
                                className="inline-flex items-center gap-2.5 rounded-2xl bg-[#48a942] px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-[#48a942]/30 transition hover:bg-[#3d9138] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#48a942]/40"
                            >
                                {slide.cta.label}
                                <svg
                                    width="16"
                                    height="16"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2.5"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    aria-hidden="true"
                                >
                                    <path d="M19 12H5M12 19l-7-7 7-7" />
                                </svg>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </article>
    )
}

export function CommendationPager() {
    const [active, setActive] = useState(0)
    const reducedMotion = usePrefersReducedMotion()

    return (
        <section
            aria-roledescription="مقتطفات"
            aria-label="مقتطفات من الملف التّعريفيّ"
            className="mx-auto w-full max-w-[88rem] px-4 py-12 sm:px-6 sm:py-16 lg:px-10 lg:py-20"
        >
            <div role="region" aria-live="polite" className="overflow-hidden">
                <div
                    className={`flex w-[200%] ${reducedMotion ? '' : 'transition-transform duration-500 ease-out'}`}
                    style={{ transform: `translateX(${active * 50}%)` }}
                >
                    {SLIDES.map(slide => (
                        <CommendationCard key={slide.id} slide={slide} />
                    ))}
                </div>
            </div>

            <div
                role="tablist"
                aria-label="اختر مقتطفًا"
                className="mt-2 flex items-center justify-center gap-3"
            >
                {SLIDES.map((slide, i) => (
                    <button
                        key={slide.id}
                        type="button"
                        role="tab"
                        aria-selected={active === i}
                        aria-label={`الانتقال إلى ${i === 0 ? 'مقتطف الأكاديمية' : 'مقتطف المشرف العام'}`}
                        onClick={() => setActive(i)}
                        className={`h-3 rounded-full transition-all duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#48a942]/40 ${
                            active === i
                                ? 'w-8 bg-[#48a942]'
                                : 'w-3 bg-slate-300 hover:bg-slate-400'
                        }`}
                    />
                ))}
            </div>
        </section>
    )
}
