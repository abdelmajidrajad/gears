'use client'

import { HERO_COPY } from '../config/contact-config'

export function ContactHero() {
    return (
        <section
            aria-label="رأس صفحة اتصل بنا"
            className="relative overflow-hidden page-hero-gradient"
            style={{ minHeight: '340px' }}
        >
            <div
                className="absolute left-[-30px] top-[-20px] opacity-[.16]"
                aria-hidden="true"
            >
                <svg
                    width="380"
                    height="380"
                    viewBox="0 0 100 100"
                    fill="white"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <path d="M10 90C10 40 40 10 90 10C90 60 60 90 10 90Z" />
                </svg>
            </div>

            <div className="relative mx-auto flex max-w-[1200px] flex-col items-start px-6 pb-32 pt-[76px] text-white">
                <span className="hero-eyebrow mb-[18px] inline-block rounded-full border border-white/35 bg-white/16 px-3.5 py-1.5 md-typescale-label-small font-medium">
                    {HERO_COPY.eyebrow}
                </span>

                <h1
                    className="hero-title md-typescale-display-large font-bold"
                    style={{ marginBottom: '12px', maxWidth: '600px', lineHeight: '1.15', letterSpacing: '-0.01em' }}
                >
                    {HERO_COPY.title}
                </h1>

                <p
                    className="hero-sub md-typescale-body-large font-normal"
                    style={{ maxWidth: '480px', lineHeight: '1.7' }}
                >
                    {HERO_COPY.subtitle}
                </p>
            </div>
        </section>
    )
}
