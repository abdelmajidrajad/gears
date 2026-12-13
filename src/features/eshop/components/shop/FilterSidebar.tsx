'use client'

import { SlidersHorizontal } from 'lucide-react'
import { Button } from '@/src/components/Button'
import { Input } from '@/src/components/Input'
import { cn } from '@/src/components/Button'
import type {
    DiscountFilter,
    PriceTypeFilter,
    ProductFilters,
    RatingFilter,
} from '../../types'

type Props = {
    filters: ProductFilters
    onChange: (next: ProductFilters) => void
    resultCount: number
}

const CATEGORY_OPTIONS: Array<{ value: ProductFilters['category']; label: string }> = [
    { value: 'all', label: 'الكل' },
    { value: 'books', label: 'كتب' },
    { value: 'kits', label: 'أطقم' },
]

const RATING_OPTIONS: Array<{ value: RatingFilter; label: string }> = [
    { value: 0, label: 'الكل' },
    { value: 4, label: '≥ 4' },
    { value: 4.8, label: '≥ 4.8' },
    { value: 5, label: '≥ 5' },
]

const PRICE_TYPE_OPTIONS: Array<{ value: PriceTypeFilter; label: string }> = [
    { value: 'all', label: 'الكل' },
    { value: 'free', label: 'مجاني' },
    { value: 'paid', label: 'مدفوع' },
]

const DISCOUNT_OPTIONS: Array<{ value: DiscountFilter; label: string }> = [
    { value: 0, label: 'الكل' },
    { value: 15, label: '≥ 15%' },
    { value: 25, label: '≥ 25%' },
    { value: 30, label: '≥ 30%' },
]

function Chip({
    active,
    onClick,
    label,
}: {
    active: boolean
    onClick: () => void
    label: string
}) {
    return (
        <button
            type="button"
            onClick={onClick}
            aria-pressed={active}
            className={cn(
                'rounded-full border px-3 py-2.5 min-h-11 md-typescale-label-medium transition-colors active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring-brand)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-background)]',
                active
                    ? 'border-accent-green/40 bg-accent-green/15 text-green-leaf'
                    : 'border-divider text-secondary hover:bg-surface-subtle',
            )}
        >
            {label}
        </button>
    )
}

function FilterBody({ filters, onChange }: Omit<Props, 'resultCount'>) {
    const update = <K extends keyof ProductFilters>(key: K, value: ProductFilters[K]) => {
        onChange({ ...filters, [key]: value })
    }

    return (
        <div className="flex flex-col gap-6">
            <fieldset className="flex flex-col gap-3">
                <legend className="md-typescale-label-medium text-ink">
                    الفئة
                </legend>
                <div className="flex flex-wrap gap-2">
                    {CATEGORY_OPTIONS.map((opt) => (
                        <Chip
                            key={opt.value}
                            active={filters.category === opt.value}
                            label={opt.label}
                            onClick={() => update('category', opt.value)}
                        />
                    ))}
                </div>
            </fieldset>

            <fieldset className="flex flex-col gap-3">
                <legend className="md-typescale-label-medium text-ink">
                    السعر الأقصى
                </legend>
                <div className="py-2 -my-2">
                    <input
                        type="range"
                        min={0}
                        max={100}
                        step={1}
                        value={filters.maxPrice}
                        onChange={(e) => update('maxPrice', Number(e.target.value))}
                        aria-label="السعر الأقصى"
                        className="h-8 w-full cursor-pointer accent-green-leaf"
                    />
                    <span className="md-typescale-label-small text-muted">
                        حتى ${filters.maxPrice}
                    </span>
                </div>
            </fieldset>

            <fieldset className="flex flex-col gap-3">
                <legend className="md-typescale-label-medium text-ink">
                    التقييم
                </legend>
                <div className="flex flex-wrap gap-2">
                    {RATING_OPTIONS.map((opt) => (
                        <Chip
                            key={opt.value}
                            active={filters.minRating === opt.value}
                            label={opt.label}
                            onClick={() => update('minRating', opt.value)}
                        />
                    ))}
                </div>
            </fieldset>

            <fieldset className="flex flex-col gap-3">
                <legend className="md-typescale-label-medium text-ink">
                    النوع
                </legend>
                <div className="flex flex-wrap gap-2">
                    {PRICE_TYPE_OPTIONS.map((opt) => (
                        <Chip
                            key={opt.value}
                            active={filters.priceType === opt.value}
                            label={opt.label}
                            onClick={() => update('priceType', opt.value)}
                        />
                    ))}
                </div>
            </fieldset>

            <fieldset className="flex flex-col gap-3">
                <legend className="md-typescale-label-medium text-ink">
                    الخصم الأدنى
                </legend>
                <div className="flex flex-wrap gap-2">
                    {DISCOUNT_OPTIONS.map((opt) => (
                        <Chip
                            key={opt.value}
                            active={filters.minDiscount === opt.value}
                            label={opt.label}
                            onClick={() => update('minDiscount', opt.value)}
                        />
                    ))}
                </div>
            </fieldset>

            <fieldset className="flex flex-col gap-3">
                <legend className="md-typescale-label-medium text-ink">
                    كلمة مفتاحية
                </legend>
                <Input
                    placeholder="ابحث في الكلمات المفتاحية…"
                    value={filters.keyword}
                    onChange={(value) => update('keyword', value)}
                    aria-label="كلمة مفتاحية"
                />
            </fieldset>
        </div>
    )
}

