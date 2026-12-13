import { memo } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, ArrowUpRight, Clock, Sparkles, Star, Users } from 'lucide-react'
import type { Program } from '../types'
import { STATUS_BADGE_META, STATUS_LABELS } from '../labels'
import { PROGRAM_CATEGORIES } from '../data/categories'

type Props = {
    program: Program
}

const CTA_LABEL: Record<Program['status'], string> = {
    enrollable: 'استعرض الدروس',
    followable: 'استعرض الدروس',
    upcoming: 'استعرض الدروس',
}

const CTA_CLASS: Record<Program['status'], string> = {
    enrollable:
        'bg-accent-green text-brand-indigo hover:bg-accent-green-hover shadow-elevation-2',
    followable:
        'bg-surface-card text-ink border border-ink/20 hover:border-ink/50 hover:bg-ink/5',
    upcoming:
        'bg-brand-indigo text-white hover:bg-brand-indigo/90',
}

function ProgramCardBase({ program }: Props) {
    const [a, b] = program.thumb
    const badge = STATUS_BADGE_META[program.status]
    const label = STATUS_LABELS[program.status]
    const ctaLabel = CTA_LABEL[program.status]
    const ctaClass = CTA_CLASS[program.status]
    const titleId = `program-${program.slug}-title`
    const isFollowable = program.status === 'followable'
    const categoryName =
        PROGRAM_CATEGORIES.find((c) => c.id === program.categoryId)?.nameAr ?? null

    return (
        <Link
            href={`/programs/${program.slug}`}
            aria-label={`${ctaLabel} في برنامج ${program.titleAr}`}
            className="lift-card group relative flex h-full flex-col overflow-hidden rounded-[15px] border border-divider bg-surface-card-alt shadow-elevation-2 hover:border-ink/50 hover:shadow-elevation-2 scroll-mt-32 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring-brand)]"
        >
            <article
                id={`program-${program.slug}`}
                aria-labelledby={titleId}
                className="flex h-full flex-col"
            >
                {/* Magazine cover photo */}
                <div
                    className="relative aspect-[5/4] overflow-hidden"
                    style={{ background: `linear-gradient(135deg, ${a}, ${b})` }}
                >
                    <Image
                        src={program.image}
                        alt={program.imageAlt}
                        fill
                        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                    />

                    {/* Bottom gradient for legibility */}
                    <div
                        aria-hidden
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/55 via-black/15 to-transparent"
                    />

                    {/* Top accent ribbon — featured */}
                    {program.featured && (
                        <div className="absolute start-0 top-4 flex items-center gap-1.5 rounded-e-full bg-amber-400/95 px-3 py-1 md-typescale-label-medium font-bold text-amber-950 shadow-md">
                            <Sparkles size={11} />
                            مميزة
                        </div>
                    )}

                    {/* Status badge — floating glass */}
                    <div className="absolute bottom-3 end-3 flex items-center gap-1.5">
                        <span className="relative inline-flex items-center">
                            {program.status === 'enrollable' && (
                                <span className="absolute -end-1 -top-1 flex h-2.5 w-2.5">
                                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300 opacity-75" />
                                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
                                </span>
                            )}
                            <span
                                aria-label={label.aria}
                                className={`badge-pop inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 md-typescale-label-medium font-bold shadow-md backdrop-blur ${badge.classes}`}
                            >
                                <span className={`h-1.5 w-1.5 rounded-full ${badge.dot}`} />
                                {label.short}
                            </span>
                        </span>
                    </div>

                    {/* Category tag — bottom left */}
                    {categoryName && (
                        <span className="absolute bottom-3 start-3 rounded-full bg-surface-card/90 px-2.5 py-1 md-typescale-label-medium font-bold text-ink shadow-sm backdrop-blur">
                            {categoryName}
                        </span>
                    )}
                </div>

                {/* Editorial content panel */}
                <div className="relative flex flex-1 flex-col gap-3 p-6">
                    {/* Editorial number / vol marker */}
                    <div className="flex items-center justify-between md-typescale-label-small text-muted">
                        <span className="font-mono">
                            №{String(parseInt(program.id.replace('prog-', ''), 10)).padStart(2, '0')}
                        </span>
                        <span aria-hidden className="h-px flex-1 bg-ink/10" />
                        <span>غراس</span>
                    </div>

                    <div>
                        <h3
                            id={titleId}
                            className="line-clamp-2 md-typescale-body-large font-extrabold text-ink transition-colors duration-300 group-hover:text-green-leaf"
                        >
                            {program.titleAr}
                        </h3>
                        <p className="mt-2 line-clamp-2 md-typescale-body-medium leading-6 text-muted">
                            {program.descriptionAr}
                        </p>
                    </div>

                    {/* Meta strip */}
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 md-typescale-label-medium text-secondary-gray">
                        <span className="inline-flex items-center gap-1">
                            <Users size={12} className="text-muted" />
                            <span className="font-bold tabular-nums text-ink">
                                {program.studentsCount.toLocaleString('ar-EG-u-nu-latn')}
                            </span>
                            متابعاً
                        </span>
                        {typeof program.rating === 'number' && (
                            <span className="inline-flex items-center gap-1">
                                <Star size={12} className="fill-amber-400 text-amber-400" />
                                <span className="font-bold tabular-nums text-ink">
                                    {program.rating.toFixed(1)}
                                </span>
                            </span>
                        )}
                        {typeof program.durationWeeks === 'number' && (
                            <span className="inline-flex items-center gap-1">
                                <Clock size={12} className="text-muted" />
                                {program.durationWeeks} أسابيع
                            </span>
                        )}
                    </div>

                    {/* Instructor — editorial byline */}
                    <p className="md-typescale-label-medium text-muted">بقلم: {program.instructorAr}</p>

                    {/* CTA — full-width editorial button (visual only — wrapped by Link) */}
                    <div className="mt-auto pt-3">
                        <span
                            aria-hidden
                            className={`group/cta relative inline-flex w-full items-center justify-center gap-1.5 overflow-hidden rounded-full px-4 py-2.5 md-typescale-body-medium font-bold transition-all duration-300 ${ctaClass}`}
                        >
                            {!isFollowable && (
                                <span
                                    aria-hidden
                                    className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 group-hover/cta:translate-x-full"
                                />
                            )}
                            <span className="relative">{ctaLabel}</span>
                            {isFollowable ? (
                                <ArrowUpRight
                                    size={14}
                                    className="relative transition-transform duration-300 group-hover/cta:-translate-x-0.5 group-hover/cta:-translate-y-0.5"
                                />
                            ) : (
                                <ArrowLeft
                                    size={14}
                                    className="relative transition-transform duration-300 group-hover/cta:-translate-x-1"
                                />
                            )}
                        </span>
                    </div>
                </div>
            </article>
        </Link>
    )
}

export const ProgramCard = memo(ProgramCardBase)