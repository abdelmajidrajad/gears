'use client'

import { Eye } from 'lucide-react'
import { Button } from '@/src/components/Button'
import { formatDateAr, formatPrice } from '../../lib/format'
import type { Order, OrderStatus } from '../../types'

const STATUS_LABELS: Record<OrderStatus, string> = {
    pending: 'قيد المراجعة',
    processing: 'قيد التجهيز',
    shipped: 'تم الشحن',
    delivered: 'تم التسليم',
}

const STATUS_CLASSES: Record<OrderStatus, string> = {
    pending: 'bg-accent-gold-deep/10 text-accent-gold-deep',
    processing: 'bg-brand-primary/15 text-brand-text',
    shipped: 'bg-accent-green/15 text-accent-green',
    delivered: 'bg-surface-card-alt text-secondary',
}

type Props = {
    orders: Order[]
    onTrack: (order: Order) => void
}

export function OrderTable({ orders, onTrack }: Props) {
    if (orders.length === 0) {
        return (
            <div className="rounded-2xl border border-divider bg-surface-card p-8 text-center">
                <p className="md-typescale-body-medium text-muted">
                    لا توجد طلبات تطابق الفلاتر.
                </p>
            </div>
        )
    }

    return (
        <>
            {/* Desktop table */}
            <div className="hidden overflow-hidden rounded-2xl border border-divider bg-surface-card shadow-elevation-1 md:block">
                <table className="w-full text-sm">
                    <thead className="bg-surface-subtle">
                        <tr>
                            <th className="px-4 py-3 text-start md-typescale-label-medium font-bold text-secondary">
                                رقم الطلب
                            </th>
                            <th className="px-4 py-3 text-start md-typescale-label-medium font-bold text-secondary">
                                التاريخ
                            </th>
                            <th className="px-4 py-3 text-start md-typescale-label-medium font-bold text-secondary">
                                العميل
                            </th>
                            <th className="px-4 py-3 text-start md-typescale-label-medium font-bold text-secondary">
                                المدينة
                            </th>
                            <th className="px-4 py-3 text-start md-typescale-label-medium font-bold text-secondary">
                                الإجمالي
                            </th>
                            <th className="px-4 py-3 text-start md-typescale-label-medium font-bold text-secondary">
                                الحالة
                            </th>
                            <th className="px-4 py-3 text-end md-typescale-label-medium font-bold text-secondary">
                                إجراء
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {orders.map((order) => (
                            <tr
                                key={order.id}
                                className="border-t border-divider first:border-t-0"
                            >
                                <td className="px-4 py-3 md-typescale-body-medium font-bold text-ink">
                                    {order.id}
                                </td>
                                <td className="px-4 py-3 md-typescale-body-medium text-secondary">
                                    {formatDateAr(order.date)}
                                </td>
                                <td className="px-4 py-3 md-typescale-body-medium text-secondary">
                                    {order.clientName}
                                </td>
                                <td className="px-4 py-3 md-typescale-body-medium text-secondary">
                                    {order.city}
                                </td>
                                <td className="px-4 py-3 md-typescale-body-medium font-bold text-ink">
                                    {formatPrice(order.total)}
                                </td>
                                <td className="px-4 py-3">
                                    <span
                                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 md-typescale-label-small font-bold ${STATUS_CLASSES[order.status]}`}
                                    >
                                        {STATUS_LABELS[order.status]}
                                    </span>
                                </td>
                                <td className="px-4 py-3 text-end">
                                    <Button
                                        variant="text"
                                        tone="primary"
                                        size="sm"
                                        onClick={() => onTrack(order)}
                                        icon={Eye}
                                    >
                                        تتبع
                                    </Button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Mobile stacked cards */}
            <ul className="flex flex-col gap-3 md:hidden">
                {orders.map((order) => (
                    <li
                        key={order.id}
                        className="flex flex-col gap-3 rounded-xl border border-divider bg-surface-card p-4 shadow-elevation-1"
                    >
                        <div className="flex items-center justify-between gap-2">
                            <span className="md-typescale-title-medium font-bold text-ink">
                                {order.id}
                            </span>
                            <span
                                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 md-typescale-label-small font-bold ${STATUS_CLASSES[order.status]}`}
                            >
                                {STATUS_LABELS[order.status]}
                            </span>
                        </div>
                        <dl className="grid grid-cols-2 gap-2 md-typescale-body-medium">
                            <div>
                                <dt className="text-muted">التاريخ</dt>
                                <dd className="text-ink">
                                    {formatDateAr(order.date)}
                                </dd>
                            </div>
                            <div>
                                <dt className="text-muted">المدينة</dt>
                                <dd className="text-ink">{order.city}</dd>
                            </div>
                            <div>
                                <dt className="text-muted">العميل</dt>
                                <dd className="text-ink">{order.clientName}</dd>
                            </div>
                            <div>
                                <dt className="text-muted">الإجمالي</dt>
                                <dd className="font-bold text-ink">
                                    {formatPrice(order.total)}
                                </dd>
                            </div>
                        </dl>
                        <div className="flex justify-end">
                            <Button
                                variant="text"
                                tone="primary"
                                size="sm"
                                onClick={() => onTrack(order)}
                                icon={Eye}
                            >
                                تتبع
                            </Button>
                        </div>
                    </li>
                ))}
            </ul>
        </>
    )
}