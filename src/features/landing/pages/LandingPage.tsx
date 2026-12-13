'use client'

import { useRouter } from 'next/navigation'
import { NavBar } from '../components/NavBar'
import { Hero } from '../components/Hero'
import { CommendationPager } from '../components/CommendationPager'
import { RecentlyAdded } from '../components/RecentlyAdded'
import { ContinueLearning } from '../components/ContinueLearning'
import { FooterCta } from '../components/FooterCta'
import { Footer } from '../components/Footer'
import { FloatingNavWheel } from '../components/FloatingNavWheel'
import { MobileBottomNav } from '../components/MobileBottomNav'
import { useAuthState } from '../hooks/useAuthState'
import { METRICS } from '../data/metrics'
import { PlatformMetrics } from '../schema'
import { MetricsSection } from '../components/MetricsSection'
import { VisionSection } from '../components/VisionSection'

/**
 * Public landing page shown before the user signs in.
 *
 * This is a scaffold — sections (features, programmes, testimonials,
 * pricing, etc.) will be filled in incrementally.
 */
export default function LandingPage() {
    const router = useRouter()
    const auth = useAuthState()
    const enterApp = () => router.push('/login')
    return (
        <main className="min-h-screen bg-surface-page text-ink">
    
            <NavBar auth={auth} onEnterApp={enterApp} forceTransparent />
            <FloatingNavWheel />
            <Hero auth={auth}  onEnterApp={enterApp} />
            <CommendationPager />
            <MetricsSection metrics={METRICS as PlatformMetrics} />
            <VisionSection />
            <RecentlyAdded auth={auth} onEnterApp={enterApp} />
            <ContinueLearning auth={auth} onEnterApp={enterApp} />
            <FooterCta auth={auth} onEnterApp={enterApp} />
            <MobileBottomNav />
            <Footer />
        </main>
    )
}