export function FilterSidebar({ filters, onChange, resultCount }: Props) {
    return (
        <aside
            aria-label="فلاتر المتجر"
            className="lg:sticky lg:top-[var(--nav-h)]"
            data-visual="shop-filters"
        >
            <div className="hidden lg:block">
                    <div className="flex flex-col gap-6 rounded-2xl border border-divider bg-surface-card p-6 shadow-elevation-1">
                    <div className="flex items-center justify-between gap-2">
                        <h2 className="flex items-center gap-2 md-typescale-title-medium font-bold text-ink">
                            <SlidersHorizontal size={16} aria-hidden="true" />
                            الفلاتر
                        </h2>
                        <span
                            aria-live="polite"
                            className="rounded-full bg-surface-subtle px-2 py-0.5 md-typescale-label-small text-secondary"
                        >
                            {resultCount} منتج
                        </span>
                    </div>
                    <FilterBody filters={filters} onChange={onChange} />
                    <div className="flex flex-col gap-2">
                        <label htmlFor="sort-select-desktop" className="md-typescale-label-medium text-ink">
                            الترتيب
                        </label>
                        <select
                            id="sort-select-desktop"
                            className="h-11 rounded-lg border border-divider bg-surface-card px-3 md-typescale-label-medium text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring-brand)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-background)]"
                            value={filters.sort}
                            onChange={(e) => onChange({ ...filters, sort: e.target.value as typeof filters.sort })}
                        >
                            <option value="featured">الأكثر ملاءمة</option>
                            <option value="price-asc">السعر: من الأقل</option>
                            <option value="price-desc">السعر: من الأعلى</option>
                            <option value="rating">الأعلى تقييماً</option>
                        </select>
                    </div>
                    <Button
                        variant="text"
                        tone="neutral"
                        size="sm"
                        onClick={() =>
                            onChange({
                                category: 'all',
                                maxPrice: 100,
                                minRating: 0,
                                priceType: 'all',
                                minDiscount: 0,
                                keyword: '',
                                searchQuery: filters.searchQuery,
                                sort: 'featured',
                            })
                        }
                    >
                        إعادة ضبط
                    </Button>
                </div>
            </div>

            <details className="rounded-2xl border border-divider bg-surface-card shadow-elevation-1 lg:hidden">
                <summary className="flex cursor-pointer items-center justify-between gap-2 px-6 py-4 md-typescale-title-medium font-bold text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring-brand)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-background)]">
                    <span className="flex items-center gap-2">
                        <SlidersHorizontal size={16} aria-hidden="true" />
                        الفلاتر
                    </span>
                </summary>
                <div className="flex flex-col gap-6 px-6 pb-6">
                    <FilterBody filters={filters} onChange={onChange} />
                    <div className="flex flex-col gap-2">
                        <label htmlFor="sort-select-mobile" className="md-typescale-label-medium text-ink">
                            الترتيب
                        </label>
                        <select
                            id="sort-select-mobile"
                            className="h-11 rounded-lg border border-divider bg-surface-card px-3 md-typescale-label-medium text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring-brand)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-background)]"
                            value={filters.sort}
                            onChange={(e) => onChange({ ...filters, sort: e.target.value as typeof filters.sort })}
                        >
                            <option value="featured">الأكثر ملاءمة</option>
                            <option value="price-asc">السعر: من الأقل</option>
                            <option value="price-desc">السعر: من الأعلى</option>
                            <option value="rating">الأعلى تقييماً</option>
                        </select>
                    </div>
                    <Button
                        variant="text"
                        tone="neutral"
                        size="sm"
                        onClick={() =>
                            onChange({
                                category: 'all',
                                maxPrice: 100,
                                minRating: 0,
                                priceType: 'all',
                                minDiscount: 0,
                                keyword: '',
                                searchQuery: filters.searchQuery,
                                sort: 'featured',
                            })
                        }
                    >
                        إعادة ضبط
                    </Button>
                </div>
            </details>
        </aside>
    )
}