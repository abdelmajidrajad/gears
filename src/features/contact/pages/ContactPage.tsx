'use client'

import { useRouter } from 'next/navigation'
import { NavBar } from '@/src/features/landing/components/NavBar'
import { useAuthState } from '@/src/features/landing/hooks/useAuthState'
import { ContactHero } from '../components/ContactHero'
import { ContactBentoGrid } from '../components/ContactBentoGrid'

export default function ContactPage() {
    const router = useRouter()
    const auth = useAuthState()

    return (
        <main className="min-h-screen bg-surface-page text-ink">
            <NavBar auth={auth} onEnterApp={() => router.push('/login')} forceTransparent />

            <ContactHero />

            <div className="relative -mt-16 px-4 pb-24 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-[1200px]">
                    <ContactBentoGrid />
                </div>
            </div>

            <footer className="border-t border-divider bg-surface-card">
                <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-6 md-typescale-label-medium text-secondary-gray sm:flex-row sm:px-6 lg:px-8">
                    <span>
                        © {new Date().getFullYear()} أكاديمية غراس العلم لدراسة العلوم الشرعية تحت إشراف
                        الشيخ إبراهيم رفيق الطويل. جميع الحقوق محفوظة.
                    </span>
                </div>
            </footer>
        </main>
    )
}
