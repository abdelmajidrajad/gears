'use client'

import { Component, useEffect, useRef, useState, type ErrorInfo, type ReactNode } from 'react'
import Image from 'next/image'
import { Play } from 'lucide-react'
import {
    MediaPlayer,
    MediaProvider,
    useMediaState,
    useMediaStore,
    type MediaPlayerInstance,
} from '@vidstack/react'
import {
    DefaultVideoLayout,
    defaultLayoutIcons,
} from '@vidstack/react/player/layouts/default'
// Vidstack 1.x style paths (installed as @vidstack/react@next / vidstack@next).
import '@vidstack/react/player/styles/base.css'
import '@vidstack/react/player/styles/default/theme.css'
import '@vidstack/react/player/styles/default/layouts/video.css'
import { formatDuration } from '../data/lookup'
import type { Lesson } from '../types'

type Props = {
    lesson: Lesson
    onEnded: () => void
    onTimeUpdate: (currentTime: number, duration: number) => void
    initialTime: number
    title: string
    artist: string
    /** Fires once the media metadata is parsed and the real duration is known. */
    onDurationKnown?: (duration: number) => void
}

type PlayerErrorBoundaryProps = {
    children: ReactNode
    fallback: ReactNode
}

type PlayerErrorBoundaryState = {
    hasError: boolean
}

class PlayerErrorBoundary extends Component<
    PlayerErrorBoundaryProps,
    PlayerErrorBoundaryState
> {
    state: PlayerErrorBoundaryState = { hasError: false }

    static getDerivedStateFromError(): PlayerErrorBoundaryState {
        return { hasError: true }
    }

    componentDidCatch(error: Error, info: ErrorInfo) {
        if (typeof window !== 'undefined') {
            console.error('VideoPlayer error:', error, info)
        }
    }

    render() {
        if (this.state.hasError) {
            return this.props.fallback
        }
        return this.props.children
    }
}

/** YouTube thumbnail sources, tried in order (largest first). */
const YT_THUMB_FALLBACKS = ['maxresdefault', 'sddefault', 'hqdefault'] as const

function YouTubeThumb({ videoId }: { videoId: string }) {
    const [sizeIndex, setSizeIndex] = useState(0)
    if (sizeIndex >= YT_THUMB_FALLBACKS.length) return null
    return (
        <Image
            src={`https://i.ytimg.com/vi/${videoId}/${YT_THUMB_FALLBACKS[sizeIndex]}.jpg`}
            alt=""
            fill
            sizes="100vw"
            unoptimized
            loading="eager"
            onError={() => setSizeIndex((i) => i + 1)}
            className="absolute inset-0 object-cover"
        />
    )
}

/**
 * Poster-style preview shown until the user plays the video. The embed only
 * mounts after an explicit click (also lets autoplay start from that gesture).
 */
function YouTubeFacade({ lesson, initialTime }: { lesson: Lesson; initialTime: number }) {
    const [activated, setActivated] = useState(false)

    if (lesson.source.type !== 'youtube') return null

    if (!activated) {
        return (
            <button
                type="button"
                onClick={() => setActivated(true)}
                aria-label={`تشغيل المحاضرة: ${lesson.titleAr}`}
                className="group relative block aspect-video w-full cursor-pointer overflow-hidden bg-black"
            >
                <YouTubeThumb videoId={lesson.source.videoId} />
                <span
                    aria-hidden
                    className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-black/20"
                />
                <span
                    aria-hidden
                    className="absolute inset-0 m-auto flex h-14 w-14 items-center justify-center rounded-full bg-surface-card/95 text-ink shadow-lg transition-transform duration-200 group-hover:scale-105"
                >
                    <Play size={26} fill="currentColor" className="ms-0.5" />
                </span>
                <span
                    aria-hidden
                    className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 text-start"
                >
                    <span className="line-clamp-2 md-typescale-body-medium font-extrabold text-white">
                        {lesson.titleAr}
                    </span>
                    <span
                        className="shrink-0 rounded-full bg-black/60 px-2 py-0.5 md-typescale-label-medium font-bold tabular-nums text-white"
                    >
                        {formatDuration(lesson.durationSec)}
                    </span>
                </span>
            </button>
        )
    }

    const params = new URLSearchParams({
        autoplay: '1',
        rel: '0',
        modestbranding: '1',
        playsinline: '1',
    })
    if (initialTime > 0) params.set('start', String(Math.floor(initialTime)))
    const src = `https://www.youtube.com/embed/${lesson.source.videoId}?${params.toString()}`
    return (
        <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-black">
            <iframe
                src={src}
                title={lesson.titleAr}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="absolute inset-0 h-full w-full"
            />
        </div>
    )
}

