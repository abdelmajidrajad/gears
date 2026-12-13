'use client'

import Image from 'next/image'
import { ShoppingBag } from 'lucide-react'
import {
    FREE_SHIPPING_THRESHOLD,
    SHIPPING_FEE,
    formatPrice,
} from '../../lib/format'
import type { CartItem } from '../../types'

function Thumbnail({ src, alt }: { src: string; alt: string }) {
    return (
        <div className="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-md bg-ink/5 text-muted">
            <Image
                src={src}
                alt={alt}
                width={48}
                height={48}
                className="h-full w-full object-cover"
                onError={(e) => {
                    ;(e.currentTarget as HTMLImageElement).style.display = 'none'
                }}
            />
            <ShoppingBag
                size={16}
                aria-hidden="true"
                className="absolute"
            />
        </div>
    )
}

type Props = {
    cart: CartItem[]
    cartTotal: number
}

export function OrderSummary({ cart, cartTotal }: Props) {
    const shipping = cartTotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE
    const total = cartTotal + shipping

    return (
        <aside
            data-visual="checkout-summary"
            className="flex flex-col gap-4 rounded-2xl border border-divider bg-surface-card p-5 shadow-elevation-2"
            aria-labelledby="summary-title"
        >
            <h2
                id="summary-title"
                className="md-typescale-title-large font-bold text-ink"
            >
                ملخص الطلب
            </h2>

            <ul className="flex flex-col divide-y divide-divider">
                {cart.map((item) => (
                    <li key={item.id} className="flex items-center gap-3 py-3">
                        <Thumbnail src={item.image} alt={item.titleAr} />
                        <div className="flex flex-1 flex-col">
                            <p className="md-typescale-title-medium font-bold text-ink line-clamp-2">
                                {item.titleAr}
                            </p>
                            <p className="md-typescale-label-small text-muted">
                                {item.qty} × {formatPrice(item.price)}
                            </p>
                        </div>
                        <span className="md-typescale-body-medium font-extrabold text-ink">
                            {formatPrice(item.price * item.qty)}
                        </span>
                    </li>
                ))}
            </ul>

            <dl className="flex flex-col gap-2 border-t border-divider pt-4">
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
                        {shipping === 0 ? 'شحن مجاني' : formatPrice(shipping)}
                    </dd>
                </div>
                <div className="flex items-baseline justify-between border-t border-divider pt-2">
                    <dt className="md-typescale-title-medium font-bold text-ink">
                        الإجمالي
                    </dt>
                    <dd className="md-typescale-title-large font-extrabold text-ink">
                        {formatPrice(total)}
                    </dd>
                </div>
            </dl>
        </aside>
    )
}