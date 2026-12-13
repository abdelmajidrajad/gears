import { Globe, Headphones, Mail, MapPin, Clock, Send } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export type ChannelIcon = LucideIcon

export interface ContactChannel {
    id: string
    icon: ChannelIcon
    label: string
    value: string
    href: string | null
    description?: string
}

export interface SocialLink {
    id: string
    iconName: 'Send' | 'Video' | 'Camera' | 'Globe2'
    href: string
    label: string
}

export interface FatayatChannel {
    iconName: 'Send' | 'Video' | 'Camera' | 'Globe2'
    label: string
    href: string
}

export interface FatayatGheras {
    label: string
    description: string
    channels: FatayatChannel[]
}

export const CONTACT_CHANNELS: ContactChannel[] = [
    {
        id: 'telegram-bot',
        icon: Send,
        label: 'بوت التواصل',
        value: '@gherasal3elm_bot',
        href: 'https://t.me/gherasal3elm_bot',
        description: 'للاستفسارات العامة والتواصل',
    },
    {
        id: 'telegram-support',
        icon: Headphones,
        label: 'الدعم الفني',
        value: '@elc3ras_bot',
        href: 'https://t.me/elc3ras_bot',
        description: 'للمشاكل التقنية',
    },
    {
        id: 'website',
        icon: Globe,
        label: 'الموقع الرسمي',
        value: 'gheras-3elm.com',
        href: 'https://gheras-3elm.com',
    },
    {
        id: 'email',
        icon: Mail,
        label: 'البريد الإلكتروني',
        value: 'info@gheras-3elm.com',
        href: 'mailto:info@gheras-3elm.com',
    },
    {
        id: 'address',
        icon: MapPin,
        label: 'العنوان',
        value: 'عمّان، الأردن',
        href: null,
    },
    {
        id: 'hours',
        icon: Clock,
        label: 'ساعات العمل',
        value: 'الأحد – الخميس: 9:00 صباحاً – 6:00 مساءً',
        href: null,
    },
]

export const SOCIAL_LINKS: SocialLink[] = [
    {
        id: 'telegram',
        iconName: 'Send',
        href: 'https://t.me/gherasal3elm',
        label: 'تيليجرام',
    },
    {
        id: 'youtube',
        iconName: 'Video',
        href: 'https://youtube.com/@gherasal3elm',
        label: 'يوتيوب',
    },
    {
        id: 'instagram',
        iconName: 'Camera',
        href: 'https://instagram.com/gherasal3elm/',
        label: 'انستغرام',
    },
    {
        id: 'facebook',
        iconName: 'Globe2',
        href: 'https://facebook.com/share/1EE67HCz9t/',
        label: 'فيسبوك',
    },
]

export const FATAYAT_GHERAS: FatayatGheras = {
    label: 'مجتمع فتيات غراس',
    description:
        'من مظلة أكاديمية غراس العلم وبإشراف الشيخ: إبراهيم رفيق الطويل',
    channels: [
        {
            iconName: 'Send',
            label: 'تيليجرام',
            href: 'https://t.me/+Yax4D1I_vhs1YTA0',
        },
        {
            iconName: 'Video',
            label: 'يوتيوب',
            href: 'https://youtube.com/@Fatayatgeras',
        },
        {
            iconName: 'Camera',
            label: 'انستغرام',
            href: 'https://instagram.com/fatayatghras/',
        },
        {
            iconName: 'Globe2',
            label: 'فيسبوك',
            href: 'https://facebook.com/madaarej/',
        },
    ],
}

export const MAP_EMBED_URL =
    'https://maps.google.com/maps?q=31.9539,35.9100&z=13&hl=ar&output=embed'
export const DIRECTIONS_URL =
    'https://www.google.com/maps/dir/?api=1&destination=31.9539,35.9100'
