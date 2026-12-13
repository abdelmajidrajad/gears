import type { CourseIcon } from '@/src/features/landing/schema'

export type ProgramStatus = 'enrollable' | 'followable' | 'upcoming'

export type ProgramSort = 'newest' | 'most-students' | 'highest-rated'

export type ProgramStatusFilter = 'all' | ProgramStatus

export interface ProgramFilters {
    query: string
    status: ProgramStatusFilter
    sort: ProgramSort
}

export type ProgramInfoIcon =
    | 'BookOpen'
    | 'GraduationCap'
    | 'ListChecks'
    | 'ScrollText'
    | 'Layers'
    | 'BookMarked'
    | 'Sparkles'
    | 'Library'
    | 'CircleDollarSign'
    | 'Users'
    | 'Calendar'
    | 'Target'
    | 'Link'

export interface ProgramBrief {
    duration?: string
    cadence?: string
    audience?: string
    levels?: number
    format?: string
    feeSummary?: string
}

export type ProgramInfoSection =
    | {
          id: string
          kind: 'specs'
          title: string
          icon: ProgramInfoIcon
          rows: { label: string; value: string }[]
      }
    | {
          id: string
          kind: 'list'
          title: string
          icon: ProgramInfoIcon
          items: string[]
      }
    | {
          id: string
          kind: 'table'
          title: string
          icon: ProgramInfoIcon
          columns: string[]
          rows: string[][]
      }
    | {
          id: string
          kind: 'levels'
          title: string
          icon: ProgramInfoIcon
          levels: { name: string; groups: { label: string; items: string[] }[] }[]
      }
    | {
          id: string
          kind: 'series'
          title: string
          icon: ProgramInfoIcon
          entries: { name: string; items: string[] }[]
      }
    | {
          id: string
          kind: 'links'
          title: string
          icon: ProgramInfoIcon
          links: { label: string; href: string }[]
      }

export interface ProgramDetails {
    brief?: ProgramBrief
    infoSections?: ProgramInfoSection[]
}

export interface Program {
    id: string
    slug: string
    titleAr: string
    titleEn: string
    descriptionAr: string
    descriptionEn: string
    status: ProgramStatus
    categoryId: string
    instructorAr: string
    studentsCount: number
    rating?: number
    durationWeeks?: number
    thumb: [string, string]
    icon: CourseIcon
    /** Program artwork (StaticImageData, imported from /src/public/programs) */
    image: import('next/image').StaticImageData
    imageAlt: string
    enrollmentUrl?: string
    featured?: boolean
    /** ISO date the program was authored (e.g. "2024-09-01") */
    createdAt: string
}

export interface ProgramCategory {
    id: string
    nameAr: string
}

export type CourseLevel = 'beginner' | 'intermediate' | 'advanced'

export type VideoSource =
    | { type: 'mp4'; src: string }
    | { type: 'hls'; src: string }
    | { type: 'youtube'; videoId: string }

export interface Course {
    id: string
    slug: string
    programId: string
    titleAr: string
    titleEn: string
    descriptionAr: string
    descriptionEn: string
    instructorAr: string
    level?: CourseLevel
    thumb: [string, string]
    createdAt: string
}

export type LessonStatus = 'available' | 'locked'

export interface Lesson {
    id: string
    courseId: string
    order: number
    titleAr: string
    descriptionAr: string
    durationSec: number
    source: VideoSource
    thumb: [string, string]
    createdAt: string
    status: LessonStatus
}