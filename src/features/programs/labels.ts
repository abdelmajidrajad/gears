import type { ProgramStatus, CourseLevel } from './types'

export const STATUS_LABELS: Record<ProgramStatus, { short: string; aria: string }> = {
    enrollable: { short: 'قابلة للانتساب', aria: 'برنامج قابلة للانتساب' },
    followable: { short: 'قابلة للمتابعة', aria: 'برنامج قابلة للمتابعة' },
    upcoming: { short: 'تبدأ قريباً', aria: 'برنامج تبدأ دورته قريباً' },
}

export const STATUS_BADGE_META: Record<
    ProgramStatus,
    { classes: string; dot: string }
> = {
    enrollable: {
        classes: 'bg-emerald-700 text-white ring-1 ring-emerald-300/40',
        dot: 'bg-white',
    },
    followable: {
        classes: 'bg-amber-700 text-white ring-1 ring-amber-300/40',
        dot: 'bg-white',
    },
    upcoming: {
        classes: 'bg-slate-800/95 text-white ring-1 ring-white/20',
        dot: 'bg-white',
    },
}

export const COURSE_LEVEL_LABELS: Record<CourseLevel, string> = {
    beginner: 'مبتدئ',
    intermediate: 'متوسط',
    advanced: 'متقدم',
}

export const WATCH_LABELS = {
    lockedLesson: 'محاضرة مقفلة',
    lockedMessage: 'هذه المحاضرة مقفلة حالياً.',
    lockedPlaylistItem: 'محاضرة مقفلة — ستُفتح لاحقاً',
    expand: 'توسيع المشغّل',
    shrink: 'تصغير المشغّل',
    emptyCourse: 'لم تُفتح محاضرات هذه الدورة بعد.',
}

export const PROGRAM_INFO_LABELS = {
    briefHeading: 'نظرة سريعة',
    infoButtonsHeading: 'تفاصيل البرنامج',
    infoButtonAria: (title: string) => `افتح تفاصيل: ${title}`,
    dialogClose: 'إغلاق',
    dialogAriaLabel: 'تفاصيل إضافية',
}