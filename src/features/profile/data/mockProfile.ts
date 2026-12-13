import type { User } from '@/src/types/user'
import type {
    CompletedCourse,
    CurrentCourse,
    EnrolledCourse,
    MockVariant,
    ProfileData,
    WishlistItem,
} from '../types'

const STORAGE_KEY = 'mock.profile.v1'

const BASE_STUDENT: User = {
    id: 'demo-student-001',
    firstname: 'سارة',
    lastname: 'الفهد',
    username: 'sara.alfahd',
    nameAr: 'سارة بنت خالد الفهد',
    nameEn: 'Sarah Al-Fahd',
    email: 'student@gheras.edu',
    phone: '+966501234567',
    password: '—',
    telegramName: '@sara_alfahd',
    dateOfBirth: '1998-04-15',
    registrationDate: '2024-09-01T00:00:00.000Z',
}

const CURRENT_COURSE: CurrentCourse = {
    id: 'crs-quranic',
    titleAr: 'علوم القرآن المتقدّمة',
    instructorAr: 'الشيخ عبد الله الشهري',
    progressPct: 68,
    attendancePct: 85,
    nextMilestone: { kind: 'lessons', count: 2, labelAr: 'حتى انتهاء الوحدة الرابعة' },
    lastAccessedAt: new Date(Date.now() - 1000 * 60 * 60 * 36).toISOString(),
    resumeUrl: '/all-programs#program-quranic-advanced',
    thumb: ['#6EC1E4', '#22205F'],
}

const ENROLLED: EnrolledCourse[] = [
    {
        id: 'crs-arabic',
        titleAr: 'النحو والصرف المتوسط',
        instructorAr: 'د. مريم العتيبي',
        progressPct: 42,
        resumeUrl: '/all-programs#program-arabic-intermediate',
        thumb: ['#22205F', 'var(--grad-accent)'],
    },
    {
        id: 'crs-hadith',
        titleAr: 'مصطلح الحديث',
        instructorAr: 'الشيخ فهد القحطاني',
        progressPct: 18,
        resumeUrl: '/all-programs#program-hadith-terminology',
        thumb: ['var(--grad-accent-hover)', '#6EC1E4'],
    },
    {
        id: 'crs-creed',
        titleAr: 'العقيدة الإسلامية',
        instructorAr: 'الشيخ محمد الزهراني',
        progressPct: 55,
        resumeUrl: '/all-programs#program-creed',
        thumb: ['#6EC1E4', 'var(--grad-accent-hover)'],
    },
]

const COMPLETED: CompletedCourse[] = [
    {
        id: 'crs-foundations',
        titleAr: 'أساسيات العلوم الشرعية',
        completedAt: '2025-08-12T00:00:00.000Z',
        certificate: {
            previewUrl: '/profile/sample-certificate.pdf',
            downloadUrl: '/profile/sample-certificate.pdf',
            fileName: 'certificate-foundations.pdf',
        },
    },
    {
        id: 'crs-tajweed',
        titleAr: 'أحكام التجويد',
        completedAt: '2024-12-20T00:00:00.000Z',
    },
]

const WISHLIST: WishlistItem[] = [
    {
        id: 'crs-fiqh',
        titleAr: 'الفقه المقارن',
        descriptionAr: 'دراسة مقارنة بين المذاهب الفقهية الأربعة.',
        status: 'open',
        catalogUrl: '/all-programs#program-fiqh-comparative',
    },
    {
        id: 'crs-tafsir',
        titleAr: 'تفسير القرآن الكريم',
        descriptionAr: 'دورة شاملة في علم التفسير ومناهج المفسّرين.',
        status: 'coming_soon',
        catalogUrl: '/all-programs#program-tafsir',
    },
    {
        id: 'crs-history',
        titleAr: 'التاريخ الإسلامي',
        descriptionAr: 'رحلة عبر عصور الدولة الإسلامية وأبرز محطّاتها.',
        status: 'fully_booked',
        catalogUrl: '/all-programs#program-islamic-history',
    },
]

function baseData(variant: MockVariant): ProfileData {
    const data: ProfileData = {
        student: { ...BASE_STUDENT },
        currentCourse: { ...CURRENT_COURSE },
        enrolled: ENROLLED.map((c) => ({ ...c })),
        completed: COMPLETED.map((c) => ({ ...c, certificate: c.certificate ? { ...c.certificate } : undefined })),
        wishlist: loadWishlistOverride() ?? WISHLIST.map((w) => ({ ...w })),
    }

    switch (variant) {
        case 'no-current':
            data.currentCourse = null
            break
        case 'empty-wishlist':
            data.wishlist = []
            break
        case 'empty-enrolled':
            data.enrolled = []
            break
        case 'missing-fields':
            data.student = { ...BASE_STUDENT, dateOfBirth: '', phone: '', telegramName: '' }
            break
        case 'no-cert':
            data.completed = data.completed.map((c, i) => (i === 0 ? { ...c, certificate: undefined } : c))
            break
        case 'full':
        default:
            break
    }
    return data
}

function loadWishlistOverride(): WishlistItem[] | null {
    if (typeof window === 'undefined') return null
    try {
        const raw = window.localStorage.getItem(STORAGE_KEY)
        if (!raw) return null
        const parsed = JSON.parse(raw)
        return Array.isArray(parsed) ? (parsed as WishlistItem[]) : null
    } catch {
        return null
    }
}

export function getStoredWishlistOverride(): WishlistItem[] | null {
    return loadWishlistOverride()
}

export function setStoredWishlistOverride(items: WishlistItem[]): void {
    if (typeof window === 'undefined') return
    try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch {
    }
}

export function clearStoredWishlistOverride(): void {
    if (typeof window === 'undefined') return
    try {
        window.localStorage.removeItem(STORAGE_KEY)
    } catch {
    }
}

export function fetchProfile(variant: MockVariant, fail: boolean): Promise<ProfileData> {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (fail) {
                reject(new Error('mock failure'))
                return
            }
            resolve(baseData(variant))
        }, 400)
    })
}
