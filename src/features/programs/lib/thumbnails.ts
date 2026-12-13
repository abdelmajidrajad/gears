import type { Lesson } from '../types'

/**
 * Thumbnail pipeline for playlist items.
 *
 * - YouTube lessons fetch their real poster image (`i.ytimg.com`).
 * - MP4 / native-HLS lessons are captured from the video itself via a hidden
 *   `<video crossOrigin="anonymous">` element + canvas (all current sources
 *   serve `access-control-allow-origin: *`).
 * - Results are cached in memory (object URLs, deduped across items) and on
 *   disk (Cache API), so re-scrolling a long playlist is instant and repeat
 *   visits skip capture entirely.
 * - Any failure rejects; callers render the neutral video-icon placeholder.
 */

const DISK_CACHE_NAME = 'gheras:thumbs:v1'

/** lessonId -> object URL, page-lifetime memory cache. */
const memoryUrls = new Map<string, string>()

let diskCachePromise: Promise<Cache | null> | null = null

function openDiskCache(): Promise<Cache | null> {
    if (typeof caches === 'undefined') return Promise.resolve(null)
    diskCachePromise ??= caches
        .open(DISK_CACHE_NAME)
        .catch(() => null)
    return diskCachePromise
}

function syntheticKey(lessonId: string): string {
    if (typeof location === 'undefined') return `/__thumbs/${lessonId}`
    return `${location.origin}/__thumbs/${lessonId}`
}

function remember(key: string, blob: Blob): string {
    const existing = memoryUrls.get(key)
    if (existing) return existing
    const url = URL.createObjectURL(blob)
    memoryUrls.set(key, url)
    return url
}

async function fromDiskCache(
    cacheKey: string,
    memoryKey: string,
): Promise<string | null> {
    try {
        const cache = await openDiskCache()
        const hit = await cache?.match(cacheKey)
        if (!hit) return null
        const blob = await hit.blob()
        return remember(memoryKey, blob)
    } catch {
        return null
    }
}

async function writeDiskCache(cacheKey: string, blob: Blob): Promise<void> {
    try {
        const cache = await openDiskCache()
        await cache?.put(
            cacheKey,
            new Response(blob, {
                headers: { 'content-type': blob.type || 'image/jpeg' },
            }),
        )
    } catch {
        /* quota / privacy mode — disk cache is best-effort */
    }
}

/** Fetch a remote image as a blob object URL, caching it on disk. */
async function fetchImageBlobUrl(
    remoteUrl: string,
    memoryKey: string,
): Promise<string> {
    const cached = await fromDiskCache(remoteUrl, memoryKey)
    if (cached) return cached

    const res = await fetch(remoteUrl, { mode: 'cors' })
    if (!res.ok) throw new Error(`thumbnail http ${res.status}`)
    const blob = await res.blob()
    if (!blob.type.startsWith('image/') || blob.size === 0) {
        throw new Error('thumbnail not an image')
    }
    void writeDiskCache(remoteUrl, blob)
    return remember(memoryKey, blob)
}

