'use client'

import { useCallback } from 'react'
import { useEshop } from '../context/EshopContext'
import type { Product } from '../types'

export function useCart() {
    const eshop = useEshop()

    const addToCart = useCallback(
        (product: Product, qty: number = 1) => {
            eshop.addToCart(product, qty)
        },
        [eshop],
    )

    return {
        cart: eshop.cart,
        cartCount: eshop.cartCount,
        cartTotal: eshop.cartTotal,
        addToCart,
        removeFromCart: eshop.removeFromCart,
        updateQty: eshop.updateQty,
        clearCart: eshop.clearCart,
        isInCart: eshop.isInCart,
    }
}
