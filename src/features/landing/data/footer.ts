import type { FooterLink, SocialLink } from '../schema'

/** Internal pages rendered in the footer's pages column. */
export const FOOTER_LINKS: FooterLink[] = [
    { href: '/about-us', label: 'من نحن' },
    { href: '/contact-us', label: 'اتصل بنا' },
    { href: '/privacy-policy', label: 'سياسة الخصوصية' },
]

/** Social media profiles rendered in the footer's social column. */
export const SOCIAL_LINKS: SocialLink[] = [
    { href: 'https://facebook.com', label: 'فيسبوك', icon: 'facebook' },
    { href: 'https://instagram.com', label: 'انستغرام', icon: 'instagram' },
    { href: 'https://x.com', label: 'إكس (تويتر)', icon: 'x' },
    { href: 'https://youtube.com', label: 'يوتيوب', icon: 'youtube' },
]
