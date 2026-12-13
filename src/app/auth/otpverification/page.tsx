'use client'

import { Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import OtpVerification from '@/src/features/auth/pages/OtpVerification'

export default function OtpVerificationRoute() {
    return (
        <Suspense fallback={null}>
            <OtpVerificationGate />
        </Suspense>
    )
}

function OtpVerificationGate() {
    const router = useRouter()
    const searchParams = useSearchParams()
    const email = searchParams.get('email') ?? ''

    return (
        <OtpVerification
            email={email}
            onVerified={() => router.push('/auth/login')}
            onBack={() => router.back()}
        />
    )
}
