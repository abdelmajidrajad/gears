'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import {
    ChevronLeft,
    ChevronRight,
    GraduationCap,
    Lock,
    Maximize2,
    Minimize2,
} from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'

import {
    getCourseBySlugs,
    getLessonsByCourse,
    getPlayableLessons,
} from '../data/lookup'
import type { Lesson } from '../types'
import type { LessonProgress } from '../hooks/useLessonProgress'
import { VideoPlayer } from '../components/VideoPlayer'
import { PlaylistPanel } from '../components/PlaylistPanel'
import { ThumbnailProvider } from '../components/ThumbnailProvider'
import { useLessonProgress } from '../hooks/useLessonProgress'
import { WATCH_LABELS } from '../labels'
import { NavBar } from '@/src/features/landing/components/NavBar'
import { useAuthState } from '@/src/features/landing/hooks/useAuthState'

type Props = {
    programSlug: string
    courseSlug: string
}

type ViewMode = 'half' | 'expanded'

const STORAGE_PREFIX = 'gheras:watch:'
const MODE_STORAGE_KEY = 'gheras:watch:mode'
const BLOCKED_NOTICE_TIMEOUT_MS = 3500

function readProgressFor(lessonId: string): {
    currentTime: number
    duration: number
    watched: boolean
} | null {
    if (typeof window === 'undefined') return null
    try {
        const raw = window.localStorage.getItem(STORAGE_PREFIX + lessonId)
        if (!raw) return null
        const parsed = JSON.parse(raw) as Partial<LessonProgress>
        if (typeof parsed !== 'object' || parsed === null) return null
        return {
            currentTime: Number(parsed.currentTime ?? 0),
            duration: Number(parsed.duration ?? 0),
            watched: Boolean(parsed.watched),
        }
    } catch {
        return null
    }
}

function readStoredMode(): ViewMode {
    if (typeof window === 'undefined') return 'half'
    try {
        const raw = window.localStorage.getItem(MODE_STORAGE_KEY)
        return raw === 'expanded' ? 'expanded' : 'half'
    } catch {
        return 'half'
    }
}

