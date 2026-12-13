'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

const STORAGE_PREFIX = 'gheras:watch:'
const THROTTLE_MS = 1500
const WATCHED_THRESHOLD = 0.9

export type LessonProgress = {
    currentTime: number
    duration: number
    watched: boolean
    updatedAt: number
}

function read(lessonId: string): LessonProgress | null {
    if (typeof window === 'undefined') return null
    try {
        const raw = window.localStorage.getItem(STORAGE_PREFIX + lessonId)
        if (!raw) return null
        const parsed = JSON.parse(raw) as Partial<LessonProgress>
        if (typeof parsed !== 'object' || parsed === null) return null
        const currentTime = Number(parsed.currentTime ?? 0)
        const duration = Number(parsed.duration ?? 0)
        const watched = Boolean(parsed.watched)
        const updatedAt = Number(parsed.updatedAt ?? 0)
        return { currentTime, duration, watched, updatedAt }
    } catch {
        return null
    }
}

function write(lessonId: string, value: LessonProgress): void {
    if (typeof window === 'undefined') return
    try {
        window.localStorage.setItem(STORAGE_PREFIX + lessonId, JSON.stringify(value))
    } catch {
        /* quota or incognito — fail silently */
    }
}

type ReportArgs = {
    currentTime: number
    duration: number
}

export function useLessonProgress(lessonId: string | null) {
    // Progress is stored together with the lesson it belongs to so that a
    // lesson switch renders `progress === null` synchronously — consumers
    // remount the player keyed by lesson id and must never observe the
    // previous lesson's offset while the new record loads.
    const [progressEntry, setProgressEntry] = useState<{
        lessonId: string
        value: LessonProgress
    } | null>(null)
    const progress =
        progressEntry && progressEntry.lessonId === lessonId
            ? progressEntry.value
            : null
    const lastWriteRef = useRef(0)
    const pendingRef = useRef<ReportArgs | null>(null)
    const timerRef = useRef<number | null>(null)
    const lessonIdRef = useRef<string | null>(lessonId)

    useEffect(() => {
        lessonIdRef.current = lessonId
        const next = !lessonId ? null : read(lessonId)
        const entry: { lessonId: string; value: LessonProgress } | null =
            lessonId && next ? { lessonId, value: next } : null
        const raf = window.requestAnimationFrame(() => {
            setProgressEntry(entry)
        })
        return () => window.cancelAnimationFrame(raf)
    }, [lessonId])

    const flush = useCallback(() => {
        if (!lessonIdRef.current || !pendingRef.current) return
        const { currentTime, duration } = pendingRef.current
        const watched = duration > 0 && currentTime / duration >= WATCHED_THRESHOLD
        const value: LessonProgress = {
            currentTime,
            duration,
            watched,
            updatedAt: Date.now(),
        }
        write(lessonIdRef.current, value)
        setProgressEntry({ lessonId: lessonIdRef.current, value })
        pendingRef.current = null
        lastWriteRef.current = Date.now()
    }, [])

    const report = useCallback(
        ({ currentTime, duration }: ReportArgs) => {
            pendingRef.current = { currentTime, duration }
            const now = Date.now()
            const elapsed = now - lastWriteRef.current
            if (elapsed >= THROTTLE_MS) {
                flush()
                return
            }
            if (timerRef.current !== null) return
            const wait = THROTTLE_MS - elapsed
            timerRef.current = window.setTimeout(() => {
                timerRef.current = null
                flush()
            }, wait)
        },
        [flush],
    )

    const markWatched = useCallback(() => {
        if (!lessonIdRef.current) return
        const existing = read(lessonIdRef.current)
        const duration = existing?.duration ?? pendingRef.current?.duration ?? 0
        const currentTime = duration || existing?.currentTime || 0
        const value: LessonProgress = {
            currentTime,
            duration,
            watched: true,
            updatedAt: Date.now(),
        }
        write(lessonIdRef.current, value)
        setProgressEntry({ lessonId: lessonIdRef.current, value })
    }, [])

    useEffect(() => {
        const onPageHide = () => {
            flush()
        }
        window.addEventListener('pagehide', onPageHide)
        window.addEventListener('beforeunload', onPageHide)
        return () => {
            window.removeEventListener('pagehide', onPageHide)
            window.removeEventListener('beforeunload', onPageHide)
            flush()
            if (timerRef.current !== null) {
                window.clearTimeout(timerRef.current)
                timerRef.current = null
            }
        }
    }, [flush])

    return { progress, report, markWatched }
}