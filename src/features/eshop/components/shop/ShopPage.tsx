'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Search, SearchX, X } from 'lucide-react'
import { NavBar } from '@/src/features/landing/components/NavBar'
import { useAuthState } from '@/src/features/landing/hooks/useAuthState'
import { Button } from '@/src/components/Button'
import { Input } from '@/src/components/Input'
import { CartDrawer } from '../shared/CartDrawer'
import { SkeletonGrid } from '../shared/SkeletonGrid'
import { CartTrigger } from './CartTrigger'
import { FilterSidebar } from './FilterSidebar'
import { FloatingCartButton } from './FloatingCartButton'
import { MobileShopNav } from './MobileShopNav'
import { ProductCard } from './ProductCard'
import { useProducts } from '../../hooks/useProducts'
import { DEFAULT_FILTERS, type ProductFilters } from '../../types'

export function ShopPage() {
    const router = useRouter()
    const auth = useAuthState()
    const [filters, setFilters] = useState<ProductFilters>(DEFAULT_FILTERS)
    const [loading, setLoading] = useState(true)

    const products = useProducts(filters)

    useEffect(() => {
        const id = setTimeout(() => setLoading(false), 400)
        return () => clearTimeout(id)
    }, [])

    return (
        <main className="min-h-screen bg-surface-page text-ink">
            <NavBar
                auth={auth}
                onEnterApp={() => router.push('/login')}
                forceTransparent={false}
            />
            <div className="pt-[var(--nav-h)] pb-20 lg:pb-0">
                <section
                    data-visual="shop-hero"
                    className="border-b border-divider bg-surface-card-alt"
                >
                    <div className="mx-auto flex max-w-7xl flex-col gap-4 px-1 py-10 sm:px-1.5 sm:py-14 lg:px-2">
                        <div className="flex items-start justify-between gap-4">
                            <h1 className="md-typescale-title-large font-extrabold text-ink sm:md-typescale-headline-small">
                                متجر غراس
                            </h1>
                            <div className="hidden shrink-0 sm:block">
                                <CartTrigger />
                            </div>
                        </div>
                        <p className="md-typescale-body-small text-muted sm:md-typescale-body-medium leading-relaxed">
                            كتب مختارة وأطقم طالب العلم، تُرسل إلى باب بيتك.
                        </p>
                        <div className="max-w-xl">
                            <label htmlFor="shop-search" className="sr-only">ابحث في المتجر</label>
                            <Input
                                id="shop-search"
                                size="lg"
                                icon={Search}
                                iconPosition="prefix"
                                iconSize={16}
                                placeholder="ابحث عن كتاب أو طقم…"
                                value={filters.searchQuery}
                                onChange={(value) =>
                                    setFilters((prev) => ({
                                        ...prev,
                                        searchQuery: value,
                                    }))
                                }
                                aria-label="بحث في المتجر"
                            />
                        </div>
                    </div>
                </section>

                <div className="mx-auto grid max-w-7xl gap-6 px-1 py-8 sm:px-1.5 lg:grid-cols-[280px_1fr] lg:px-2">
                    <FilterSidebar
                        filters={filters}
                        onChange={setFilters}
                        resultCount={products.length}
                    />
                    <div data-visual="shop-product-grid">
                        {loading ? (
                            <SkeletonGrid count={8} />
                        ) : products.length === 0 ? (
                            <div className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-divider bg-surface-card p-10 text-center">
                                <SearchX size={40} aria-hidden="true" className="text-muted" />
                                <p className="md-typescale-title-small font-bold text-ink">
                                    لا توجد نتائج
                                </p>
                                <p className="md-typescale-body-small text-muted">
                                    جرّب توسيع نطاق الفلاتر أو إعادة ضبطها.
                                </p>
                                <Button
                                    variant="text"
                                    tone="neutral"
                                    onClick={() => {
                                        setFilters({
                                            ...DEFAULT_FILTERS,
                                            searchQuery: filters.searchQuery,
                                        })
                                        document.getElementById('shop-search')?.focus()
                                    }}
                                    icon={X}
                                >
                                    إعادة ضبط الفلاتر
                                </Button>
                            </div>
                        ) : (
                            <>
                                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                                    {products.map((product) => (
                                        <ProductCard key={product.id} product={product} />
                                    ))}
                                </div>
                            </>
                        )}
                    </div>
                </div>
            </div>
            <CartDrawer />
            <FloatingCartButton />
            <MobileShopNav />
        </main>
    )
}