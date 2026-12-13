'use client'

import { useMemo, useState } from 'react'
import { Search, X } from 'lucide-react'
import { Button } from '@/src/components/Button'
import { Input } from '@/src/components/Input'
import { cn } from '@/src/components/Button'
import { useOrders } from '../../hooks/useOrders'
import type { Order, OrderStatus } from '../../types'
import { OrderTable } from './OrderTable'
import { TrackingModal } from './TrackingModal'

const STATUS_FILTERS: Array<{ value: 'all' | OrderStatus; label: string }> = [
    { value: 'all', label: 'الكل' },
    { value: 'pending', label: 'قيد المراجعة' },
    { value: 'processing', label: 'قيد التجهيز' },
    { value: 'shipped', label: 'تم الشحن' },
    { value: 'delivered', label: 'تم التسليم' },
]

/**
 * Provider-agnostic body of the orders experience. Owns the search input,
 * status filter chips, OrderTable rendering, and TrackingModal lifecycle.
 * Does NOT include the page hero, NavBar, PageSubHeader, FAB, MobileShopNav,
 * or any cart chrome — those are host-page concerns.
 *
 * The host page (e.g. the orders page wrapper or the profile orders tab)
 * is responsible for providing EshopProvider + CartDrawerProvider when
 * CartDrawer / FloatingCartButton / MobileShopNav are also rendered.
 */
export function OrdersPanel() {
    const { getOrders } = useOrders()
    const allOrders = getOrders()

    const [query, setQuery] = useState('')
    const [statusFilter, setStatusFilter] = useState<'all' | OrderStatus>('all')
    const [tracking, setTracking] = useState<Order | null>(null)

    const filtered = useMemo(() => {
        const q = query.trim().toLowerCase()
        return allOrders.filter((o) => {
            if (statusFilter !== 'all' && o.status !== statusFilter) return false
            if (!q) return true
            return (
                o.id.toLowerCase().includes(q) ||
                o.clientName.toLowerCase().includes(q) ||
                o.clientName.includes(query.trim())
            )
        })
    }, [allOrders, query, statusFilter])

    const reset = () => {
        setQuery('')
        setStatusFilter('all')
    }

    return (
        <>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="max-w-md flex-1">
                    <Input
                        size="md"
                        icon={Search}
                        iconPosition="prefix"
                        iconSize={16}
                        placeholder="ابحث برقم الطلب أو اسم العميل…"
                        value={query}
                        onChange={setQuery}
                        aria-label="بحث في الطلبات"
                    />
                </div>
                <div className="flex flex-wrap gap-2">
                    {STATUS_FILTERS.map((f) => {
                        const active = statusFilter === f.value
                        return (
                            <button
                                key={f.value}
                                type="button"
                                onClick={() => setStatusFilter(f.value)}
                                aria-pressed={active}
                                className={cn(
                                    'rounded-full border px-3 py-1.5 md-typescale-label-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring-brand)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-background)]',
                                    active
                                        ? 'border-accent-green/30 bg-accent-green/20 text-accent-green'
                                        : 'border-divider text-secondary hover:bg-surface-subtle',
                                )}
                            >
                                {f.label}
                            </button>
                        )
                    })}
                </div>
            </div>

            <div data-visual="orders-list">
                {filtered.length === 0 &&
                (query.trim() !== '' || statusFilter !== 'all') ? (
                    <div className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-divider bg-surface-card p-8 text-center">
                        <p className="md-typescale-title-medium font-bold text-ink">
                            لا توجد طلبات تطابق الفلاتر
                        </p>
                        <Button
                            variant="text"
                            tone="neutral"
                            onClick={reset}
                            icon={X}
                        >
                            إعادة الضبط
                        </Button>
                    </div>
                ) : (
                    <OrderTable
                        orders={filtered}
                        onTrack={(order) => setTracking(order)}
                    />
                )}
            </div>

            <TrackingModal
                order={tracking}
                onClose={() => setTracking(null)}
            />
        </>
    )
}