import {
    Atom, BookMarked, BookOpen, Brain, Calculator, Compass,
    GraduationCap, Library, Lightbulb, Microscope, Globe2, Sparkles,
    type LucideIcon,
} from 'lucide-react'
import type { CourseIcon } from '../schema'

const ICONS: Record<CourseIcon, LucideIcon> = {
    BookOpen, GraduationCap, Sparkles, Compass, Atom,
    BookMarked, Microscope, Lightbulb, Library, Globe2,
    Brain, Calculator,
}

export function CourseIconByName({ name, className, size = 18 }: { name: CourseIcon; className?: string; size?: number }) {
    const Icon = ICONS[name] ?? BookOpen
    return <Icon size={size} className={className} />
}