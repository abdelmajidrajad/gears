import type { Metadata } from 'next'
import { CheckoutPage } from '@/src/features/eshop/components/checkout/CheckoutPage'

export const metadata: Metadata = {
    title: 'إتمام الطلب | أكاديمية غراس العلم',
    description: 'أدخل بيانات التوصيل وأكّد طلبك.',
}

export default function CheckoutRoute() {
    return <CheckoutPage />
}