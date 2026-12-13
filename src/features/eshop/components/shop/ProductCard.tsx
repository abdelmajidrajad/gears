'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState, type MouseEvent } from 'react'
import { BookOpen, Heart, ShoppingCart, Check } from 'lucide-react'
import { Button, cn } from '@/src/components/Button'
import { useEshop } from '../../context/EshopContext'
import { formatPrice } from '../../lib/format'
import type { Product } from '../../types'

function StarsRow({ rating }: { rating: number }) {
    const rounded = Math.round(rating)
    return (
        <div
            className="flex items-center gap-0.5"
            aria-label={`${rating} من 5`}
            role="img"
        >
            {Array.from({ length: 5 }).map((_, i) => {
                const filled = i < rounded
                return (
                    <span
                        key={i}
                        aria-hidden="true"
                        className={
                            filled
                                ? 'text-accent-gold-bright fill-accent-gold-bright'
                                : 'text-muted'
                        }
                    >
                        ★
                    </span>
                )
            })}
        </div>
    )
}

function ProductImage({ src, alt }: { src: string; alt: string }) {
    const [errored, setErrored] = useState(false)
    if (errored) {
        return (
            <div className="flex aspect-[4/3] w-full items-center justify-center bg-surface-subtle text-muted">
                <BookOpen size={48} aria-hidden="true" />
            </div>
        )
    }
    return (
        <Image
            src={src}
            alt={alt}
            width={400}
            height={400}
            className="aspect-[4/3] h-full w-full object-cover"
            onError={() => setErrored(true)}
        />
    )
}

export function ProductCard({ product }: { product: Product }) {
    const { addToCart, toggleWishlist, isInWishlist, isInCart } = useEshop()
    const inCart = isInCart(product.id)
    const wished = isInWishlist(product.id)

    const stop = (e: MouseEvent) => {
        e.preventDefault()
        e.stopPropagation()
    }

    const onAdd = (e: MouseEvent) => {
        stop(e)
        addToCart(product)
    }

    const onWish = (e: MouseEvent) => {
        stop(e)
        toggleWishlist(product.id)
    }

    const oldPriceLine = product.oldPrice !== null && (
        <span className="md-typescale-label-small text-muted line-through">
            {formatPrice(product.oldPrice)}
        </span>
    )

    return (
        <article
            data-visual="shop-product-card"
            className="lift-card flex h-full flex-col overflow-hidden rounded-2xl border border-divider bg-surface-card shadow-elevation-1 hover:shadow-elevation-2"
        >
            <Link
                href={`/shop/product/${product.id}`}
                className="relative aspect-[4/3] w-full overflow-hidden bg-surface-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring-brand)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-background)]"
                aria-label={`${product.titleAr} - عرض التفاصيل`}
            >
                <ProductImage src={product.image} alt={product.titleAr} />
                {product.discountBadge && (
                    <span
                        className="absolute top-2 start-2 rounded-md bg-accent-gold-deep px-2 py-0.5 md-typescale-label-small font-extrabold text-brand-indigo"
                        aria-label={`خصم ${product.discountBadge}`}
                    >
                        {product.discountBadge}
                    </span>
                )}
            </Link>
            <div className="flex flex-1 flex-col gap-2 p-4">
                <span className="md-typescale-label-small text-muted">
                    {product.category === 'books' ? 'كتاب' : 'طقم'}
                </span>
                <h3 className="md-typescale-title-small font-bold text-ink line-clamp-2">
                    {product.titleAr}
                </h3>
                <StarsRow rating={product.rating} />
                <div className="mt-auto flex items-baseline gap-2">
                    <span className="md-typescale-title-small font-extrabold text-ink">
                        {formatPrice(product.price)}
                    </span>
                    {oldPriceLine && <span className="me-2">{oldPriceLine}</span>}
                </div>
                <div className="mt-3 flex items-center gap-2">
                    <Button
                        variant="text"
                        tone="neutral"
                        size="sm"
                        onClick={onWish}
                        aria-label={
                            wished
                                ? `إزالة ${product.titleAr} من المفضلة`
                                : `إضافة ${product.titleAr} إلى المفضلة`
                        }
                        icon={Heart}
                        iconSize={20}
                        className={cn('shrink-0', wished ? 'text-rose-500 [&_svg]:fill-current' : '')}
                    />
                    <Button
                        size="sm"
                        fullWidth
                        onClick={onAdd}
                        icon={inCart ? Check : ShoppingCart}
                        iconSize={20}
                        aria-label={`أضف ${product.titleAr} إلى السلة`}
                    >
                        <span aria-live="polite" className="hidden sm:inline">
                            {inCart ? 'في السلة ✓' : 'أضف إلى السلة'}
                        </span>
                    </Button>
                </div>
            </div>
        </article>
    )
}