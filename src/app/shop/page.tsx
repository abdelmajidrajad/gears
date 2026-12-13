import type { Metadata } from 'next'
import { ShopPage } from '@/src/features/eshop/components/shop/ShopPage'

export const metadata: Metadata = {
    title: 'المتجر | أكاديمية غراس العلم',
    description: 'تصفّح كتب غراس وأطقم طالب العلم.',
}

export default function ShopRoute() {
    return <ShopPage />
}