function PercentSeekHandler({
    playerRef,
}: {
    playerRef: React.RefObject<MediaPlayerInstance | null>
}) {
    const mediaStore = useMediaStore(playerRef)
    const duration = mediaStore.duration

    useEffect(() => {
        const onKeyDown = (event: KeyboardEvent) => {
            if (event.defaultPrevented) return
            const target = event.target as HTMLElement | null
            const tag = target?.tagName
            if (
                tag === 'INPUT' ||
                tag === 'TEXTAREA' ||
                tag === 'SELECT' ||
                target?.isContentEditable
            ) {
                return
            }
            const key = event.key
            if (key.length !== 1) return
            const n = Number(key)
            if (!Number.isInteger(n) || n < 0 || n > 9) return
            if (!duration || duration <= 0) return
            event.preventDefault()
            const time = (duration * n) / 10
            playerRef.current?.dispatchEvent(
                new CustomEvent('media-seek-request', { detail: time }),
            )
        }
        window.addEventListener('keydown', onKeyDown)
        return () => window.removeEventListener('keydown', onKeyDown)
    }, [duration, playerRef])

    return null
}

function VideoPlayerInner({
    lesson,
    onEnded,
    onTimeUpdate,
    initialTime,
    title,
    artist,
    onDurationKnown,
}: Props) {
    const playerRef = useRef<MediaPlayerInstance | null>(null)
    const duration = useMediaState('duration', playerRef)
    const started = useMediaState('started', playerRef)

    // Report the real duration as soon as metadata is available so the
    // playlist can show what the player shows (seed `durationSec` values are
    // editorial guesses for demo sources).
    useEffect(() => {
        if (duration > 0) onDurationKnown?.(duration)
    }, [duration, onDurationKnown])

    if (lesson.source.type === 'youtube') {
        return <YouTubeFacade lesson={lesson} initialTime={initialTime} />
    }

    const src = lesson.source.src
    const [thumbFrom, thumbTo] = lesson.thumb

    return (
        <>
            <PercentSeekHandler playerRef={playerRef} />
            <MediaPlayer
                ref={playerRef}
                title={title}
                artist={artist}
                src={src}
                playsInline
                aspectRatio="16/9"
                load="idle"
                keyShortcuts={{
                    togglePaused: 'Space k',
                    seekBackward: 'j LeftArrow',
                    seekForward: 'l RightArrow',
                    mute: 'm',
                    toggleFullscreen: 'f',
                }}
                currentTime={initialTime}
                crossOrigin
                style={{
                    background: `linear-gradient(135deg, ${thumbFrom}, ${thumbTo})`,
                }}
                className="aspect-video w-full overflow-hidden rounded-2xl bg-black"
                onEnded={onEnded}
                onTimeUpdate={(detail) => onTimeUpdate(detail.currentTime, duration)}
            >
                {/* Poster-style preview shown until the user starts playback. */}
                {!started && (
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-black/70 to-transparent p-4 text-start">
                        <span className="line-clamp-2 md-typescale-body-medium font-extrabold text-white">
                            {title}
                        </span>
                        <span
                            className="shrink-0 rounded-full bg-black/60 px-2 py-0.5 md-typescale-label-medium font-bold tabular-nums text-white"
                        >
                            {formatDuration(lesson.durationSec)}
                        </span>
                    </div>
                )}
                <MediaProvider />
                <DefaultVideoLayout icons={defaultLayoutIcons} />
            </MediaPlayer>
        </>
    )
}

export function VideoPlayer(props: Props) {
    return (
        <PlayerErrorBoundary
            fallback={
                <div
                    role="alert"
                    className="flex aspect-video w-full flex-col items-center justify-center gap-2 rounded-2xl bg-slate-900 px-4 text-center text-white"
                >
                    <p className="md-typescale-body-large font-bold">تعذّر تشغيل الفيديو</p>
                    <p className="md-typescale-body-medium text-white/70">
                        يرجى المحاولة مجدداً أو اختيار محاضرة أخرى.
                    </p>
                </div>
            }
        >
            <VideoPlayerInner {...props} />
        </PlayerErrorBoundary>
    )
}