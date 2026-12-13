import type { Product, Review } from '../types'
import { MOCK_PRODUCTS } from './products'
import { MOCK_REVIEWS } from './reviews'

export function getProductById(id: string): Product | undefined {
    return MOCK_PRODUCTS.find((p) => p.id === id)
}

export function getRelatedProducts(productId: string, limit = 4): Product[] {
    const target = getProductById(productId)
    if (!target) return []
    return MOCK_PRODUCTS.filter(
        (p) => p.id !== productId && p.category === target.category,
    ).slice(0, limit)
}

export function getReviewsByProduct(productId: string): Review[] {
    return MOCK_REVIEWS.filter((r) => r.productId === productId)
}

export function getAverageRating(productId: string): number {
    const reviews = getReviewsByProduct(productId)
    if (reviews.length === 0) return 0
    const sum = reviews.reduce((acc, r) => acc + r.rating, 0)
    return Math.round((sum / reviews.length) * 10) / 10
}
