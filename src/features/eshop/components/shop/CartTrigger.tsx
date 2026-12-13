'use client'

import { ShoppingCart } from 'lucide-react'
import { useEshop } from '../../context/EshopContext'
import { useCartDrawer } from '../../context/CartDrawerContext'

export function CartTrigger() {
    const { cartCount } = useEshop()
    const { toggle, open } = useCartDrawer()
    const count = cartCount

    return (
        <button
            type="button"
            onClick={() => (count > 0 ? toggle() : open())}
            aria-label={count > 0 ? `عرض السلة (${count} عناصر)` : 'افتح السلة'}
            className="relative inline-flex h-9 w-9 items-center justify-center rounded-full border border-divider bg-surface-card text-secondary transition-colors hover:bg-surface-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring-brand)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-background)]"
        >
            <ShoppingCart size={18} aria-hidden="true" />
            {count > 0 && (
                <span
                    aria-hidden="true"
                    className="absolute -top-1 -end-1 inline-flex min-w-5 items-center justify-center rounded-full bg-accent-gold-deep px-1.5 py-0.5 md-typescale-label-small font-extrabold text-brand-indigo"
                >
                    {count > 99 ? '99+' : count}
                </span>
            )}
        </button>
    )
}
