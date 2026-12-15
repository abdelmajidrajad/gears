import type { AcademySocialId } from '@/src/lib/academySocial'

export type CourseStatus =
    | 'upcoming'   // يبدأ قريباً
    | 'open'       // مفتوحة الآن
    | 'featured'   // مميزة
    | 'new'        // جديد

export type CourseLevel = 'beginner' | 'intermediate' | 'advanced'

export interface Course {
    id: string
    slug: string
    title: string
    titleAr: string
    description: string
    descriptionAr: string
    categoryId: string
    instructor: string
    studentsCount: number
    rating?: number
    durationWeeks?: number
    level?: CourseLevel
    status: CourseStatus[]
    /** ISO 8601 timestamp; required when status includes 'upcoming' */
    startsAt?: string
    /** Background gradient pair for the placeholder thumbnail */
    thumb: [string, string]
    /** Lucide icon name for the thumbnail center */
    icon: CourseIcon
}

export type CourseIcon =
    | 'BookOpen' | 'GraduationCap' | 'Sparkles' | 'Compass' | 'Atom'
    | 'BookMarked' | 'Microscope' | 'Lightbulb' | 'Library' | 'Globe2'
    | 'Brain' | 'Calculator'

export interface Category {
    id: string
    name: string
    nameAr: string
    icon: CourseIcon
    courseCount: number
    description: string
    /** Background gradient pair for the category card */
    gradient: [string, string]
}

export interface Offer {
    id: string
    courseId: string
    badge: CourseStatus
    startsAt?: string
    /** Discount or highlight copy, e.g. "مجانية بالكامل" */
    highlight: string
    highlightAr: string
}

export interface Testimonial {
    id: string
    name: string
    courseTitle: string
    courseTitleAr: string
    quote: string
    quoteAr: string
    avatarGradient: [string, string]
}

export interface PlatformMetrics {
    students: number
    annotatedWorks: number
    lectures: number
    countries: number
    followersInThousands: number
}

export interface ContinueLearningItem {
    courseId: string
    progressPct: number
    lastLessonId: string
}

export type AuthState = 'guest' | 'authenticated'

export interface FooterLink {
    href: string
    label: string
}

export type SocialIcon = AcademySocialId

export interface SocialLink {
    href: string
    label: string
    icon: SocialIcon
}