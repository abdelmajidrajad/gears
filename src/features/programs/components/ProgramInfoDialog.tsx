'use client'

import { useEffect, useRef } from 'react'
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
    X,
    type LucideIcon,
} from 'lucide-react'

import type { ProgramInfoIcon, ProgramInfoSection } from '../types'
import { PROGRAM_INFO_LABELS } from '../labels'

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
    open: boolean
    section: ProgramInfoSection | null
    onClose: () => void
}

export function ProgramInfoDialog({ open, section, onClose }: Props) {
    const closeRef = useRef<HTMLButtonElement>(null)
    const previousFocusRef = useRef<HTMLElement | null>(null)

    useEffect(() => {
        if (open) {
            previousFocusRef.current = document.activeElement as HTMLElement | null
            const id = window.setTimeout(() => closeRef.current?.focus(), 50)
            return () => window.clearTimeout(id)
        }
        if (previousFocusRef.current) {
            previousFocusRef.current.focus()
            previousFocusRef.current = null
        }
        return undefined
    }, [open, section?.id])

    useEffect(() => {
        if (!open) return
        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose()
        }
        document.addEventListener('keydown', onKey)
        const previousOverflow = document.body.style.overflow
        document.body.style.overflow = 'hidden'
        return () => {
            document.removeEventListener('keydown', onKey)
            document.body.style.overflow = previousOverflow
        }
    }, [open, onClose])

    if (!open || !section) return null

    const titleId = `program-info-${section.id}-title`
    const Icon = ICONS[section.icon] ?? BookOpen

    return (
        <div
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/55 p-0 backdrop-blur-sm sm:items-center sm:p-4"
            onClick={(e) => {
                if (e.target === e.currentTarget) onClose()
            }}
        >
            <div className="flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-t-3xl bg-surface-card shadow-2xl sm:rounded-3xl">
                <div className="flex shrink-0 items-start justify-between gap-3 border-b border-divider bg-gradient-to-l from-teal/10 to-surface-card px-5 py-4 sm:px-6">
                    <div className="flex items-center gap-3">
                        <span
                            aria-hidden
                            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-teal text-brand-indigo shadow-sm"
                        >
                            <Icon size={18} aria-hidden />
                        </span>
                        <h2
                            id={titleId}
                            className="md-typescale-body-large font-bold text-ink"
                        >
                            {section.title}
                        </h2>
                    </div>
                    <button
                        ref={closeRef}
                        type="button"
                        onClick={onClose}
                        aria-label={PROGRAM_INFO_LABELS.dialogClose}
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-muted transition-colors hover:bg-surface-card-alt hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring-brand)]"
                    >
                        <X size={16} aria-hidden />
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-6">
                    <SectionContent section={section} />
                </div>
            </div>
        </div>
    )
}

