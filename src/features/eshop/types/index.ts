export interface Product {
    id: string
    titleAr: string
    titleEn: string
    category: 'books' | 'kits'
    price: number
    oldPrice: number | null
    discountPercent: number
    discountBadge: string | null
    rating: number
    views: number
    date: string
    isFree: boolean
    keywords: string[]
    image: string
    descAr: string
    descEn: string
    featuresAr?: string[]
    featuresEn?: string[]
}

export interface CartItem {
    id: string
    titleAr: string
    titleEn: string
    price: number
    qty: number
    image: string
}

export type OrderStatus = 'pending' | 'processing' | 'shipped' | 'delivered'

export interface OrderItem {
    id: string
    title: string
    qty: number
    price: number
}

export interface Order {
    id: string
    clientName: string
    phone: string
    telegramUsername?: string
    city: string
    date: string
    total: number
    status: OrderStatus
    items: OrderItem[]
}

export interface Reply {
    id: number
    author: string
    date: string
    text: string
}

export interface Review {
    id: number
    productId: string
    author: string
    date: string
    rating: number
    text: string
    votes: number
    replies: Reply[]
}

export type RatingFilter = 0 | 4 | 4.8 | 5
export type DiscountFilter = 0 | 15 | 25 | 30
export type PriceTypeFilter = 'all' | 'free' | 'paid'

export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating'

export interface ProductFilters {
    category: 'all' | 'books' | 'kits'
    maxPrice: number
    minRating: RatingFilter
    priceType: PriceTypeFilter
    minDiscount: DiscountFilter
    keyword: string
    searchQuery: string
    sort: SortOption
}

export const DEFAULT_FILTERS: ProductFilters = {
    category: 'all',
    maxPrice: 100,
    minRating: 0,
    priceType: 'all',
    minDiscount: 0,
    keyword: '',
    searchQuery: '',
    sort: 'featured',
}
