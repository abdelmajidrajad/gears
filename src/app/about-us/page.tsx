import type { Metadata } from 'next'
import AboutPage from '@/src/features/about/pages/AboutPage'

export const metadata: Metadata = {
    title: 'من نحن | أكاديمية غراس العلم',
    description: 'تعرّف على أكاديمية غراس العلم ورسالتها في تقديم تعليم شرعي منهجي بأسلوب عصري.',
}

export default function AboutRoute() {
    return <AboutPage />
}