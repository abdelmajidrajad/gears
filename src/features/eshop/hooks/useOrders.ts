'use client'

import { useCallback, useState } from 'react'
import { MOCK_ORDERS } from '../data/mockOrders'
import { generateOrderId } from '../lib/format'
import type { Order, OrderStatus } from '../types'

export type DeliveryPayload = {
    clientName: string
    phone: string
    telegramUsername?: string
    city: string
    address: string
    notes?: string
    items: { id: string; title: string; qty: number; price: number }[]
    total: number
}

export function useOrders() {
    const [orders, setOrders] = useState<Order[]>(MOCK_ORDERS)

    const getOrders = useCallback(() => orders, [orders])

    const submitOrder = useCallback(
        (payload: DeliveryPayload): Order => {
            const order: Order = {
                id: generateOrderId(),
                clientName: payload.clientName,
                phone: payload.phone,
                telegramUsername: payload.telegramUsername,
                city: payload.city,
                date: new Date().toISOString().slice(0, 10),
                total: payload.total,
                status: 'pending',
                items: payload.items,
            }
            setOrders((prev) => [order, ...prev])
            return order
        },
        [],
    )

    return {
        getOrders,
        submitOrder,
        getById: (id: string) => orders.find((o) => o.id === id),
        getByStatus: (status: OrderStatus) => orders.filter((o) => o.status === status),
    }
}