function SectionContent({ section }: { section: ProgramInfoSection }) {
    switch (section.kind) {
        case 'specs':
            return (
                <dl className="divide-y divide-divider overflow-hidden rounded-2xl border border-divider bg-surface-card">
                    {section.rows.map((row) => (
                        <div
                            key={row.label}
                            className="grid grid-cols-1 gap-1 px-4 py-3 sm:grid-cols-[10rem_1fr] sm:gap-4 sm:px-5"
                        >
                            <dt className="md-typescale-label-medium font-bold text-muted">
                                {row.label}
                            </dt>
                            <dd className="md-typescale-body-large font-bold text-ink">{row.value}</dd>
                        </div>
                    ))}
                </dl>
            )
        case 'list':
            return (
                <ul role="list" className="space-y-2.5">
                    {section.items.map((item, i) => (
                        <li
                            key={i}
                            className="flex items-start gap-3 rounded-2xl border border-divider bg-surface-card px-4 py-3 md-typescale-body-large text-ink shadow-sm"
                        >
                            <span
                                aria-hidden
                                className="mt-2 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-teal"
                            />
                            <span className="leading-7">{item}</span>
                        </li>
                    ))}
                </ul>
            )
        case 'table':
            return (
                <div className="overflow-x-auto rounded-2xl border border-divider bg-surface-card">
                    <table className="min-w-full divide-y divide-divider md-typescale-body-large">
                        <thead className="bg-surface-subtle">
                            <tr>
                                {section.columns.map((c) => (
                                    <th
                                        key={c}
                                        scope="col"
                                        className="px-4 py-3 text-start md-typescale-label-medium font-bold uppercase tracking-wide text-muted"
                                    >
                                        {c}
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-divider/60">
                            {section.rows.map((row, ri) => (
                                <tr
                                    key={ri}
                                    className={ri % 2 === 0 ? 'bg-surface-card' : 'bg-surface-subtle/60'}
                                >
                                    {row.map((cell, ci) => (
                                        <td
                                            key={ci}
                                            className="px-4 py-3 align-top text-ink first:font-bold"
                                        >
                                            {cell}
                                        </td>
                                    ))}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )
        case 'levels':
            return (
                <div className="space-y-4">
                    {section.levels.map((lvl, i) => (
                        <article
                            key={i}
                            className="overflow-hidden rounded-2xl border border-divider bg-surface-card shadow-sm"
                        >
                            <header className="border-b border-divider/60 bg-gradient-to-l from-teal/10 to-surface-card px-4 py-3">
                                <h3 className="md-typescale-body-medium font-bold text-ink">
                                    {lvl.name}
                                </h3>
                            </header>
                            <div className="space-y-3 px-4 py-4">
                                {lvl.groups.map((g) => (
                                    <div key={g.label}>
                                        <h4 className="mb-1 md-typescale-label-medium font-bold uppercase tracking-wide text-green-leaf">
                                            {g.label}
                                        </h4>
                                        <ul role="list" className="space-y-1.5">
                                            {g.items.map((item, ii) => (
                                                <li
                                                    key={ii}
                                                    className="flex items-start gap-2 md-typescale-body-large text-ink"
                                                >
                                                    <span
                                                        aria-hidden
                                                        className="mt-2 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-teal"
                                                    />
                                                    <span className="leading-7">{item}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                ))}
                            </div>
                        </article>
                    ))}
                </div>
            )
        case 'series':
            return (
                <div className="space-y-3">
                    {section.entries.map((entry, i) => (
                        <article
                            key={i}
                            className="overflow-hidden rounded-2xl border border-divider bg-surface-card shadow-sm"
                        >
                            <header className="border-b border-divider/60 bg-surface-subtle/70 px-4 py-3">
                                <h3 className="md-typescale-body-medium font-bold text-ink">
                                    {entry.name}
                                </h3>
                            </header>
                            <ul role="list" className="space-y-1.5 px-4 py-3">
                                {entry.items.map((item, ii) => (
                                    <li
                                        key={ii}
                                        className="flex items-start gap-2 md-typescale-body-large text-secondary-gray"
                                    >
                                        <span
                                            aria-hidden
                                            className="mt-2 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-teal"
                                        />
                                        <span className="leading-7">{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </article>
                    ))}
                </div>
            )
        case 'links':
            return (
                <ul role="list" className="grid gap-3 sm:grid-cols-2">
                    {section.links.map((l) => (
                        <li key={l.href}>
                            <a
                                href={l.href}
                                target="_blank"
                                rel="noreferrer"
                                className="group flex items-center justify-between gap-3 rounded-2xl border border-divider bg-surface-card px-4 py-3 md-typescale-body-medium font-bold text-ink shadow-sm transition-colors hover:border-teal/40 hover:bg-teal/10/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring-brand)]"
                            >
                                <span className="inline-flex items-center gap-2">
                                    <LinkIcon
                                        size={14}
                                        aria-hidden
                                        className="text-green-leaf"
                                    />
                                    {l.label}
                                </span>
                                <span
                                    aria-hidden
                                    className="md-typescale-label-medium text-muted transition-colors group-hover:text-green-leaf"
                                >
                                    ↗
                                </span>
                            </a>
                        </li>
                    ))}
                </ul>
            )
    }
}
