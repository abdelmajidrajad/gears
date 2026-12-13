'use client'

import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { motion, MotionConfig } from 'motion/react'
import { Check, Lock, Play, Video as VideoIcon } from 'lucide-react'

import type { Lesson } from '../types'
import { formatDuration } from '../data/lookup'
import { WATCH_LABELS } from '../labels'
import { useLessonThumbnail } from '../hooks/useLessonThumbnail'

type Orientation = 'vertical' | 'horizontal'

type Props = {
    lessons: Lesson[]
    courseTitle: string
    activeLessonId: string
    orientation?: Orientation
    progressByLesson: Record<string, { currentTime: number; duration: number; watched: boolean }>
    /** Effective durations (player-reported overriding seed metadata). */
    durationsByLesson?: Record<string, number>
    onSelect: (lessonId: string) => void
    onBlockedSelect?: (lessonId: string) => void
}

/* ── Fixed item metrics: windowing math depends on these staying in sync ── */
const V_ITEM = 88 // vertical row height (h-[88px])
const H_ITEM = 176 // horizontal card width (w-[176px])
const GAP = 8 // gap-2
const V_STRIDE = V_ITEM + GAP
const H_STRIDE = H_ITEM + GAP
const OVERSCAN = 5

/** Scroll distance from the inline start (RTL horizontal scroll is negative). */
function readScrollOffset(el: HTMLElement | null, horizontal: boolean): number {
    if (!el) return 0
    return horizontal ? Math.abs(el.scrollLeft) : el.scrollTop
}

/**
 * Adaptive linear lesson list.
 *
 * - `orientation="vertical"` (player collapsed): classic vertically scrolling
 *   rail with thumbnail + text rows.
 * - `orientation="horizontal"` (player expanded): horizontally scrolling
 *   thumbnail cards. The switch is animated with a FLIP transition (motion
 *   `layout`), and the scroll offset from the inline start is preserved
 *   across the flip.
 * - Long playlists are windowed (view recycling): only items near the
 *   viewport are mounted, and only mounted items fetch thumbnails.
 */
