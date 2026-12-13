import type { UserProfile } from '@/src/types/user'

export type WishlistStatus = 'open' | 'coming_soon' | 'fully_booked'

export type MilestoneKind = 'lessons' | 'module' | 'quiz'

export interface Milestone {
    kind: MilestoneKind
    count?: number
    labelAr: string
}

export interface CurrentCourse {
    id: string
    titleAr: string
    instructorAr?: string
    progressPct: number
    attendancePct: number
    nextMilestone: Milestone
    lastAccessedAt: string
    resumeUrl: string
    thumb?: [string, string]
}

export interface EnrolledCourse {
    id: string
    titleAr: string
    instructorAr?: string
    progressPct: number
    resumeUrl: string
    thumb?: [string, string]
}

export interface Certificate {
    previewUrl: string
    downloadUrl: string
    fileName: string
}

export interface CompletedCourse {
    id: string
    titleAr: string
    completedAt: string
    certificate?: Certificate
}

export interface WishlistItem {
    id: string
    titleAr: string
    descriptionAr?: string
    status: WishlistStatus
    catalogUrl: string
}

export type ProfileStudent = UserProfile & {
    registrationDate?: string
}

export interface ProfileData {
    student: ProfileStudent
    currentCourse: CurrentCourse | null
    enrolled: EnrolledCourse[]
    completed: CompletedCourse[]
    wishlist: WishlistItem[]
}

export interface ProfileStats {
    enrolled: number
    completed: number
    certificates: number
    wishlist: number
}

export type FetchStatus = 'loading' | 'error' | 'ready'

export type MockVariant =
    | 'full'
    | 'no-current'
    | 'empty-wishlist'
    | 'empty-enrolled'
    | 'missing-fields'
    | 'no-cert'

export type ProgressTone = 'brand' | 'emerald'
