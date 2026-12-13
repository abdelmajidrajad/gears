'use client'

import { useState } from 'react'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import {
    BookOpen,
    Check,
    ChevronRight,
    Eye,
    Heart,
    ShoppingCart,
} from 'lucide-react'
import { NavBar } from '@/src/features/landing/components/NavBar'
import { useAuthState } from '@/src/features/landing/hooks/useAuthState'
import { Button } from '@/src/components/Button'
import { useEshop } from '../../context/EshopContext'
import {
    getAverageRating,
    getRelatedProducts,
    getReviewsByProduct,
} from '../../data/lookup'
import { formatPrice } from '../../lib/format'
import type { Product } from '../../types'
import { CartDrawer } from '../shared/CartDrawer'
import { PageSubHeader } from '../shared/PageSubHeader'
import { CartTrigger } from '../shop/CartTrigger'
import { FloatingCartButton } from '../shop/FloatingCartButton'
import { MobileShopNav } from '../shop/MobileShopNav'
import { RelatedProducts } from './RelatedProducts'
import { ReviewSection } from './ReviewSection'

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
            <div className="flex aspect-square w-full items-center justify-center bg-surface-subtle text-muted">
                <BookOpen size={64} aria-hidden="true" />
            </div>
        )
    }
    return (
        <Image
            src={src}
          alt={alt}
            width={800}
            height={800}
            priority
            className="aspect-square h-full w-full object-cover"
            onError={() => setErrored(true)}
        />
    )
}

type Props = { product: Product }

export function ProductPage({ product }: Props) {
    const router = useRouter()
    const auth = useAuthState()
    const { addToCart, toggleWishlist, isInWishlist, isInCart } = useEshop()
    const [added, setAdded] = useState(false)
    const inCart = isInCart(product.id)
    const wished = isInWishlist(product.id)

    const handleAdd = () => {
        addToCart(product)
        setAdded(true)
        window.setTimeout(() => setAdded(false), 1500)
    }

    const handleBuyNow = () => {
        addToCart(product)
        router.push('/shop/checkout')
    }

    const related = getRelatedProducts(product.id, 4)
    const reviews = getReviewsByProduct(product.id)
    const avg = getAverageRating(product.id)

    return (
        <main className="min-h-screen bg-surface-page text-ink">
            <NavBar
                auth={auth}
                onEnterApp={() => router.push('/login')}
                trailing={<CartTrigger />}
                forceTransparent={false}
            />
            <div className="pt-[var(--nav-h)]">
                <PageSubHeader
                    title={product.titleAr}
                    backHref="/shop"
                    backLabel="المتجر"
                />
                <nav
                    aria-label="مسار التنقل"
                    className="mx-auto flex max-w-7xl items-center gap-2 px-4 py-4 text-sm text-muted sm:px-6 lg:px-8"
                >
                    <a
                        href="/shop"
                        className="inline-flex items-center gap-1 rounded-md px-2 py-1 hover:bg-surface-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring-brand)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-background)]"
                    >
                        <ChevronRight size={14} aria-hidden="true" />
                        المتجر
                    </a>
                    <span aria-hidden="true">/</span>
                    <span className="text-ink">{product.titleAr}</span>
                </nav>

                <div className="mx-auto grid max-w-7xl gap-8 px-4 pb-8 sm:px-6 lg:grid-cols-2 lg:px-8">
                    <div className="overflow-hidden rounded-2xl border border-divider bg-surface-card shadow-elevation-2">
                        <ProductImage src={product.image} alt={product.titleAr} />
                    </div>

                    <div className="flex flex-col gap-4">
                        <span className="md-typescale-label-small text-muted">
                            {product.category === 'books' ? 'كتاب' : 'طقم'}
                        </span>
                        <h1 className="md-typescale-headline-medium font-extrabold text-ink">
                            {product.titleAr}
                        </h1>
                        <div className="flex flex-wrap items-center gap-3">
                            <StarsRow rating={product.rating} />
                            <span className="md-typescale-body-medium text-secondary">
                                {avg > 0 ? `${avg} / 5` : `${product.rating} / 5`}
                            </span>
                            <span className="inline-flex items-center gap-1 md-typescale-label-small text-muted">
                                <Eye size={14} aria-hidden="true" />
                                {product.views.toLocaleString('ar-EG')} مشاهدة
                            </span>
                        </div>

                        <p className="md-typescale-body-large text-secondary">
                            {product.descAr}
                        </p>

                        {product.featuresAr && product.featuresAr.length > 0 && (
                            <ul className="flex flex-col gap-2">
                                {product.featuresAr.map((feature, i) => (
                                    <li
                                        key={i}
                                        className="flex items-center gap-2 md-typescale-body-medium text-ink"
                                    >
                                        <Check
                                            size={14}
                                            aria-hidden="true"
                                            className="shrink-0 text-accent-green"
                                        />
                                        {feature}
                                    </li>
                                ))}
                            </ul>
                        )}

                        <div className="flex items-baseline gap-3">
                            <span className="md-typescale-headline-small font-extrabold text-ink">
                                {formatPrice(product.price)}
                            </span>
                            {product.oldPrice !== null && (
                                <span className="md-typescale-body-medium text-muted line-through">
                                    {formatPrice(product.oldPrice)}
                                </span>
                            )}
                            {product.discountBadge && (
                                <span className="rounded-md bg-accent-gold-deep px-2 py-0.5 md-typescale-label-small font-extrabold text-brand-indigo">
                                    {product.discountBadge}
                                </span>
                            )}
                        </div>

                        <div
                            aria-live="polite"
                            className="min-h-5 md-typescale-label-medium text-accent-green"
                        >
                            {added && 'تمت الإضافة إلى السلة ✓'}
                        </div>

                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-[1fr_1fr_auto]">
                            <Button
                                tone="primary"
                                fullWidth
                                onClick={handleAdd}
                                icon={inCart ? Check : ShoppingCart}
                                iconPosition="end"
                            >
                                {inCart ? 'في السلة' : 'أضف إلى السلة'}
                            </Button>
                            <Button
                                tone="neutral"
                                fullWidth
                                onClick={handleBuyNow}
                            >
                                اشترِ الآن
                            </Button>
                            <Button
                                variant="text"
                                tone="neutral"
                                size="md"
                                onClick={() => toggleWishlist(product.id)}
                                icon={Heart}
                                aria-label={
                                    wished
                                        ? `إزالة ${product.titleAr} من المفضلة`
                                        : `إضافة ${product.titleAr} إلى المفضلة`
                                }
                                className={wished ? 'text-rose-500' : ''}
                                style={wished ? { fill: 'currentColor' } : undefined}
                            />
                        </div>
                    </div>
                </div>

                <div className="mx-auto flex max-w-7xl flex-col gap-12 px-4 pb-12 sm:px-6 lg:px-8">
                    <ReviewSection
                        productId={product.id}
                        initialReviews={reviews}
                    />
                    <RelatedProducts products={related} />
                </div>
            </div>
            <CartDrawer />
            <FloatingCartButton />
            <MobileShopNav />
        </main>
    )
}