import type { Metadata } from 'next'
import AboutPage from '@/src/features/about/pages/AboutPage'
import { ACADEMY_VISION } from '@/src/lib/academy'

export const metadata: Metadata = {
    title: 'من نحن | أكاديمية غراس العلم',
    description: ACADEMY_VISION,
}

export default function AboutRoute() {
    return <AboutPage />
}