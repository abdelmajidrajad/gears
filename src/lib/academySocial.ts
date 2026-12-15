/**
 * The academy's official social channels.
 *
 * Single source of truth for channel URLs: the landing footer and the contact
 * page both render these, so a link can never point at a platform homepage in
 * one place and at the real account in another.
 */

export type AcademySocialId = 'telegram' | 'youtube' | 'instagram' | 'facebook' | 'x'

export interface AcademySocialChannel {
    id: AcademySocialId
    /** Channel name as printed in the profile document (p.33). */
    label: string
    href: string
    /**
     * True when the account URL is not yet known and the entry points at the
     * platform homepage as a placeholder.
     */
    placeholder?: boolean
}

export const ACADEMY_SOCIAL_CHANNELS: readonly AcademySocialChannel[] = [
    {
        id: 'telegram',
        label: 'تلغرام',
        href: 'https://t.me/gherasal3elm',
    },
    {
        id: 'youtube',
        label: 'يوتيوب',
        href: 'https://youtube.com/@gherasal3elm',
    },
    {
        id: 'instagram',
        label: 'انستغرام',
        href: 'https://instagram.com/gherasal3elm/',
    },
    {
        id: 'facebook',
        label: 'فيسبوك',
        href: 'https://facebook.com/share/1EE67HCz9t/',
    },
    {
        id: 'x',
        label: 'إكس (تويتر)',
        href: 'https://x.com',
        placeholder: true,
    },
]
