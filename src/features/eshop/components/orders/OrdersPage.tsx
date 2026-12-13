'use client'

import { useRouter } from 'next/navigation'
import { NavBar } from '@/src/features/landing/components/NavBar'
import { useAuthState } from '@/src/features/landing/hooks/useAuthState'
import { CartDrawer } from '../shared/CartDrawer'
import { CartTrigger } from '../shop/CartTrigger'
import { FloatingCartButton } from '../shop/FloatingCartButton'
import { MobileShopNav } from '../shop/MobileShopNav'
import { OrdersPanel } from './OrdersPanel'

/**
 * Standalone orders page. Currently unrouted — `/shop/orders` redirects
 * to `/profile?tab=orders`. Kept as a thin wrapper so future call sites
 * (e.g. a "View your orders" link from the checkout success page) can
 * drop it in without rewriting the body.
 */
export function OrdersPage() {
    const router = useRouter()
    const auth = useAuthState()
    return (
        <main className="min-h-screen bg-surface-page text-ink">
            <NavBar
                auth={auth}
                onEnterApp={() => router.push('/login')}
                trailing={<CartTrigger />}
                forceTransparent={false}
            />
            <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-8 sm:px-6 lg:px-8">
                <OrdersPanel />
            </div>
            <CartDrawer />
            <FloatingCartButton />
            <MobileShopNav />
        </main>
    )
}