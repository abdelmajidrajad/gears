type Props = {
    courseTitle?: string
}

export function WatchPageSkeleton({ courseTitle }: Props) {
    return (
        <div className="min-h-screen bg-surface-page">
            <div className="pt-[var(--nav-h)]" />
            {/* Mirrors the WatchPage grid: stage in the 1fr track (inline
                start), rail in the fixed track (end) — explicit tracks, no
                `order` utilities. */}
            <div className="mx-auto grid max-w-7xl gap-6 px-4 pb-16 pt-6 sm:px-6 lg:grid lg:grid-cols-[minmax(0,1fr)_320px] lg:px-8">
                <section className="flex flex-col gap-4 lg:col-start-1">
                    <div className="flex items-center justify-between">
                        <div className="h-9 w-32 animate-pulse rounded-full bg-ink/10" />
                    </div>
                    <div className="aspect-video w-full animate-pulse rounded-2xl bg-ink/10" />
                    <div className="h-7 w-3/4 animate-pulse rounded bg-ink/10" />
                    <div className="h-4 w-1/2 animate-pulse rounded bg-ink/10" />
                    <div className="flex gap-2">
                        <div className="h-9 w-28 animate-pulse rounded-full bg-ink/10" />
                        <div className="h-9 w-28 animate-pulse rounded-full bg-ink/10" />
                    </div>
                </section>
                <div className="flex min-h-0 lg:col-start-2 lg:sticky lg:top-[var(--nav-h)] lg:h-[calc(100dvh-var(--nav-h))]">
                    <aside className="flex h-full min-h-0 w-full flex-col overflow-hidden rounded-2xl border border-ink/10 bg-surface-card">
                        <div className="shrink-0 border-b border-ink/10 bg-surface-subtle/60 px-4 py-3">
                            <div className="h-5 w-2/3 animate-pulse rounded bg-ink/10" />
                            <div className="mt-1 h-3 w-1/3 animate-pulse rounded bg-ink/10" />
                            {courseTitle ? (
                                <p className="sr-only">{courseTitle}</p>
                            ) : null}
                        </div>
                        <ol>
                            {[0, 1, 2, 3, 4].map((i) => (
                                <li
                                    key={i}
                                    className="flex gap-3 border-b border-ink/5 px-4 py-3 last:border-b-0"
                                >
                                    <div className="h-7 w-7 animate-pulse rounded-full bg-ink/10" />
                                    <div className="flex-1 space-y-1.5">
                                        <div className="h-3.5 w-5/6 animate-pulse rounded bg-ink/10" />
                                        <div className="h-3 w-1/3 animate-pulse rounded bg-ink/10" />
                                    </div>
                                </li>
                            ))}
                        </ol>
                    </aside>
                </div>
            </div>
        </div>
    )
}