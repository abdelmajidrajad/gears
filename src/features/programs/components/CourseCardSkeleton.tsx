export function CourseCardSkeleton() {
    return (
        <div
            aria-hidden
            className="flex h-full flex-col overflow-hidden rounded-3xl border border-divider/80 bg-surface-card shadow-[0_8px_30px_-18px_rgba(15,23,42,0.18)]"
        >
            <div className="relative aspect-[16/9] overflow-hidden">
                <div className="absolute inset-0 bg-ink/10 animate-pulse" />
                <div className="shimmer absolute inset-0" />
            </div>
            <div className="flex flex-1 flex-col gap-3 p-6">
                <div className="h-5 w-3/4 rounded bg-ink/10 animate-pulse" />
                <div className="space-y-2">
                    <div className="h-3.5 w-full rounded bg-ink/10 animate-pulse" />
                    <div className="h-3.5 w-5/6 rounded bg-ink/10 animate-pulse" />
                </div>
                <div className="mt-2 h-3 w-1/2 rounded bg-ink/10 animate-pulse" />
            </div>
        </div>
    )
}