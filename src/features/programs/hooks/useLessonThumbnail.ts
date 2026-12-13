'use client'

import { useQuery } from '@tanstack/react-query'

import type { Lesson } from '../types'
import { getLessonThumbnail } from '../lib/thumbnails'

/**
 * Async thumbnail loader with memory + disk caching (TanStack Query on top of
 * the Cache API layer in lib/thumbnails). Only fetches when `enabled` — the
 * panel enables it for windowed (near-viewport) items, so off-screen items
 * never trigger loads or captures.
 */
export function useLessonThumbnail(lesson: Lesson | null, enabled: boolean) {
    return useQuery({
        queryKey: ['lesson-thumbnail', lesson?.id],
        queryFn: () => getLessonThumbnail(lesson as Lesson),
        enabled: enabled && lesson !== null,
        staleTime: Infinity,
        gcTime: 30 * 60 * 1000,
        retry: false,
        refetchOnWindowFocus: false,
    })
}
