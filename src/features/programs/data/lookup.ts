import type { Course, Lesson, Program, ProgramDetails } from '../types'
import { COURSES } from './courses'
import { LESSONS } from './lessons'
import { PROGRAMS } from './programs'
import { PROGRAM_DETAILS } from './programDetails'

export function getProgramBySlug(slug: string): Program | undefined {
    return PROGRAMS.find((p) => p.slug === slug)
}

export function getProgramDetails(slug: string): ProgramDetails | undefined {
    return PROGRAM_DETAILS[slug]
}

export function getCoursesByProgram(programId: string): Course[] {
    return COURSES.filter((c) => c.programId === programId).sort(
        (a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
    )
}

export function getCourseBySlugs(
    programSlug: string,
    courseSlug: string,
): { program: Program; course: Course } | undefined {
    // Course URLs may carry either the program slug ("gheras-sharia") or the
    // numeric program id derived from programId.replace('prog-', '') ("1").
    const program =
        getProgramBySlug(programSlug) ??
        PROGRAMS.find(
            (p) => p.id === programSlug || p.id === `prog-${programSlug}`,
        )
    if (!program) return undefined
    const course = COURSES.find(
        (c) => c.programId === program.id && c.slug === courseSlug,
    )
    if (!course) return undefined
    return { program, course }
}

export function getLessonsByCourse(courseId: string): Lesson[] {
    return LESSONS.filter((l) => l.courseId === courseId).sort((a, b) => a.order - b.order)
}

export function isLessonPlayable(lesson: Lesson): boolean {
    return lesson.status !== 'locked'
}

export function getPlayableLessons(lessons: Lesson[]): Lesson[] {
    return lessons.filter(isLessonPlayable)
}

export function getLessonById(lessonId: string): Lesson | undefined {
    return LESSONS.find((l) => l.id === lessonId)
}

export function getCourseTotalDuration(lessons: Lesson[]): number {
    return lessons.reduce((acc, l) => acc + l.durationSec, 0)
}

export function formatDuration(seconds: number): string {
    const total = Math.max(0, Math.round(seconds))
    const h = Math.floor(total / 3600)
    const m = Math.floor((total % 3600) / 60)
    const s = total % 60
    if (h > 0) {
        return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
    }
    return `${m}:${String(s).padStart(2, '0')}`
}

export function formatDurationLong(seconds: number): string {
    const total = Math.max(0, Math.round(seconds))
    const h = Math.floor(total / 3600)
    const m = Math.floor((total % 3600) / 60)
    if (h > 0 && m > 0) return `${h} ساعة و${m} دقيقة`
    if (h > 0) return `${h} ساعة`
    if (m > 0) return `${m} دقيقة`
    return `${total} ثانية`
}