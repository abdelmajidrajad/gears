'use client'

import { useRouter } from 'next/navigation'
import SignUp from '@/src/features/auth/pages/SignUp'
import { AuthSplitLayout } from '@/src/features/auth/components/AuthSplitLayout'

export default function SignUpRoute() {
    const router = useRouter()
    return (
        <AuthSplitLayout onEnterApp={() => router.push('/auth/login')}>
            <div className="form-fade mx-auto w-full max-w-md">
                <SignUp
                    onBackToSignInAction={() => router.push('/auth/login')}
                    onCompleteAction={(user) => {
                        router.push(`/auth/otpverification?email=${encodeURIComponent(user.email)}`)
                    }}
                />
            </div>
        </AuthSplitLayout>
    )
}
