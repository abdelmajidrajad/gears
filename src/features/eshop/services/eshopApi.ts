/**
 * Backend service stub for the e-shop feature.
 *
 * Today every call returns a resolved Promise with the mock data.
 * When the backend lands, replace each function body with a fetch to the
 * real API — call sites stay identical because the components only
 * consume the resolved types.
 */

import { MOCK_PRODUCTS } from '../data/products'
import { MOCK_REVIEWS } from '../data/reviews'
import { MOCK_ORDERS } from '../data/mockOrders'
import type { Order, Product, Review } from '../types'

export async function fetchProducts(): Promise<Product[]> {
    return Promise.resolve(MOCK_PRODUCTS)
}

export async function fetchProductById(id: string): Promise<Product | undefined> {
    return Promise.resolve(MOCK_PRODUCTS.find((p) => p.id === id))
}

export async function fetchReviewsByProduct(productId: string): Promise<Review[]> {
    return Promise.resolve(MOCK_REVIEWS.filter((r) => r.productId === productId))
}

export async function fetchOrders(): Promise<Order[]> {
    return Promise.resolve(MOCK_ORDERS)
}

// TODO(api): POST /orders
export async function submitOrderRequest(/* payload */): Promise<Order> {
    throw new Error('Order submission API not implemented')
}
