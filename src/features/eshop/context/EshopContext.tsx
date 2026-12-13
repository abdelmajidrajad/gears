'use client'

import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useMemo,
    useReducer,
    useState,
    type ReactNode,
} from 'react'
import type { CartItem, Product } from '../types'

const CART_KEY = 'ghiras_cart'
const WISHLIST_KEY = 'ghiras_wishlist'

function loadCart(): CartItem[] {
    if (typeof window === 'undefined') return []
    try {
        const raw = window.localStorage.getItem(CART_KEY)
        if (!raw) return []
        const parsed = JSON.parse(raw)
        return Array.isArray(parsed) ? (parsed as CartItem[]) : []
    } catch {
        return []
    }
}

function loadWishlist(): string[] {
    if (typeof window === 'undefined') return []
    try {
        const raw = window.localStorage.getItem(WISHLIST_KEY)
        if (!raw) return []
        const parsed = JSON.parse(raw)
        return Array.isArray(parsed) ? (parsed as string[]) : []
    } catch {
        return []
    }
}

function saveCart(items: CartItem[]): void {
    if (typeof window === 'undefined') return
    try {
        window.localStorage.setItem(CART_KEY, JSON.stringify(items))
    } catch {
        /* ignore quota / privacy errors */
    }
}

function saveWishlist(ids: string[]): void {
    if (typeof window === 'undefined') return
    try {
        window.localStorage.setItem(WISHLIST_KEY, JSON.stringify(ids))
    } catch {
        /* ignore quota / privacy errors */
    }
}

type State = {
    cart: CartItem[]
    wishlist: string[]
}

type Action =
    | { type: 'HYDRATE'; cart: CartItem[]; wishlist: string[] }
    | { type: 'CART_ADD'; item: CartItem }
    | { type: 'CART_REMOVE'; id: string }
    | { type: 'CART_UPDATE_QTY'; id: string; qty: number }
    | { type: 'CART_CLEAR' }
    | { type: 'WISHLIST_TOGGLE'; id: string }

function reducer(state: State, action: Action): State {
    switch (action.type) {
        case 'HYDRATE':
            return { cart: action.cart, wishlist: action.wishlist }
        case 'CART_ADD': {
            const existing = state.cart.find((c) => c.id === action.item.id)
            if (existing) {
                return {
                    ...state,
                    cart: state.cart.map((c) =>
                        c.id === action.item.id
                            ? { ...c, qty: c.qty + action.item.qty }
                            : c,
                    ),
                }
            }
            return { ...state, cart: [...state.cart, action.item] }
        }
        case 'CART_REMOVE':
            return {
                ...state,
                cart: state.cart.filter((c) => c.id !== action.id),
            }
        case 'CART_UPDATE_QTY':
            if (action.qty <= 0) {
                return {
                    ...state,
                    cart: state.cart.filter((c) => c.id !== action.id),
                }
            }
            return {
                ...state,
                cart: state.cart.map((c) =>
                    c.id === action.id ? { ...c, qty: action.qty } : c,
                ),
            }
        case 'CART_CLEAR':
            return { ...state, cart: [] }
        case 'WISHLIST_TOGGLE': {
            const has = state.wishlist.includes(action.id)
            return {
                ...state,
                wishlist: has
                    ? state.wishlist.filter((id) => id !== action.id)
                    : [...state.wishlist, action.id],
            }
        }
        default:
            return state
    }
}

type ContextValue = {
    cart: CartItem[]
    wishlist: string[]
    cartCount: number
    cartTotal: number
    addToCart: (product: Product, qty?: number) => void
    removeFromCart: (id: string) => void
    updateQty: (id: string, qty: number) => void
    clearCart: () => void
    toggleWishlist: (id: string) => void
    isInWishlist: (id: string) => boolean
    isInCart: (id: string) => boolean
}

const EshopContext = createContext<ContextValue | null>(null)

export function EshopProvider({ children }: { children: ReactNode }) {
    const [state, dispatch] = useReducer(reducer, { cart: [], wishlist: [] })
    const [hydrated, setHydrated] = useState(false)

    useEffect(() => {
        dispatch({
            type: 'HYDRATE',
            cart: loadCart(),
            wishlist: loadWishlist(),
        })
        setHydrated(true)
    }, [])

    // Persist only after hydration — otherwise the initial empty state
    // overwrites the stored cart (race, amplified by StrictMode double-mount).
    useEffect(() => {
        if (!hydrated) return
        saveCart(state.cart)
    }, [hydrated, state.cart])

    useEffect(() => {
        if (!hydrated) return
        saveWishlist(state.wishlist)
    }, [hydrated, state.wishlist])

    const addToCart = useCallback((product: Product, qty: number = 1) => {
        dispatch({
            type: 'CART_ADD',
            item: {
                id: product.id,
                titleAr: product.titleAr,
                titleEn: product.titleEn,
                price: product.price,
                qty,
                image: product.image,
            },
        })
    }, [])

    const removeFromCart = useCallback((id: string) => {
        dispatch({ type: 'CART_REMOVE', id })
    }, [])

    const updateQty = useCallback((id: string, qty: number) => {
        dispatch({ type: 'CART_UPDATE_QTY', id, qty })
    }, [])

    const clearCart = useCallback(() => {
        dispatch({ type: 'CART_CLEAR' })
    }, [])

    const toggleWishlist = useCallback((id: string) => {
        dispatch({ type: 'WISHLIST_TOGGLE', id })
    }, [])

    const value = useMemo<ContextValue>(() => {
        const cartCount = state.cart.reduce((acc, c) => acc + c.qty, 0)
        const cartTotal = state.cart.reduce(
            (acc, c) => acc + c.price * c.qty,
            0,
        )
        const wishlistSet = new Set(state.wishlist)
        return {
            cart: state.cart,
            wishlist: state.wishlist,
            cartCount,
            cartTotal,
            addToCart,
            removeFromCart,
            updateQty,
            clearCart,
            toggleWishlist,
            isInWishlist: (id) => wishlistSet.has(id),
            isInCart: (id) => state.cart.some((c) => c.id === id),
        }
    }, [state, addToCart, removeFromCart, updateQty, clearCart, toggleWishlist])

    return <EshopContext.Provider value={value}>{children}</EshopContext.Provider>
}

export function useEshop(): ContextValue {
    const ctx = useContext(EshopContext)
    if (!ctx) {
        throw new Error('useEshop must be used within an EshopProvider')
    }
    return ctx
}
