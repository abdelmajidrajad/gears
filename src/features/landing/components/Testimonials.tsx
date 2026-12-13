'use client'

import { Quote } from 'lucide-react'
import { TESTIMONIALS } from '../data/Testimonials'
import { SectionHeader } from './SectionHeader'

export function Testimonials() {
    if (TESTIMONIALS.length === 0) return null

    return (
        <section id="testimonials" className="bg-surface-page py-14 sm:py-20">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <SectionHeader
                    eyebrow="آراء الطلاب"
                    title="قصص نجاح حقيقية"
                    subtitle="ما يقوله طلابنا عن رحلتهم في الأكاديمية."
                    align="center"
                />

                <div className="mt-10 flex overflow-x-auto snap-x snap-mandatory gap-4 pb-4 md:grid md:grid-cols-2 lg:grid-cols-4 md:overflow-visible md:pb-0">
                    {TESTIMONIALS.map((t) => (
                        <figure
                            key={t.id}
                            className="snap-center min-w-[85vw] md:min-w-0 flex-shrink-0 relative flex h-full flex-col gap-4 rounded-[15px] border border-divider bg-surface-card-alt p-5 shadow-elevation-2"
                        >
                            <Quote
                                aria-hidden="true"
                                size={28}
                                className="text-ink/25"
                            />
                            <blockquote className="flex-1 font-extrabold md-typescale-label-large leading-7 text-secondary-gray">
                                {t.quoteAr}
                            </blockquote>
                            <figcaption className="flex items-center gap-3 border-t border-divider pt-4">
                                <div
                                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[20em] md-typescale-body-medium font-extrabold text-white"
                                    style={{ background: `linear-gradient(135deg, ${t.avatarGradient[0]}, ${t.avatarGradient[1]})` }}
                                    aria-hidden="true"
                                >
                                    {t.name.charAt(0)}
                                </div>
                                <div className="min-w-0">
                                    <div className="truncate md-typescale-label-large font-extrabold text-ink">{t.name}</div>
                                    <div className="truncate md-typescale-label-small text-muted">{t.courseTitleAr}</div>
                                </div>
                            </figcaption>
                        </figure>
                    ))}
                </div>
            </div>
        </section>
    )
}