'use client'

import { ShoppingCart, Store, ClipboardList } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/src/components/Button'
import { useEshop } from '../../context/EshopContext'
import { useCartDrawer } from '../../context/CartDrawerContext'

type Tab = {
    label: string
    href?: string
    action?: 'cart'
    icon: typeof Store
}

const TABS: Tab[] = [
    { label: 'المتجر', href: '/shop', icon: Store },
    { label: 'طلباتي', href: '/profile?tab=orders', icon: ClipboardList },
    { label: 'السلة', action: 'cart', icon: ShoppingCart },
]

/**
 * Mobile-only bottom tab bar. Mirrors the e-commerce mobile pattern:
 * - "المتجر" → catalog
 * - "طلباتي" → orders
 * - "السلة" → opens the drawer with a count badge
 *
 * Sits at z-30 (sticky/FAB tier) above page content but below modals
 * (z-50). Hidden on lg+ where the navbar takes over.
 */
export function MobileShopNav() {
    const pathname = usePathname()
    const { cartCount } = useEshop()
    const { open } = useCartDrawer()
    const count = cartCount

    return (
        <nav
            aria-label="تنقل المتجر"
            data-visual="mobile-shop-nav"
            className="fixed inset-x-0 bottom-0 z-30 border-t border-divider bg-surface-card/95 shadow-elevation-3 backdrop-blur pb-[env(safe-area-inset-bottom)] lg:hidden"
        >
            <ul className="mx-auto flex max-w-7xl items-stretch justify-around">
                {TABS.map((tab) => {
                    const Icon = tab.icon
                    const isActive =
                        tab.href === '/profile?tab=orders'
                            ? pathname === '/profile'
                            : tab.href !== undefined &&
                              (pathname === tab.href ||
                                  (tab.href !== '/shop' &&
                                      pathname.startsWith(tab.href)))

                    if (tab.action === 'cart') {
                        return (
                            <li key={tab.label} className="flex-1">
                                <button
                                    type="button"
                                    onClick={open}
                                    aria-label={
                                        count > 0
                                            ? `افتح السلة (${count} عناصر)`
                                            : 'افتح السلة'
                                    }
                                    className="relative flex w-full flex-col items-center justify-center gap-1 py-2.5 text-muted transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring-brand)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-background)]"
                                >
                                    <Icon size={20} aria-hidden="true" />
                                    <span className="md-typescale-label-small font-bold">
                                        {tab.label}
                                    </span>
                                    {count > 0 && (
                                        <span
                                            aria-hidden="true"
                                            className="absolute top-1 end-3 inline-flex min-w-5 items-center justify-center rounded-full bg-accent-gold-deep px-1.5 py-0.5 md-typescale-label-small font-extrabold text-brand-indigo"
                                        >
                                            {count > 99 ? '99+' : count}
                                        </span>
                                    )}
                                </button>
                            </li>
                        )
                    }

                    return (
                        <li key={tab.label} className="flex-1">
                            <Link
                                href={tab.href ?? '#'}
                                aria-current={isActive ? 'page' : undefined}
                                className={cn(
                                    'flex w-full flex-col items-center justify-center gap-1 py-2.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring-brand)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-background)]',
                                    isActive
                                        ? 'text-accent-green'
                                        : 'text-muted hover:text-ink',
                                )}
                            >
                                <Icon size={20} aria-hidden="true" />
                                <span className="md-typescale-label-small font-bold">
                                    {tab.label}
                                </span>
                            </Link>
                        </li>
                    )
                })}
            </ul>
        </nav>
    )
}

/** Unused-but-exported so future tabs can reuse the type. */
export type { Tab as MobileShopNavTab }