/** YouTube poster candidates, tried in order. */
function youtubeCandidates(videoId: string): string[] {
    return [
        `https://i.ytimg.com/vi/${videoId}/mqdefault.jpg`,
        `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
    ]
}

/* ── Frame capture (MP4 / native HLS) ── */

const CAPTURE_TIMEOUT_MS = 15_000
const MAX_CONCURRENT_CAPTURES = 2

let activeCaptures = 0
const captureQueue: Array<() => void> = []

function acquireCaptureSlot(): Promise<void> {
    if (activeCaptures < MAX_CONCURRENT_CAPTURES) {
        activeCaptures += 1
        return Promise.resolve()
    }
    return new Promise((resolve) => {
        captureQueue.push(() => {
            activeCaptures += 1
            resolve()
        })
    })
}

function releaseCaptureSlot(): void {
    const next = captureQueue.shift()
    if (next) next()
    else activeCaptures = Math.max(0, activeCaptures - 1)
}

function nativeHlsSupported(): boolean {
    if (typeof document === 'undefined') return false
    const probe = document.createElement('video')
    return (
        probe.canPlayType('application/vnd.apple.mpegurl') !== '' ||
        probe.canPlayType('application/x-mpegURL') !== ''
    )
}

/**
 * Load just enough of the video to decode a single frame near the 10% mark,
 * center-cropped to 16:9 at 320x180. Rejects on CORS taint, unsupported
 * formats (HLS without native support), timeouts, or any capture error.
 */
function captureFrameBlobUrl(
    src: string,
    cacheKey: string,
    memoryKey: string,
): Promise<string> {
    const cached = fromDiskCache(cacheKey, memoryKey)
    // Return early on a cache hit; the load path below still runs if null.
    return cached.then((hit) => {
        if (hit) return hit
        return acquireCaptureSlot().then(
            () =>
                new Promise<string>((resolve, reject) => {
                    const video = document.createElement('video')
                    video.crossOrigin = 'anonymous'
                    video.muted = true
                    video.playsInline = true
                    video.preload = 'auto'

                    let settled = false
                    const cleanup = () => {
                        window.clearTimeout(timeout)
                        video.removeEventListener('loadedmetadata', onMetadata)
                        video.removeEventListener('seeked', onSeeked)
                        video.removeEventListener('error', onError)
                        video.removeAttribute('src')
                        video.load()
                    }
                    const settle = (fn: () => void) => {
                        if (settled) return
                        settled = true
                        cleanup()
                        releaseCaptureSlot()
                        fn()
                    }
                    const fail = (why: string) => settle(() => reject(new Error(why)))
                    const timeout = window.setTimeout(
                        () => fail('capture timeout'),
                        CAPTURE_TIMEOUT_MS,
                    )

                    const onMetadata = () => {
                        const duration = video.duration
                        if (!Number.isFinite(duration) || duration <= 0) {
                            fail('capture: bad duration')
                            return
                        }
                        const target = Math.min(
                            Math.max(duration * 0.1, 0.5),
                            Math.max(duration - 0.25, 0),
                        )
                        video.currentTime = target
                    }
                    const onSeeked = () => {
                        try {
                            const vw = video.videoWidth
                            const vh = video.videoHeight
                            if (!vw || !vh) {
                                fail('capture: no video frame')
                                return
                            }
                            // Center-crop the frame to a 16:9 canvas.
                            const targetAR = 16 / 9
                            let sw = vw
                            let sh = vw / targetAR
                            if (sh > vh) {
                                sh = vh
                                sw = vh * targetAR
                            }
                            const canvas = document.createElement('canvas')
                            canvas.width = 320
                            canvas.height = 180
                            const ctx = canvas.getContext('2d')
                            if (!ctx) {
                                fail('capture: no 2d context')
                                return
                            }
                            ctx.drawImage(
                                video,
                                (vw - sw) / 2,
                                (vh - sh) / 2,
                                sw,
                                sh,
                                0,
                                0,
                                canvas.width,
                                canvas.height,
                            )
                            canvas.toBlob(
                                (blob) => {
                                    if (!blob) {
                                        fail('capture: encode failed')
                                        return
                                    }
                                    void writeDiskCache(cacheKey, blob)
                                    settle(() => resolve(remember(memoryKey, blob)))
                                },
                                'image/jpeg',
                                0.72,
                            )
                        } catch {
                            // SecurityError from a tainted canvas = CORS failure.
                            fail('capture: tainted canvas')
                        }
                    }
                    const onError = () => fail('capture: media error')

                    video.addEventListener('loadedmetadata', onMetadata)
                    video.addEventListener('seeked', onSeeked)
                    video.addEventListener('error', onError)
                    video.src = src
                    video.load()
                }),
        )
    })
}

/**
 * Resolve a displayable thumbnail URL for a lesson. Never throws for
 * "no thumbnail available" — it rejects, and the UI renders its placeholder.
 */
export async function getLessonThumbnail(lesson: Lesson): Promise<string> {
    const memoryKey = `lesson:${lesson.id}`
    const memUrl = memoryUrls.get(memoryKey)
    if (memUrl) return memUrl

    const cacheKey = syntheticKey(lesson.id)
    const diskHit = await fromDiskCache(cacheKey, memoryKey)
    if (diskHit) return diskHit

    switch (lesson.source.type) {
        case 'youtube':
            for (const candidate of youtubeCandidates(lesson.source.videoId)) {
                try {
                    return await fetchImageBlobUrl(candidate, memoryKey)
                } catch {
                    /* try next candidate */
                }
            }
            throw new Error(`no youtube thumbnail for ${lesson.id}`)
        case 'mp4':
            return captureFrameBlobUrl(lesson.source.src, cacheKey, memoryKey)
        case 'hls':
            if (!nativeHlsSupported()) {
                throw new Error('hls capture unsupported in this browser')
            }
            return captureFrameBlobUrl(lesson.source.src, cacheKey, memoryKey)
    }
}
