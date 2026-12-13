'use client'

import { useCallback } from 'react'
import { useEshop } from '../context/EshopContext'

export function useWishlist() {
    const { wishlist, toggleWishlist, isInWishlist } = useEshop()
    const toggle = useCallback((id: string) => toggleWishlist(id), [toggleWishlist])
    return { wishlist, toggle, isInWishlist }
}
