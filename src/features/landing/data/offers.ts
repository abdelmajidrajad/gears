import type { Offer } from '../schema'

const now = Date.now()
const days = (n: number) => new Date(now + n * 24 * 60 * 60 * 1000).toISOString()

export const OFFERS: Offer[] = [
    {
        id: 'off-1',
        courseId: 'crs-foundations',
        badge: 'featured',
        highlight: 'Most enrolled',
        highlightAr: 'الأكثر تسجيلاً',
    },
    {
        id: 'off-2',
        courseId: 'crs-youth-stem',
        badge: 'upcoming',
        startsAt: days(7),
        highlight: 'Starts in 7 days',
        highlightAr: 'يبدأ خلال 7 أيام',
    },
    {
        id: 'off-3',
        courseId: 'crs-leadership',
        badge: 'upcoming',
        startsAt: days(14),
        highlight: 'Starts in 14 days',
        highlightAr: 'يبدأ خلال 14 يومًا',
    },
    {
        id: 'off-4',
        courseId: 'crs-aqeedah',
        badge: 'open',
        highlight: 'Open for enrollment',
        highlightAr: 'التسجيل مفتوح',
    },
]