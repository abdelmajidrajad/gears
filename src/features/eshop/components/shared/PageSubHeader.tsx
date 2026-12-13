'use client'

import type { ReactNode } from 'react'
import { ChevronRight } from 'lucide-react'
import { CartTrigger } from '../shop/CartTrigger'

type Props = {
    title: string
    backHref?: string
    backLabel?: string
    /** Optional right-side cluster (rendered before the cart trigger). */
    right?: ReactNode
}

/**
 * Sticky sub-header rendered below the shared NavBar on long eshop pages
 * (product detail, orders). Provides a contextual back affordance and a
 * secondary cart trigger for users who scrolled past the navbar trigger.
 *
 * z-30 sticky/FAB tier; offset sits at top-[var(--nav-h)] so it sits flush
 * under the navbar.
 */
export function PageSubHeader({ title, backHref, backLabel, right }: Props) {
    return (
        <div
            data-visual="page-sub-header"
            className="sticky top-[var(--nav-h)] z-30 border-b border-divider bg-surface-card/95 backdrop-blur supports-backdrop-filter:bg-surface-card/80"
        >
            <div className="mx-auto flex h-12 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
                <div className="flex min-w-0 items-center gap-2">
                    {backHref && (
                        <a
                            href={backHref}
                            className="inline-flex shrink-0 items-center gap-1 rounded-md px-2 py-1 md-typescale-label-medium font-bold text-secondary transition-colors hover:bg-surface-subtle hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring-brand)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-background)]"
                        >
                            <ChevronRight size={14} aria-hidden="true" />
                            <span>{backLabel ?? 'رجوع'}</span>
                        </a>
                    )}
                    <span className="truncate md-typescale-title-medium font-bold text-ink">
                        {title}
                    </span>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                    {right}
                    <CartTrigger />
                </div>
            </div>
        </div>
    )
}