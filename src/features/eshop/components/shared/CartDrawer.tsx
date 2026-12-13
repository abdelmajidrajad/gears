'use client'

import { useEffect } from 'react'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import {
    ChevronLeft,
    Plus,
    Minus,
    ShoppingBag,
    Trash2,
    X,
} from 'lucide-react'
import { Button, ButtonLink } from '@/src/components/Button'
import { useCartDrawer } from '../../context/CartDrawerContext'
import { useEshop } from '../../context/EshopContext'
import {
    FREE_SHIPPING_THRESHOLD,
    SHIPPING_FEE,
    formatPrice,
} from '../../lib/format'

function CartLineImage({ src, alt }: { src: string; alt: string }) {
    const hasRemote = src.startsWith('http')
    if (hasRemote) {
        return (
            <div className="relative aspect-square w-14 shrink-0 overflow-hidden rounded-md bg-ink/5">
                <Image
                    src={src}
                    alt={alt}
                    width={56}
                    height={56}
                    className="h-full w-full object-cover"
                    onError={(e) => {
                        ;(e.currentTarget as HTMLImageElement).style.display = 'none'
                    }}
                />
            </div>
        )
    }
    return (
        <div className="flex aspect-square w-14 shrink-0 items-center justify-center rounded-md bg-ink/5 text-muted">
            <ShoppingBag size={20} aria-hidden="true" />
        </div>
    )
}

export function CartDrawer() {
    const { isOpen, close } = useCartDrawer()
    const {
        cart,
        cartTotal,
        updateQty,
        removeFromCart,
    } = useEshop()
    const pathname = usePathname()

    useEffect(() => {
        close()
    }, [pathname, close])

    useEffect(() => {
        if (!isOpen) return
        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') close()
        }
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
    }, [isOpen, close])

    if (!isOpen) return null

    const shipping = cartTotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE
    const total = cartTotal + shipping

    return (
        <div
            className="fixed inset-0 z-50"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-drawer-title"
            data-visual="cart-drawer"
        >
            <button
                type="button"
                aria-label="إغلاق السلة"
                onClick={close}
                className="absolute inset-0 cursor-default bg-ink/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring-brand)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-background)]"
            />
            <aside className="absolute inset-y-0 start-0 flex h-full w-full max-w-md flex-col bg-surface-card shadow-elevation-4">
                <header className="flex items-center justify-between gap-2 border-b border-divider px-5 py-4">
                    <h2
                        id="cart-drawer-title"
                        className="md-typescale-title-large font-bold text-ink"
                    >
                        سلة المشتريات
                    </h2>
                    <Button
                        variant="text"
                        tone="neutral"
                        size="sm"
                        aria-label="إغلاق"
                        onClick={close}
                        icon={X}
                    />
                </header>

                {cart.length === 0 ? (
                    <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
                        <ShoppingBag
                            size={44}
                            aria-hidden="true"
                            className="text-muted"
                        />
                        <p className="md-typescale-title-medium font-bold text-ink">
                            السلة فارغة
                        </p>
                        <p className="md-typescale-body-medium text-muted">
                            ابدأ بإضافة بعض الكتب أو الأطقم من المتجر.
                        </p>
                        <ButtonLink href="/shop" tone="primary" onClick={close}>
                            تصفّح المتجر
                        </ButtonLink>
                    </div>
                ) : (
                    <>
                        <ul className="flex-1 overflow-y-auto px-5 py-4">
                            {cart.map((item) => (
                                <li
                                    key={item.id}
                                    className="flex items-start gap-3 border-b border-divider py-3 last:border-b-0"
                                >
                                    <CartLineImage src={item.image} alt={item.titleAr} />
                                    <div className="flex flex-1 flex-col gap-2">
                                        <p className="md-typescale-title-medium font-bold text-ink line-clamp-2">
                                            {item.titleAr}
                                        </p>
                                        <div className="flex items-center justify-between gap-2">
                                            <div className="flex items-center gap-1">
                                                <Button
                                                    variant="text"
                                                    tone="neutral"
                                                    size="sm"
                                                    aria-label={`إنقاص ${item.titleAr}`}
                                                    icon={Minus}
                                                    onClick={() =>
                                                        updateQty(item.id, item.qty - 1)
                                                    }
                                                />
                                                <span
                                                    className="min-w-6 text-center md-typescale-label-medium font-bold text-ink"
                                                    aria-live="polite"
                                                >
                                                    {item.qty}
                                                </span>
                                                <Button
                                                    variant="text"
                                                    tone="neutral"
                                                    size="sm"
                                                    aria-label={`زيادة ${item.titleAr}`}
                                                    icon={Plus}
                                                    onClick={() =>
                                                        updateQty(item.id, item.qty + 1)
                                                    }
                                                />
                                            </div>
                                            <Button
                                                variant="text"
                                                tone="neutral"
                                                size="sm"
                                                aria-label={`حذف ${item.titleAr} من السلة`}
                                                icon={Trash2}
                                                onClick={() => removeFromCart(item.id)}
                                            />
                                        </div>
                                        <p className="md-typescale-body-medium font-extrabold text-ink">
                                            {formatPrice(item.price * item.qty)}
                                        </p>
                                    </div>
                                </li>
                            ))}
                        </ul>

                        <footer className="border-t border-divider px-5 py-4">
                            <dl className="flex flex-col gap-2">
                                <div className="flex items-center justify-between">
                                    <dt className="md-typescale-body-medium text-secondary">
                                        المجموع الفرعي
                                    </dt>
                                    <dd className="md-typescale-body-medium font-bold text-ink">
                                        {formatPrice(cartTotal)}
                                    </dd>
                                </div>
                                <div className="flex items-center justify-between">
                                    <dt className="md-typescale-body-medium text-secondary">
                                        الشحن
                                    </dt>
                                    <dd className="md-typescale-body-medium font-bold text-ink">
                                        {shipping === 0
                                            ? 'شحن مجاني'
                                            : formatPrice(shipping)}
                                    </dd>
                                </div>
                                <div className="mt-1 flex items-center justify-between border-t border-divider pt-2">
                                    <dt className="md-typescale-title-medium font-bold text-ink">
                                        الإجمالي
                                    </dt>
                                    <dd className="md-typescale-title-medium font-extrabold text-ink">
                                        {formatPrice(total)}
                                    </dd>
                                </div>
                            </dl>
                            <ButtonLink
                                href="/shop/checkout"
                                tone="primary"
                                fullWidth
                                onClick={close}
                                className="mt-4"
                            >
                                <span className="inline-flex items-center gap-2">
                                    <ChevronLeft size={16} aria-hidden="true" />
                                    إتمام الطلب
                                </span>
                            </ButtonLink>
                        </footer>
                    </>
                )}
            </aside>
        </div>
    )
}