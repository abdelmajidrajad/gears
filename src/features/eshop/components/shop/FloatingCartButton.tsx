'use client'

import { ShoppingCart } from 'lucide-react'
import { useEshop } from '../../context/EshopContext'
import { useCartDrawer } from '../../context/CartDrawerContext'

/**
 * Floating Action Button variant of the cart trigger.
 * Anchored bottom-end of the viewport (z-30 sticky/FAB tier).
 * Hidden when the cart is empty — keeps the screen clean for first-time
 * visitors. Once they add an item, the FAB appears and grows the count
 * badge the same way the navbar trigger does.
 */
export function FloatingCartButton() {
    const { cartCount } = useEshop()
    const { toggle } = useCartDrawer()
    const count = cartCount

    if (count === 0) return null

    return (
        <button
            type="button"
            onClick={toggle}
            aria-label={`افتح السلة (${count > 99 ? '99+' : count} عناصر)`}
            data-visual="cart-fab"
            className="fixed bottom-24 end-4 z-30 inline-flex h-14 w-14 items-center justify-center rounded-full bg-accent-green text-brand-indigo shadow-elevation-3 transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring-brand)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-background)] lg:bottom-6 lg:end-6"
        >
            <ShoppingCart size={22} aria-hidden="true" />
            <span
                aria-hidden="true"
                className="absolute -top-1 -end-1 inline-flex min-w-6 items-center justify-center rounded-full bg-accent-gold-deep px-1.5 py-0.5 md-typescale-label-small font-extrabold text-brand-indigo"
            >
                {count > 99 ? '99+' : count}
            </span>
        </button>
    )
}