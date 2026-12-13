'use client'

import { useState } from 'react'
import {
    BookOpen,
    GraduationCap,
    ListChecks,
    ScrollText,
    Layers,
    BookMarked,
    Sparkles,
    Library,
    CircleDollarSign,
    Users,
    Calendar,
    Target,
    Link as LinkIcon,
    type LucideIcon,
} from 'lucide-react'

import type { ProgramInfoIcon, ProgramInfoSection } from '../types'
import { PROGRAM_INFO_LABELS } from '../labels'
import { ProgramInfoDialog } from './ProgramInfoDialog'

const ICONS: Record<ProgramInfoIcon, LucideIcon> = {
    BookOpen,
    GraduationCap,
    ListChecks,
    ScrollText,
    Layers,
    BookMarked,
    Sparkles,
    Library,
    CircleDollarSign,
    Users,
    Calendar,
    Target,
    Link: LinkIcon,
}

type Props = {
    sections: ProgramInfoSection[] | undefined
}

export function ProgramInfoButtons({ sections }: Props) {
    const [openId, setOpenId] = useState<string | null>(null)

    if (!sections || sections.length === 0) return null

    const openSection = openId
        ? sections.find((s) => s.id === openId) ?? null
        : null

    return (
        <section
            aria-labelledby="program-info-heading"
            className="rounded-3xl border border-divider bg-surface-card p-5 shadow-sm sm:p-6"
        >
            <div className="flex items-center gap-2 pb-4">
                <span
                    aria-hidden
                    className="flex h-7 w-7 items-center justify-center rounded-full bg-teal/10 text-green-leaf"
                >
                    <ListChecks size={14} aria-hidden />
                </span>
                <h2
                    id="program-info-heading"
                    className="md-typescale-body-medium font-bold text-ink"
                >
                    {PROGRAM_INFO_LABELS.infoButtonsHeading}
                </h2>
            </div>

            <ul role="list" className="flex flex-wrap gap-2.5">
                {sections.map((s) => {
                    const Icon = ICONS[s.icon] ?? BookOpen
                    const isOpen = openId === s.id
                    return (
                        <li key={s.id}>
                            <button
                                type="button"
                                onClick={() => setOpenId(s.id)}
                                aria-label={PROGRAM_INFO_LABELS.infoButtonAria(s.title)}
                                aria-haspopup="dialog"
                                aria-expanded={isOpen}
                                className="group inline-flex items-center gap-2 rounded-full border border-divider bg-surface-card px-3.5 py-2 md-typescale-label-medium font-bold text-ink shadow-sm transition-all hover:-translate-y-0.5 hover:border-teal/40 hover:bg-teal/10 hover:text-green-leaf hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring-brand)]"
                            >
                                <span
                                    aria-hidden
                                    className="flex h-6 w-6 items-center justify-center rounded-full bg-teal/10 text-green-leaf transition-colors group-hover:bg-teal group-hover:text-brand-indigo"
                                >
                                    <Icon size={12} aria-hidden />
                                </span>
                                {s.title}
                            </button>
                        </li>
                    )
                })}
            </ul>

            <ProgramInfoDialog
                open={openSection !== null}
                section={openSection}
                onClose={() => setOpenId(null)}
            />
        </section>
    )
}
