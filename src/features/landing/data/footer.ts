import type { FooterLink, SocialLink } from '../schema'
import { ACADEMY_SOCIAL_CHANNELS } from '@/src/lib/academySocial'

/** Internal pages rendered in the footer's pages column. */
export const FOOTER_LINKS: FooterLink[] = [
    { href: '/about-us', label: 'من نحن' },
    { href: '/contact-us', label: 'اتصل بنا' },
    { href: '/privacy-policy', label: 'سياسة الخصوصية' },
]

/** Social media profiles rendered in the footer's social column. */
export const SOCIAL_LINKS: SocialLink[] = ACADEMY_SOCIAL_CHANNELS.map(
    ({ id, label, href }) => ({ href, label, icon: id }),
)