export default function WatchPage({ programSlug, courseSlug }: Props) {
    const router = useRouter()
    const searchParams = useSearchParams()
    const auth = useAuthState()

    const [mode, setMode] = useState<ViewMode>('half')
    const [blockedNotice, setBlockedNotice] = useState<string | null>(null)
    const blockedTimerRef = useRef<number | null>(null)
    // Real durations reported by the player once media metadata loads. These
    // override the seed `durationSec` so the playlist never contradicts what
    // the player itself displays (see "duration honesty").
    const [knownDurations, setKnownDurations] = useState<
        Record<string, number>
    >({})

    useEffect(() => {
        const raf = window.requestAnimationFrame(() => {
            setMode(readStoredMode())
        })
        return () => window.cancelAnimationFrame(raf)
    }, [])

    useEffect(() => {
        return () => {
            if (blockedTimerRef.current !== null) {
                window.clearTimeout(blockedTimerRef.current)
            }
        }
    }, [])

    const found = getCourseBySlugs(programSlug, courseSlug)
    const courseId = found?.course.id ?? ''
    const lessons = useMemo<Lesson[]>(
        () => (courseId ? getLessonsByCourse(courseId) : []),
        [courseId],
    )

    const playableLessons = useMemo(() => getPlayableLessons(lessons), [lessons])

    const requestedLessonId = searchParams.get('lesson')
    const activeLessonId = useMemo(() => {
        if (
            requestedLessonId &&
            playableLessons.some((l) => l.id === requestedLessonId)
        ) {
            return requestedLessonId
        }
        return playableLessons[0]?.id ?? ''
    }, [requestedLessonId, playableLessons])

    const activeIndex = useMemo(
        () => playableLessons.findIndex((l) => l.id === activeLessonId),
        [playableLessons, activeLessonId],
    )
    const activeLesson = activeIndex >= 0 ? playableLessons[activeIndex] : null
    const prevLesson = activeIndex > 0 ? playableLessons[activeIndex - 1] : null
    const nextLesson =
        activeIndex >= 0 && activeIndex < playableLessons.length - 1
            ? playableLessons[activeIndex + 1]
            : null

    const firstRenderRef = useRef(true)
    useEffect(() => {
        if (!activeLessonId) return
        if (firstRenderRef.current) {
            firstRenderRef.current = false
            return
        }
        const url = `/programs/${programSlug}/${courseSlug}?lesson=${activeLessonId}`
        const current = `/programs/${programSlug}/${courseSlug}?${searchParams.toString()}`
        if (url === current) return
        router.replace(url, { scroll: false })
        if (typeof window !== 'undefined') {
            requestAnimationFrame(() =>
                window.scrollTo({ top: 0, behavior: 'smooth' }),
            )
        }
    }, [activeLessonId, courseSlug, programSlug, router, searchParams])

    const { progress, report } = useLessonProgress(activeLessonId || null)

    const handleDurationKnown = useCallback(
        (duration: number) => {
            if (!activeLessonId || !Number.isFinite(duration) || duration <= 0) {
                return
            }
            setKnownDurations((prev) =>
                prev[activeLessonId] === duration
                    ? prev
                    : { ...prev, [activeLessonId]: duration },
            )
        },
        [activeLessonId],
    )

    const durationsByLesson = useMemo<Record<string, number>>(() => {
        const map: Record<string, number> = {}
        for (const lesson of lessons) map[lesson.id] = lesson.durationSec
        return { ...map, ...knownDurations }
    }, [lessons, knownDurations])

    const handleEnded = useCallback(() => {
        if (!nextLesson) return
        const url = `/programs/${programSlug}/${courseSlug}?lesson=${nextLesson.id}`
        router.replace(url, { scroll: false })
    }, [nextLesson, programSlug, courseSlug, router])

    const handleTimeUpdate = useCallback(
        (currentTime: number, duration: number) => {
            report({ currentTime, duration })
        },
        [report],
    )

    const progressByLesson = useMemo<
        Record<string, { currentTime: number; duration: number; watched: boolean }>
    >(() => {
        const map: Record<
            string,
            { currentTime: number; duration: number; watched: boolean }
        > = {}
        for (const lesson of lessons) {
            const p = readProgressFor(lesson.id)
            if (p) map[lesson.id] = p
        }
        // Keep the playlist indicators in sync with the live playback session.
        if (activeLessonId && progress) {
            map[activeLessonId] = {
                currentTime: progress.currentTime,
                duration: progress.duration,
                watched: progress.watched,
            }
        }
        return map
    }, [lessons, activeLessonId, progress])

    const onEnterApp = useCallback(() => router.push('/login'), [router])

    const goToLesson = useCallback(
        (id: string) => {
            router.replace(`/programs/${programSlug}/${courseSlug}?lesson=${id}`, {
                scroll: false,
            })
        },
        [router, programSlug, courseSlug],
    )

    const toggleMode = useCallback(() => {
        setMode((prev) => {
            const next: ViewMode = prev === 'half' ? 'expanded' : 'half'
            try {
                window.localStorage.setItem(MODE_STORAGE_KEY, next)
            } catch {
                /* ignore quota / privacy errors */
            }
            return next
        })
    }, [])

    const showBlockedNotice = useCallback(() => {
        setBlockedNotice(WATCH_LABELS.lockedMessage)
        if (blockedTimerRef.current !== null) {
            window.clearTimeout(blockedTimerRef.current)
        }
        blockedTimerRef.current = window.setTimeout(() => {
            setBlockedNotice(null)
            blockedTimerRef.current = null
        }, BLOCKED_NOTICE_TIMEOUT_MS)
    }, [])

    if (!found) {
        return (
            <main className="flex min-h-screen items-center justify-center bg-surface-page text-ink">
                <p className="md-typescale-body-large">تعذّر العثور على الدورة المطلوبة.</p>
            </main>
        )
    }

    if (playableLessons.length === 0) {
        return (
            <main className="min-h-screen bg-surface-page text-ink">
                <NavBar auth={auth} onEnterApp={onEnterApp} />
                <div className="pt-[var(--nav-h)] flex min-h-[calc(100dvh-var(--nav-h))] items-center justify-center px-4">
                    <div className="max-w-md rounded-2xl border border-ink/10 bg-surface-card p-8 text-center shadow-elevation-2">
                        <Lock
                            size={32}
                            className="mx-auto mb-3 text-ink/40"
                            aria-hidden
                        />
                        <h1 className="mb-2 md-typescale-body-large font-bold text-ink">
                            {found.course.titleAr}
                        </h1>
                        <p className="md-typescale-body-medium text-ink/70">
                            {WATCH_LABELS.emptyCourse}
                        </p>
                    </div>
                </div>
            </main>
        )
    }

    if (!activeLesson) {
        return (
            <main className="flex min-h-screen items-center justify-center bg-surface-page text-ink">
                <p className="md-typescale-body-large">{WATCH_LABELS.emptyCourse}</p>
            </main>
        )
    }

    const { program, course } = found

    const isExpanded = mode === 'expanded'

    // Half: player in the 1fr track at the inline start (RIGHT column in
    // RTL), sticky curriculum rail in the fixed 320px track at the end (LEFT
    // column in RTL). The page scrolls naturally; only the rail's lesson list
    // scrolls internally. Expanded: player full content width, playlist
    // stacked below in normal page flow.

    return (
        <main className="min-h-screen bg-surface-page text-ink">
            <NavBar auth={auth} onEnterApp={onEnterApp} />

            <div className="pt-[var(--nav-h)]">
                <div className="mx-auto flex max-w-7xl items-center gap-2 overflow-x-auto whitespace-nowrap px-4 pt-8 pb-4 md-typescale-label-medium text-ink/60 sm:px-6 lg:px-8">
                    <Link
                        href="/all-programs"
                        className="rounded-full px-2 py-1 hover:bg-ink/5 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring-brand)]"
                    >
                        جميع البرامج
                    </Link>
                    <span aria-hidden>/</span>
                    <Link
                        href={`/programs/${program.slug}`}
                        className="rounded-full px-2 py-1 hover:bg-ink/5 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring-brand)]"
                    >
                        {program.titleAr}
                    </Link>
                    <span aria-hidden>/</span>
                    <span className="px-2 py-1 font-bold text-ink">
                        {course.titleAr}
                    </span>
                </div>
            </div>

            <div
                className={`mx-auto grid max-w-7xl gap-6 px-4 pb-12 pt-2 sm:px-6 lg:grid lg:px-8 ${
                    isExpanded
                        ? 'lg:grid-cols-1'
                        : // Player (DOM-first) takes the 1fr track at the
                          // inline start — the RIGHT column in RTL; the
                          // curriculum rail takes the fixed track at the
                          // end — the LEFT column in RTL. Explicit tracks,
                          // no `order` utilities: grid auto-placement sorts
                          // items in order-modified DOM order, which is what
                          // previously squeezed the player into the 320px
                          // column.
                          'lg:grid-cols-[minmax(0,1fr)_320px]'
                }`}
            >
                <section
                    className={`flex min-w-0 flex-col gap-4 ${
                        isExpanded ? '' : 'lg:col-start-1'
                    }`}
                >
                    <div className="flex items-center justify-between gap-3">
                        <span className="sr-only" aria-live="polite">
                            {blockedNotice ?? ''}
                        </span>
                        <button
                            type="button"
                            onClick={toggleMode}
                            aria-pressed={mode === 'expanded'}
                            aria-label={
                                mode === 'expanded'
                                    ? WATCH_LABELS.shrink
                                    : WATCH_LABELS.expand
                            }
                            title={
                                mode === 'expanded'
                                    ? WATCH_LABELS.shrink
                                    : WATCH_LABELS.expand
                            }
                            className="hidden items-center gap-1.5 rounded-full border border-ink/10 bg-surface-card px-3 py-1.5 md-typescale-body-medium font-bold text-ink transition hover:border-teal/40 hover:text-green-leaf focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring-brand)] dark:hover:border-teal-400/40 dark:hover:text-green-leaf-400 lg:inline-flex"
                        >
                            {mode === 'expanded' ? (
                                <Minimize2 size={14} aria-hidden />
                            ) : (
                                <Maximize2 size={14} aria-hidden />
                            )}
                            {mode === 'expanded'
                                ? WATCH_LABELS.shrink
                                : WATCH_LABELS.expand}
                        </button>
                    </div>

                    <div
                        className="relative overflow-hidden rounded-2xl bg-black shadow-elevation-2"
                    >
                        <VideoPlayer
                            key={activeLesson.id}
                            lesson={activeLesson}
                            initialTime={progress?.currentTime ?? 0}
                            title={activeLesson.titleAr}
                            artist={program.titleAr}
                            onEnded={handleEnded}
                            onTimeUpdate={handleTimeUpdate}
                            onDurationKnown={handleDurationKnown}
                        />
                        <AnimatePresence>
                            {blockedNotice && (
                                <motion.div
                                    key="blocked-notice"
                                    role="status"
                                    initial={{ opacity: 0, y: 16, scale: 0.96 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    exit={{ opacity: 0, y: 8, scale: 0.97 }}
                                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                                    className="absolute inset-x-4 bottom-4 z-10 mx-auto flex w-fit max-w-[calc(100%-2rem)] items-center gap-3 rounded-2xl border border-white/15 bg-brand-indigo/85 px-4 py-3 text-white shadow-[0_18px_50px_-12px_rgba(0,0,0,0.6)] backdrop-blur-md"
                                >
                                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-amber-400/20 text-amber-300">
                                        <Lock size={15} aria-hidden />
                                    </span>
                                    <p className="md-typescale-body-medium font-bold">
                                        {blockedNotice}
                                    </p>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    <header className="flex flex-col gap-2">
                        <h1 className="md-typescale-title-medium font-bold text-ink lg:md-typescale-headline-small">
                            {activeLesson.titleAr}
                        </h1>
                        <p className="md-typescale-body-medium text-ink/70">
                            {activeLesson.descriptionAr}
                        </p>
                        <p className="inline-flex items-center gap-1.5 md-typescale-label-medium text-ink/60">
                            <GraduationCap size={14} />
                            بقلم {course.instructorAr}
                        </p>
                    </header>

                    <nav
                        className="flex flex-wrap items-center justify-between gap-3 pt-2"
                        aria-label="التنقل بين المحاضرات"
                    >
                        <button
                            type="button"
                            disabled={!prevLesson}
                            onClick={() => prevLesson && goToLesson(prevLesson.id)}
                            className="inline-flex items-center gap-1.5 rounded-full border border-ink/10 bg-surface-card px-4 py-2 md-typescale-body-medium font-bold text-ink transition hover:border-teal/40 hover:text-green-leaf disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring-brand)] dark:hover:border-teal-400/40 dark:hover:text-green-leaf-400"
                            aria-label={
                                prevLesson
                                    ? `المحاضرة السابقة: ${prevLesson.titleAr}`
                                    : 'لا توجد محاضرة سابقة'
                            }
                        >
                            {/* RTL: "previous" points back toward the right. */}
                            <ChevronRight size={14} aria-hidden />
                            المحاضرة السابقة
                        </button>
                        <button
                            type="button"
                            disabled={!nextLesson}
                            onClick={() => nextLesson && goToLesson(nextLesson.id)}
                            className="inline-flex items-center gap-1.5 rounded-full bg-teal px-4 py-2 md-typescale-body-medium font-bold text-brand-indigo shadow-[0_8px_24px_-8px_rgba(var(--color-accent-green-rgb),0.28)] transition hover:bg-accent-green-hover disabled:cursor-not-allowed disabled:bg-ink/10 disabled:text-ink/40 disabled:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring-brand)]"
                            aria-label={
                                nextLesson
                                    ? `المحاضرة التالية: ${nextLesson.titleAr}`
                                    : 'لا توجد محاضرة لاحقة'
                            }
                        >
                            المحاضرة التالية
                            {/* RTL: "next" points forward toward the left. */}
                            <ChevronLeft size={14} aria-hidden />
                        </button>
                    </nav>
                </section>

                <div
                    className={`flex min-h-0 flex-col ${
                        isExpanded
                            ? // Horizontal thumbnail strip under the full-width
                              // player (panel header + one row of cards).
                              'h-[272px] lg:h-[288px]'
                            : // Sticks under the nav while the page scrolls;
                              // keeps a viewport height so the lesson list
                              // scrolls internally. The container no longer
                              // pins to 100dvh/overflow-hidden, so taller
                              // stage content pushes the page instead of
                              // being clipped.
                              'lg:col-start-2 lg:sticky lg:top-[var(--nav-h)] lg:h-[calc(100dvh-var(--nav-h))]'
                    }`}
                >
                    <ThumbnailProvider>
                        <PlaylistPanel
                            lessons={lessons}
                            courseTitle={course.titleAr}
                            activeLessonId={activeLesson.id}
                            orientation={isExpanded ? 'horizontal' : 'vertical'}
                            progressByLesson={progressByLesson}
                            durationsByLesson={durationsByLesson}
                            onSelect={goToLesson}
                            onBlockedSelect={showBlockedNotice}
                        />
                    </ThumbnailProvider>
                </div>
            </div>

            <footer className="border-t border-ink/10 bg-surface-card">
                <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-6 md-typescale-label-medium text-ink/70 sm:flex-row sm:px-6 lg:px-8">
                    <span>
                        © {new Date().getFullYear()} أكاديمية غراس العلم. جميع الحقوق محفوظة.
                    </span>
                </div>
            </footer>
        </main>
    )
}