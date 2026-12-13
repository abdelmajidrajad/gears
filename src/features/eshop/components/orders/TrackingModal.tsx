'use client'

import { useEffect } from 'react'
import { Check, X } from 'lucide-react'
import { Button } from '@/src/components/Button'
import { formatDateAr, formatPrice } from '../../lib/format'
import type { Order, OrderStatus } from '../../types'

const STEPS: { key: OrderStatus; label: string }[] = [
    { key: 'pending', label: 'قيد المراجعة' },
    { key: 'processing', label: 'قيد التجهيز' },
    { key: 'shipped', label: 'تم الشحن' },
    { key: 'delivered', label: 'تم التسليم' },
]

function getOrderSteps(status: OrderStatus): {
    active: number
    completed: number[]
} {
    const i = STEPS.findIndex((s) => s.key === status)
    return { active: i, completed: STEPS.slice(0, i).map((_, k) => k) }
}

type Props = {
    order: Order | null
    onClose: () => void
}

export function TrackingModal({ order, onClose }: Props) {
    useEffect(() => {
        if (!order) return
        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose()
        }
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
    }, [order, onClose])

    if (!order) return null

    const { active, completed } = getOrderSteps(order.status)

    return (
        <div
            className="fixed inset-0 z-50 bg-ink/40"
            role="dialog"
            aria-modal="true"
            aria-labelledby="tracking-title"
            data-visual="orders-tracking"
            onClick={onClose}
        >
            <div
                className="mx-auto mt-20 max-w-lg rounded-2xl bg-surface-card p-6 shadow-elevation-4"
                onClick={(e) => e.stopPropagation()}
            >
                <header className="flex items-center justify-between gap-2">
                    <h2
                        id="tracking-title"
                        className="md-typescale-title-large font-bold text-ink"
                    >
                        تفاصيل الطلب {order.id}
                    </h2>
                    <Button
                        variant="text"
                        tone="neutral"
                        size="sm"
                        onClick={onClose}
                        aria-label="إغلاق"
                        icon={X}
                    />
                </header>

                <ol
                    aria-label="مراحل الطلب"
                    className="my-6 flex items-center justify-between gap-2"
                >
                    {STEPS.map((step, idx) => {
                        const isActive = idx === active
                        const isCompleted = completed.includes(idx)
                        return (
                            <li
                                key={step.key}
                                className="flex flex-1 flex-col items-center gap-2 text-center"
                            >
                                <div className="flex w-full items-center">
                                    <span
                                        aria-hidden="true"
                                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-white ${
                                            isCompleted
                                                ? 'bg-accent-green'
                                                : isActive
                                                  ? 'bg-accent-gold-deep'
                                                  : 'border border-divider bg-surface-card text-muted'
                                        }`}
                                    >
                                        {isCompleted ? (
                                            <Check size={14} />
                                        ) : (
                                            <span className="md-typescale-label-small font-bold">
                                                {idx + 1}
                                            </span>
                                        )}
                                    </span>
                                    {idx < STEPS.length - 1 && (
                                        <span
                                            aria-hidden="true"
                                            className={`mx-1 h-0.5 flex-1 ${
                                                isCompleted
                                                    ? 'bg-accent-green'
                                                    : 'bg-divider'
                                            }`}
                                        />
                                    )}
                                </div>
                                <span
                                    className={`md-typescale-label-small font-bold ${
                                        isActive || isCompleted
                                            ? 'text-ink'
                                            : 'text-muted'
                                    }`}
                                >
                                    {step.label}
                                </span>
                            </li>
                        )
                    })}
                </ol>

                <dl className="grid grid-cols-2 gap-3 rounded-xl border border-divider bg-surface-subtle p-4 md-typescale-body-medium">
                    <div>
                        <dt className="text-muted">العميل</dt>
                        <dd className="font-bold text-ink">{order.clientName}</dd>
                    </div>
                    <div>
                        <dt className="text-muted">الهاتف</dt>
                        <dd className="font-bold text-ink">{order.phone}</dd>
                    </div>
                    <div>
                        <dt className="text-muted">المدينة</dt>
                        <dd className="font-bold text-ink">{order.city}</dd>
                    </div>
                    <div>
                        <dt className="text-muted">التاريخ</dt>
                        <dd className="font-bold text-ink">
                            {formatDateAr(order.date)}
                        </dd>
                    </div>
                    <div className="col-span-2">
                        <dt className="text-muted">الإجمالي</dt>
                        <dd className="font-extrabold text-ink">
                            {formatPrice(order.total)}
                        </dd>
                    </div>
                </dl>

                <div className="mt-4">
                    <h3 className="mb-2 md-typescale-title-medium font-bold text-ink">
                        المنتجات
                    </h3>
                    <ul className="divide-y divide-divider rounded-xl border border-divider bg-surface-card">
                        {order.items.map((item) => (
                            <li
                                key={item.id}
                                className="flex items-center justify-between gap-2 px-4 py-2 md-typescale-body-medium"
                            >
                                <span className="text-ink">
                                    {item.title}{' '}
                                    <span className="text-muted">
                                        × {item.qty}
                                    </span>
                                </span>
                                <span className="font-bold text-ink">
                                    {formatPrice(item.price * item.qty)}
                                </span>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="mt-6 flex justify-end">
                    <Button variant="text" tone="neutral" onClick={onClose}>
                        إغلاق
                    </Button>
                </div>
            </div>
        </div>
    )
}