export function PlaylistPanel({
    lessons,
    courseTitle,
    activeLessonId,
    orientation = 'vertical',
    progressByLesson,
    durationsByLesson,
    onSelect,
    onBlockedSelect,
}: Props) {
    const activeIndex = useMemo(
        () => Math.max(0, lessons.findIndex((l) => l.id === activeLessonId)),
        [lessons, activeLessonId],
    )

    const scrollerRef = useRef<HTMLOListElement | null>(null)
    // Continuously mirrored scroll offset (distance from the inline start).
    // Updated from the scroll handler's rAF, so it is at most one frame
    // stale — the flip's restore effect reads it after the DOM has already
    // switched axes (the browser clamps the element's own scrollTop/Left on
    // an axis change, so the mirror is the only reliable source).
    const lastOffsetRef = useRef(0)
    const restoreRef = useRef(false)
    const rafRef = useRef(0)
    const [range, setRange] = useState({ start: 0, end: Math.min(lessons.length, 12) })

    const isHorizontal = orientation === 'horizontal'
    const stride = isHorizontal ? H_STRIDE : V_STRIDE

    const recompute = useCallback(() => {
        const el = scrollerRef.current
        if (!el || lessons.length === 0) return
        const horizontal = orientation === 'horizontal'
        const strideNow = horizontal ? H_STRIDE : V_STRIDE
        const clientSize = horizontal ? el.clientWidth : el.clientHeight
        const max = Math.max(0, (horizontal ? el.scrollWidth : el.scrollHeight) - clientSize)
        const offset = Math.min(readScrollOffset(el, horizontal), max)
        lastOffsetRef.current = offset
        const visible = Math.ceil(clientSize / strideNow) + 1
        const start = Math.max(0, Math.floor(offset / strideNow) - OVERSCAN)
        const end = Math.min(lessons.length, start + visible + OVERSCAN * 2)
        setRange((prev) => (prev.start === start && prev.end === end ? prev : { start, end }))
    }, [orientation, lessons.length])

    // Recompute after mount, after the orientation flip commit, and whenever
    // the windowed slice changes.
    useEffect(() => {
        recompute()
    }, [recompute])

    // Restore the mirrored scroll offset right after an orientation flip
    // commits (pre-paint, DOM writes only), then refresh the windowed range.
    // The browser clamps the element's own scroll position when the axis
    // changes, so the mirrored value is the source of truth.
    useLayoutEffect(() => {
        const el = scrollerRef.current
        if (el && lastOffsetRef.current > 0) {
            const horizontal = orientation === 'horizontal'
            const clientSize = horizontal ? el.clientWidth : el.clientHeight
            const max = Math.max(0, (horizontal ? el.scrollWidth : el.scrollHeight) - clientSize)
            const clamped = Math.min(lastOffsetRef.current, max)
            if (horizontal) el.scrollLeft = -clamped
            else el.scrollTop = clamped
            restoreRef.current = true
        }
        recompute()
    }, [orientation, recompute])

    const handleScroll = useCallback(() => {
        if (rafRef.current) return
        rafRef.current = window.requestAnimationFrame(() => {
            rafRef.current = 0
            recompute()
        })
    }, [recompute])

    useEffect(
        () => () => {
            if (rafRef.current) window.cancelAnimationFrame(rafRef.current)
        },
        [],
    )

    // Keep the active lesson in view when it changes — but not right after
    // an orientation flip, where the preserved offset wins.
    useEffect(() => {
        if (restoreRef.current) {
            restoreRef.current = false
            return
        }
        const el = scrollerRef.current
        if (!el || activeIndex < 0) return
        const horizontal = orientation === 'horizontal'
        const itemSize = horizontal ? H_ITEM : V_ITEM
        const clientSize = horizontal ? el.clientWidth : el.clientHeight
        const max = Math.max(0, (horizontal ? el.scrollWidth : el.scrollHeight) - clientSize)
        const current = readScrollOffset(el, horizontal)
        const itemStart = activeIndex * stride
        const itemEnd = itemStart + itemSize
        if (current <= itemStart && itemEnd <= current + clientSize) return
        const target = Math.max(0, Math.min(itemStart - (clientSize - itemSize) / 2, max))
        if (horizontal) el.scrollTo({ left: -target, behavior: 'smooth' })
        else el.scrollTo({ top: target, behavior: 'smooth' })
    }, [activeLessonId, activeIndex, orientation, stride])

    const visibleLessons = lessons.slice(range.start, range.end)

    return (
        <MotionConfig reducedMotion="user">
            <aside
                aria-label="قائمة محاضرات الدورة"
                className="flex h-full min-h-0 flex-col overflow-hidden rounded-2xl border border-ink/10 bg-surface-card shadow-elevation-2"
            >
                <div className="flex shrink-0 items-center justify-between gap-3 border-b border-ink/10 bg-surface-subtle/60 px-4 py-3">
                    <div className="min-w-0">
                        <h2 className="truncate md-typescale-body-large font-bold text-ink">
                            {courseTitle}
                        </h2>
                        <p className="md-typescale-label-medium text-ink/60">
                            محاضرة {activeIndex + 1} من {lessons.length}
                        </p>
                    </div>
                </div>

                <ol
                    ref={scrollerRef}
                    onScroll={handleScroll}
                    id="playlist-lessons"
                    role="list"
                    className={`flex min-h-0 flex-1 gap-2 pt-3 [overflow-anchor:none] ${
                        isHorizontal
                            ? 'flex-row overflow-x-auto overflow-y-hidden pb-3'
                            : 'flex-col overflow-y-auto overflow-x-hidden px-3 pb-3'
                    }`}
                    style={
                        isHorizontal
                            ? {
                                  // Windowing spacers + the 12px edge padding
                                  // (className px-3 is overridden here).
                                  paddingInlineStart: 12 + range.start * H_STRIDE,
                                  paddingInlineEnd: 12 + (lessons.length - range.end) * H_STRIDE,
                              }
                            : {
                                  paddingTop: 12 + range.start * V_STRIDE,
                                  paddingBottom: 12 + (lessons.length - range.end) * V_STRIDE,
                              }
                    }
                >
                    {visibleLessons.map((lesson, i) => {
                        const idx = range.start + i
                        const isActive = lesson.id === activeLessonId
                        const isLocked = lesson.status === 'locked'
                        const progress = progressByLesson[lesson.id]
                        const durationSec =
                            durationsByLesson?.[lesson.id] ?? lesson.durationSec
                        const pct =
                            progress && progress.duration > 0
                                ? Math.min(
                                      100,
                                      Math.round(
                                          (progress.currentTime / progress.duration) * 100,
                                      ),
                                  )
                                : 0
                        const watched = progress?.watched
                        const label = isLocked
                            ? WATCH_LABELS.lockedPlaylistItem
                            : `المحاضرة ${idx + 1}: ${lesson.titleAr}`

                        return (
                            <motion.li
                                key={lesson.id}
                                layout
                                transition={{ type: 'spring', stiffness: 480, damping: 42 }}
                                className="shrink-0 list-none"
                            >
                                <button
                                    type="button"
                                    onClick={() => {
                                        if (isLocked) {
                                            onBlockedSelect?.(lesson.id)
                                            return
                                        }
                                        onSelect(lesson.id)
                                    }}
                                    aria-current={isActive ? 'true' : undefined}
                                    aria-disabled={isLocked || undefined}
                                    aria-label={label}
                                    title={isLocked ? WATCH_LABELS.lockedMessage : undefined}
                                    className={`group text-start transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring-brand)] ${
                                        isHorizontal
                                            ? 'flex h-[184px] w-[176px] flex-col gap-2 rounded-xl p-2'
                                            : 'flex h-[88px] w-full flex-row gap-3 rounded-xl p-2'
                                    } ${
                                        isActive
                                            ? 'bg-teal/10 ring-2 ring-teal'
                                            : isLocked
                                              ? 'cursor-not-allowed bg-ink/[0.03]'
                                              : 'hover:bg-ink/5'
                                    }`}
                                >
                                    <LessonThumb
                                        lesson={lesson}
                                        durationSec={durationSec}
                                        isActive={isActive}
                                        watched={Boolean(watched)}
                                        isLocked={isLocked}
                                        pct={pct}
                                        className={
                                            isHorizontal
                                                ? 'aspect-video w-full'
                                                : 'h-[72px] w-[128px]'
                                        }
                                    />
                                    <div
                                        className={`flex min-w-0 flex-1 gap-1 ${
                                            isHorizontal
                                                ? 'flex-col justify-start'
                                                : 'flex-col justify-center'
                                        }`}
                                    >
                                        <p
                                            className={`line-clamp-2 font-extrabold ${
                                                isActive
                                                    ? 'text-green-leaf'
                                                    : isLocked
                                                      ? 'text-ink/40'
                                                      : 'text-ink'
                                            } ${isHorizontal ? 'md-typescale-label-medium' : 'md-typescale-label-large'}`}
                                        >
                                            {lesson.titleAr}
                                        </p>
                                        <div className="flex items-center gap-1.5 md-typescale-label-medium text-ink/60">
                                            <span className="tabular-nums font-bold">
                                                {formatDuration(durationSec)}
                                            </span>
                                            {isLocked ? (
                                                <span className="font-bold text-ink/40">
                                                    {WATCH_LABELS.lockedLesson}
                                                </span>
                                            ) : watched ? (
                                                <span className="font-bold text-emerald-700 dark:text-emerald-300">
                                                    مُكتملة
                                                </span>
                                            ) : pct > 0 ? (
                                                <span className="font-bold text-amber-700 dark:text-amber-300">
                                                    {pct}%
                                                </span>
                                            ) : null}
                                        </div>
                                    </div>
                                </button>
                            </motion.li>
                        )
                    })}
                </ol>
            </aside>
        </MotionConfig>
    )
}

