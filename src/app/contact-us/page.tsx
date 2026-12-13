import type { Metadata } from 'next'
import ContactPage from '@/src/features/contact/pages/ContactPage'

export const metadata: Metadata = {
    title: 'اتصل بنا | أكاديمية غراس العلم',
    description:
        'تواصل مع أكاديمية غراس العلم. نحن نودّ سماع رأيك! نرد على جميع الاستفسارات خلال 24 ساعة.',
    robots: { index: true, follow: true },
}

export default function ContactUsRoute() {
    return <ContactPage />
}
