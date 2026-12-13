'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { CheckCircle2 } from 'lucide-react'
import { NavBar } from '@/src/features/landing/components/NavBar'
import { useAuthState } from '@/src/features/landing/hooks/useAuthState'
import { ButtonLink } from '@/src/components/Button'
import { useEshop } from '../../context/EshopContext'
import { useCartDrawer } from '../../context/CartDrawerContext'
import { useOrders } from '../../hooks/useOrders'
import { SHIPPING_FEE, FREE_SHIPPING_THRESHOLD } from '../../lib/format'
import { CartDrawer } from '../shared/CartDrawer'
import { CartTrigger } from '../shop/CartTrigger'
import { FloatingCartButton } from '../shop/FloatingCartButton'
import { MobileShopNav } from '../shop/MobileShopNav'
import { DeliveryForm } from './DeliveryForm'
import { OrderSummary } from './OrderSummary'

export function CheckoutPage() {
    const router = useRouter()
    const auth = useAuthState()
    const { cart, cartTotal, clearCart } = useEshop()
    const { close } = useCartDrawer()
    const { submitOrder } = useOrders()
    const [submitting, setSubmitting] = useState(false)
    const [orderId, setOrderId] = useState<string | null>(null)

    if (orderId) {
        return (
            <main className="min-h-screen bg-surface-page text-ink">
                <div className="mx-auto flex max-w-xl flex-col items-center gap-4 px-4 py-20 text-center sm:px-6">
                    <CheckCircle2
                        size={64}
                        aria-hidden="true"
                        className="text-accent-green"
                    />
                    <h1 className="md-typescale-headline-medium font-extrabold text-ink">
                        تم استلام طلبك
                    </h1>
                    <p className="md-typescale-body-large text-secondary">
                        رقم الطلب: <span className="font-bold">{orderId}</span>
                    </p>
                    <p className="md-typescale-body-medium text-muted">
                        سيتم التواصل معك قريبًا لتأكيد التوصيل.
                    </p>
                    <div className="mt-2 flex flex-col items-center gap-2 sm:flex-row">
                        <ButtonLink href="/shop/orders" tone="primary">
                            عرض طلباتي
                        </ButtonLink>
                        <ButtonLink href="/shop" tone="neutral" variant="text">
                            متابعة التسوق
                        </ButtonLink>
                    </div>
                </div>
            </main>
        )
    }

    if (cart.length === 0) {
        return (
            <main className="min-h-screen bg-surface-page text-ink">
                <div className="mx-auto flex max-w-xl flex-col items-center gap-4 px-4 py-20 text-center sm:px-6">
                    <h1 className="md-typescale-headline-medium font-extrabold text-ink">
                        السلة فارغة
                    </h1>
                    <p className="md-typescale-body-medium text-muted">
                        أضف منتجات إلى السلة قبل إتمام الطلب.
                    </p>
                    <ButtonLink href="/shop" tone="primary">
                        تصفّح المتجر
                    </ButtonLink>
                </div>
            </main>
        )
    }

    const handleSubmit = (payload: {
        clientName: string
        phone: string
        telegramUsername?: string
        city: string
        address: string
        notes?: string
    }) => {
        setSubmitting(true)
        const shipping =
            cartTotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE
        const items = cart.map((c) => ({
            id: c.id,
            title: c.titleAr,
            qty: c.qty,
            price: c.price,
        }))
        const order = submitOrder({
            ...payload,
            items,
            total: cartTotal + shipping,
        })
        clearCart()
        close()
        setSubmitting(false)
        setOrderId(order.id)
    }

    return (
        <main className="min-h-screen bg-surface-page text-ink">
            <NavBar
                auth={auth}
                onEnterApp={() => router.push('/login')}
                trailing={<CartTrigger />}
                forceTransparent={false}
            />
            <div className="pt-[var(--nav-h)]">
                <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1fr_400px] lg:px-8">
                    <div className="rounded-2xl border border-divider bg-surface-card p-5 shadow-elevation-1 sm:p-6">
                        <h1 className="mb-6 md-typescale-headline-small font-extrabold text-ink">
                            إتمام الطلب
                        </h1>
                        <DeliveryForm
                            onSubmit={handleSubmit}
                            submitting={submitting}
                        />
                    </div>
                    <OrderSummary cart={cart} cartTotal={cartTotal} />
                </div>
            </div>
            <CartDrawer />
            <FloatingCartButton />
            <MobileShopNav />
        </main>
    )
}