type ThumbProps = {
    lesson: Lesson
    durationSec: number
    isActive: boolean
    watched: boolean
    isLocked: boolean
    pct: number
    className: string
}

/**
 * 16:9 lesson thumbnail. Loads the real image asynchronously (memory + disk
 * cached), shows a shimmer while it downloads, and falls back to a neutral
 * video-icon placeholder only if retrieval fails.
 */
function LessonThumb({
    lesson,
    durationSec,
    isActive,
    watched,
    isLocked,
    pct,
    className,
}: ThumbProps) {
    const { data: url, isLoading } = useLessonThumbnail(lesson, true)

    return (
        <span
            className={`relative block shrink-0 overflow-hidden rounded-lg bg-ink/10 ${className}`}
        >
            {isLoading && (
                <span aria-hidden className="thumbnail-shimmer absolute inset-0 bg-ink/10" />
            )}
            {url ? (
                // eslint-disable-next-line @next/next/no-img-element -- blob: object URLs are not optimizable by next/image
                <img
                    src={url}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                    className="absolute inset-0 h-full w-full object-cover"
                />
            ) : (
                !isLoading && (
                    <span
                        aria-hidden
                        className="absolute inset-0 grid place-items-center bg-surface-subtle text-ink/40"
                    >
                        <VideoIcon size={20} />
                    </span>
                )
            )}

            {isActive && (
                <span
                    aria-hidden
                    className="absolute inset-0 grid place-items-center bg-black/35"
                >
                    <span className="grid h-7 w-7 place-items-center rounded-full bg-teal text-brand-indigo shadow">
                        <Play size={12} fill="currentColor" />
                    </span>
                </span>
            )}
            {!isActive && watched && (
                <span
                    aria-hidden
                    className="absolute top-1 end-1 grid h-4 w-4 place-items-center rounded-full bg-emerald-600 text-white"
                >
                    <Check size={10} strokeWidth={3} />
                </span>
            )}
            {isLocked && (
                <span
                    aria-hidden
                    className="absolute top-1 end-1 grid h-4 w-4 place-items-center rounded-full bg-black/60 text-white"
                >
                    <Lock size={9} />
                </span>
            )}
            {!isLocked && !watched && pct > 0 && (
                <span
                    aria-hidden
                    className="absolute inset-x-0 bottom-0 h-[3px] bg-white/30"
                >
                    <span className="block h-full bg-amber-500" style={{ width: `${pct}%` }} />
                </span>
            )}
            <span
                className="absolute bottom-1 end-1 rounded-full bg-black/70 px-1.5 py-0.5 md-typescale-label-small font-bold tabular-nums text-white"
            >
                {formatDuration(durationSec)}
            </span>
        </span>
    )
}
