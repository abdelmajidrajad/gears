'use client'

import { useMemo } from 'react'
import { MOCK_PRODUCTS } from '../data/products'
import type { Product, ProductFilters } from '../types'

function passesKeyword(p: Product, keyword: string): boolean {
    if (!keyword) return true
    const needle = keyword.trim().toLowerCase()
    if (!needle) return true
    return (
        p.keywords.some((k) => k.toLowerCase().includes(needle)) ||
        p.titleAr.includes(needle) ||
        p.titleEn.toLowerCase().includes(needle)
    )
}

function passesSearch(p: Product, query: string): boolean {
    if (!query.trim()) return true
    const needle = query.trim().toLowerCase()
    return (
        p.titleAr.includes(query.trim()) ||
        p.titleEn.toLowerCase().includes(needle) ||
        p.descAr.includes(query.trim()) ||
        p.descEn.toLowerCase().includes(needle)
    )
}

function passesFilters(p: Product, filters: ProductFilters): boolean {
    if (filters.category !== 'all' && p.category !== filters.category) return false
    if (p.price > filters.maxPrice) return false
    if (filters.minRating > 0 && p.rating < filters.minRating) return false
    if (filters.priceType === 'free' && !p.isFree) return false
    if (filters.priceType === 'paid' && p.isFree) return false
    if (filters.minDiscount > 0 && p.discountPercent < filters.minDiscount) return false
    if (!passesKeyword(p, filters.keyword)) return false
    if (!passesSearch(p, filters.searchQuery)) return false
    return true
}

export function useProducts(filters: ProductFilters) {
    return useMemo(() => {
        let result = MOCK_PRODUCTS.filter((p) => passesFilters(p, filters))

        switch (filters.sort) {
            case 'price-asc':
                result = result.sort((a, b) => a.price - b.price)
                break
            case 'price-desc':
                result = result.sort((a, b) => b.price - a.price)
                break
            case 'rating':
                result = result.sort((a, b) => b.rating - a.rating)
                break
            case 'featured':
            default:
                result = result.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
                break
        }

        return result
    }, [filters])
}
