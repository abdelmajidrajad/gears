'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'

/**
 * Static export cannot run a server-side redirect(), so this route redirects in
 * the browser instead. router.replace() applies the configured basePath.
 */
export default function OrdersRoute() {
    const router = useRouter()

    useEffect(() => {
        router.replace('/profile?tab=orders')
    }, [router])

    return null
}
