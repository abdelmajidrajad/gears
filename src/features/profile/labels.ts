import type { ProgressTone, WishlistStatus } from './types'

export const PAGE_META = {
    title: 'الملف الشخصي | أكاديمية غراس العلم',
    description: 'إدارة حسابك ودوراتك وشهاداتك وقائمة رغباتك في أكاديمية غراس العلم.',
}

export const PROFILE_HEADER = {
    eyebrow: 'الملف الشخصي',
    greetingPrefix: 'مرحباً،',
    fallbackGreeting: 'مرحباً بك',
}

export const PROFILE_HERO = {
    editCta: 'تعديل الملف الشخصي',
    editAria: 'تعديل الملف الشخصي',
    memberSincePrefix: 'عضو منذ',
    statsHeading: 'إحصائياتك',
    skipToContent: 'تخطّى إلى المحتوى',
}

export const TABS = {
    heading: 'أقسام الملف الشخصي',
    learning: {
        id: 'learning',
        label: 'تعلّمي',
        aria: 'قسم الدورات الحالية والمسجّل بها',
    },
    wishlist: {
        id: 'wishlist',
        label: 'قائمة الرغبات',
        aria: 'قسم قائمة الرغبات',
    },
    certificates: {
        id: 'certificates',
        label: 'الشهادات',
        aria: 'قسم الشهادات والدورات المكتملة',
    },
    completed: {
        id: 'completed',
        label: 'الدورات المُكتملة',
        aria: 'قسم الدورات المكتملة',
    },
    orders: {
        id: 'orders',
        label: 'طلباتي',
        aria: 'قسم طلبات المتجر',
    },
}

export const SECTION = {
    A: {
        title: 'نظرة سريعة',
        aria: 'قسم النظرة السريعة',
    },
    B: {
        title: 'معلومات الطالب',
        aria: 'قسم معلومات الطالب',
    },
    C: {
        title: 'تقدّمك في الدورة الحالية',
        aria: 'قسم الدورة الحالية',
    },
    D: {
        title: 'الدورات المسجّل بها',
        aria: 'قسم الدورات المسجل بها',
    },
    E: {
        title: 'الدورات المُكتملة',
        aria: 'قسم الدورات المكتملة',
    },
    F: {
        title: 'قائمة الرغبات',
        aria: 'قسم قائمة الرغبات',
    },
    H: {
        title: 'تصفّح المزيد من الدورات',
        aria: 'قسم تصفح المزيد من الدورات',
    },
}

export const STAT_LABELS = {
    enrolled: 'إجمالي الدورات',
    completed: 'الدورات المُكتملة',
    certificates: 'الشهادات',
    wishlist: 'قائمة الرغبات',
}

export const STUDENT_INFO_LABELS = {
    nameAr: 'الاسم بالعربية',
    email: 'البريد الإلكتروني',
    phone: 'رقم الهاتف',
    telegram: 'معرّف تيليجرام',
    dateOfBirth: 'تاريخ الميلاد',
}

export const CURRENT_COURSE = {
    progressLabel: 'نسبة الإكمال',
    attendanceLabel: 'نسبة الحضور',
    lastAccessedPrefix: 'آخر دراسة:',
    milestoneFallback: 'استمر في التقدّم',
    resumeCta: 'استكمال التعلّم',
    ariaProgress: (title: string) => `نسبة إكمال دورة ${title}`,
    ariaAttendance: (title: string) => `نسبة حضور دورة ${title}`,
    ariaResume: (title: string) => `استكمال تعلّم دورة ${title}`,
    ariaMilestone: 'الهدف القادم',
    ariaLastAccessed: 'آخر وقت للدراسة',
    attendanceBadge: 'نسبة الحضور',
}

export const ENROLLED_COURSE = {
    instructorPrefix: 'المحاضر:',
    progressLabel: 'نسبة التقدّم',
    ariaResume: (title: string) => `استكمال تعلّم دورة ${title}`,
    resumeCta: 'استكمال التعلّم',
    progressAria: (title: string) => `نسبة تقدّمك في دورة ${title}`,
    empty: {
        title: 'أنت غير مسجّل في أي دورات بعد',
        description: 'استكشف الكتالوج وابدأ رحلتك التعليمية اليوم.',
    },
}

