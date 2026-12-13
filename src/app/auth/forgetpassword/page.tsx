'use client'

import { useRouter } from 'next/navigation'
import ForgetPassword from '@/src/features/auth/pages/ForgetPassword'

export default function ForgetPasswordRoute() {
    const router = useRouter()
    return <ForgetPassword onBackToSignInAction={() => router.push('/auth/login')} />
}
