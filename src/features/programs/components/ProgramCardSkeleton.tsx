export function ProgramCardSkeleton() {
    return (
        <div
            aria-hidden
            className="flex h-full flex-col overflow-hidden rounded-3xl border border-divider/80 bg-surface-card shadow-[0_8px_30px_-18px_rgba(15,23,42,0.18)]"
        >
            <div className="relative aspect-[5/4] overflow-hidden">
                <div className="absolute inset-0 bg-ink/10 animate-pulse" />
                <div className="shimmer absolute inset-0" />
            </div>
            <div className="flex flex-1 flex-col gap-3 p-6">
                <div className="flex items-center gap-2">
                    <div className="h-2 w-8 rounded bg-ink/10 animate-pulse" />
                    <div className="h-px flex-1 bg-ink/10" />
                    <div className="h-2 w-8 rounded bg-ink/10 animate-pulse" />
                </div>
                <div className="space-y-2">
                    <div className="h-5 w-3/4 rounded bg-ink/10 animate-pulse" />
                    <div className="h-3.5 w-full rounded bg-ink/10 animate-pulse" />
                    <div className="h-3.5 w-5/6 rounded bg-ink/10 animate-pulse" />
                </div>
                <div className="flex gap-3">
                    <div className="h-3 w-16 rounded bg-ink/10 animate-pulse" />
                    <div className="h-3 w-12 rounded bg-ink/10 animate-pulse" />
                </div>
                <div className="h-3 w-1/2 rounded bg-ink/10 animate-pulse" />
                <div className="mt-auto h-10 w-full rounded-full bg-ink/10 animate-pulse" />
            </div>
        </div>
    )
}