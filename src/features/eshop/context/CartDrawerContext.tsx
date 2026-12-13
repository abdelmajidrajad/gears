'use client'

import {
    createContext,
    useCallback,
    useContext,
    useMemo,
    useState,
    type ReactNode,
} from 'react'

type ContextValue = {
    isOpen: boolean
    open: () => void
    close: () => void
    toggle: () => void
}

const CartDrawerContext = createContext<ContextValue | null>(null)

export function CartDrawerProvider({ children }: { children: ReactNode }) {
    const [isOpen, setIsOpen] = useState(false)

    const open = useCallback(() => setIsOpen(true), [])
    const close = useCallback(() => setIsOpen(false), [])
    const toggle = useCallback(() => setIsOpen((v) => !v), [])

    const value = useMemo(
        () => ({ isOpen, open, close, toggle }),
        [isOpen, open, close, toggle],
    )

    return (
        <CartDrawerContext.Provider value={value}>
            {children}
        </CartDrawerContext.Provider>
    )
}

export function useCartDrawer(): ContextValue {
    const ctx = useContext(CartDrawerContext)
    if (!ctx) {
        throw new Error('useCartDrawer must be used within a CartDrawerProvider')
    }
    return ctx
}
