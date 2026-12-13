import { redirect } from 'next/navigation'

export default function OrdersRoute() {
    redirect('/profile?tab=orders')
}