export const COMPLETED_COURSE = {
    completedPrefix: 'اكتُملت في',
    completedOnLabel: 'تاريخ الإكمال',
    noCertificate: 'لم تُصدر شهادة لهذه الدورة بعد',
    ariaPreview: (title: string) => `معاينة شهادة ${title}`,
    ariaDownload: (title: string) => `تنزيل شهادة ${title}`,
    previewCta: 'معاينة الشهادة',
    downloadCta: 'تنزيل الشهادة',
    empty: {
        title: 'لم تُكمل أي دورة بعد',
        description: 'استمر في التعلّم وستظهر دوراتك المُكتملة هنا.',
    },
}

export const WISHLIST_STATUS_META: Record<
    WishlistStatus,
    { label: string; classes: string; dot: string }
> = {
    open: {
        label: 'الانتساب متاح',
        classes: 'bg-emerald-100 text-emerald-800 ring-1 ring-emerald-300/40',
        dot: 'bg-emerald-500',
    },
    coming_soon: {
        label: 'قريباً',
        classes: 'bg-amber-100 text-amber-800 ring-1 ring-amber-300/40',
        dot: 'bg-amber-500',
    },
    fully_booked: {
        label: 'كامل العدد',
        classes: 'bg-ink/10 text-secondary-gray ring-1 ring-divider/60',
        dot: 'bg-surface-subtle0',
    },
}

export const WISHLIST_CARD = {
    viewCourseCta: 'عرض الدورة',
    removeCta: 'إزالة من قائمة الرغبات',
    ariaRemove: (title: string) => `إزالة ${title} من قائمة الرغبات`,
    empty: {
        title: 'قائمة رغباتك فارغة',
        description: 'تصفّح الدورات وأضِف ما يعجبك إلى قائمتك.',
    },
}

export const BROWSE_COURSES = {
    label: 'تصفّح المزيد من الدورات',
    floatingAria: 'تصفّح المزيد من الدورات (زر عائم)',
    bannerAria: 'تصفّح المزيد من الدورات',
    bannerHint: 'اكتشف دورات جديدة وأضِفها إلى رحلتك التعليمية.',
}

export const CTA = {
    href: '/all-programs',
}

export const PROGRESS_TONE_CLASS: Record<ProgressTone, string> = {
    brand: 'bg-brand',
    emerald: 'bg-emerald-500',
}

export const PROFILE_SKELETON = {
    ariaLoading: 'جارٍ تحميل بيانات الملف الشخصي',
}

export const PROFILE_ERROR = {
    title: 'تعذّر تحميل بيانات الملف الشخصي',
    description: 'يرجى التحقق من اتصالك بالإنترنت والمحاولة مرة أخرى.',
    retryCta: 'إعادة المحاولة',
    reloadCta: 'تحديث الصفحة',
}

export const WISHLIST_REMOVE = {
    confirming: 'تمت إزالة العنصر من قائمة الرغبات',
    failed: 'تعذّرت إزالة العنصر. يرجى المحاولة مرة أخرى.',
}

export const CERTIFICATE = {
    downloading: 'جارٍ تجهيز الشهادة…',
}

export const AVATAR = {
    alt: (name: string) => `الصورة الرمزية لـ ${name}`,
}

export const PROFILE_EDIT = {
    title: 'تعديل الملف الشخصي',
    description: 'حدّث معلوماتك الشخصية. التغييرات تُحفظ فوراً.',
    nameArLabel: 'الاسم بالعربية',
    emailLabel: 'البريد الإلكتروني',
    phoneLabel: 'رقم الهاتف',
    telegramLabel: 'معرّف تيليجرام',
    dateOfBirthLabel: 'تاريخ الميلاد',
    saveCta: 'حفظ التغييرات',
    cancelCta: 'إلغاء',
    savingCta: 'جارٍ الحفظ…',
    successAria: 'تم حفظ التغييرات بنجاح',
    emailHint: 'لن نشارك بريدك مع أي طرف ثالث',
    requiredIndicator: '*',
}

export const FAB = {
    label: 'تصفّح الدورات',
    aria: 'تصفّح المزيد من الدورات (زر عائم)',
}

export const PERCENT = {
    symbol: '٪',
}
