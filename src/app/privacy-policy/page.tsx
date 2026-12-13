import type { Metadata } from 'next'
import PrivacyPolicyPage from '@/src/features/privacy/pages/PrivacyPolicyPage'

export const metadata: Metadata = {
    title: 'سياسة الخصوصية | أكاديمية غراس العلم',
    description:
        'كيف تجمع أكاديمية غراس العلم بياناتك الشخصية، وكيف تستخدمها وتخزّنها وتحميها، وما هي حقوقك تجاهها.',
    robots: { index: true, follow: true },
}

export default function PrivacyPolicyRoute() {
    return <PrivacyPolicyPage />
}