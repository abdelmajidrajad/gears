import {
    BarChart2,
    BookOpen,
    Gift,
    GraduationCap,
    Grid3X3,
    Home,
    MessageCircle,
    Target,
    type LucideIcon,
} from 'lucide-react'

export type LandingSection = {
    id: string
    href: string
    label: string
    icon: LucideIcon
}

/** Single source of truth for the landing-page section navigation.
 *  FloatingNavWheel (dock + scroll spy) and MobileBottomNav both derive
 *  from this list — do not duplicate section entries elsewhere. */
export const LANDING_SECTIONS: LandingSection[] = [
    { id: 'hero', href: '#hero', label: 'الرئيسية', icon: Home },
    { id: 'statistics', href: '#statistics', label: 'الإحصائيات', icon: BarChart2 },
    { id: 'vision', href: '#vision', label: 'الرؤية والرسالة', icon: Target },
    { id: 'offers', href: '#offers', label: 'العروض', icon: Gift },
    { id: 'recent', href: '#recent', label: 'برامجنا', icon: GraduationCap },
    { id: 'popular', href: '#popular', label: 'الدورات', icon: BookOpen },
    { id: 'categories', href: '#categories', label: 'التصنيفات', icon: Grid3X3 },
    { id: 'testimonials', href: '#testimonials', label: 'الآراء', icon: MessageCircle },
]
