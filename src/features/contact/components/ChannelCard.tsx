'use client'

import type { LucideIcon } from 'lucide-react'

interface ChannelCardProps {
    icon: LucideIcon
    label: string
    value: string
    href: string | null
    description?: string
    className?: string
}

export function ChannelCard({ icon: Icon, label, value, href, description, className }: ChannelCardProps) {
    const inner = (
        <>
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-brand-primary/12">
                <Icon size={20} aria-hidden="true" className="text-brand-primary" />
            </div>
            <p className="mb-0.5 md-typescale-label-large font-bold text-secondary-gray">
                {label}
            </p>
            <p className="md-typescale-body-medium font-medium text-ink">{value}</p>
            {description && (
                <p className="mt-1 md-typescale-label-small text-muted">{description}</p>
            )}
        </>
    )

    const baseClass = `flex flex-col rounded-2xl border border-divider bg-surface-card p-5 ${
        className ?? ''
    }`

    if (href) {
        return (
            <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className={`lift-card group transition hover:border-brand-primary/40 ${baseClass}`}
            >
                {inner}
            </a>
        )
    }

    return <div className={baseClass}>{inner}</div>
}
