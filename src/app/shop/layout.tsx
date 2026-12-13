import type { ReactNode } from 'react'
import { EshopProvider } from '@/src/features/eshop/context/EshopContext'
import { CartDrawerProvider } from '@/src/features/eshop/context/CartDrawerContext'

export default function ShopLayout({ children }: { children: ReactNode }) {
    return (
        <EshopProvider>
            <CartDrawerProvider>{children}</CartDrawerProvider>
        </EshopProvider>
    )
}