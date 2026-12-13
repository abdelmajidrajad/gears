import { PROFILE_SKELETON } from '../labels'

export function ProfileSkeleton() {
    return (
        <main className="min-h-screen bg-surface-page pt-16 pb-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" role="status" aria-busy="true">
                <span className="sr-only">{PROFILE_SKELETON.ariaLoading}</span>

                <div className="mt-6">
                    <div className="overflow-hidden rounded-3xl border border-divider bg-surface-card shadow-[0_8px_30px_-18px_rgba(15,23,42,0.18)]">
                        <div className="h-28 w-full animate-pulse rounded-t-3xl bg-ink/10" />
                        <div className="px-5 pb-6 sm:px-8 sm:pb-8">
                            <div className="-mt-14 flex flex-col gap-4 sm:-mt-14 sm:flex-row sm:items-end sm:gap-6">
                                <div className="h-[88px] w-[88px] shrink-0 animate-pulse rounded-2xl bg-ink/10" />
                                <div className="min-w-0 flex-1 space-y-2">
                                    <div className="h-3 w-20 animate-pulse rounded-full bg-ink/10" />
                                    <div className="h-7 w-56 animate-pulse rounded-xl bg-ink/10" />
                                    <div className="h-3 w-40 animate-pulse rounded-full bg-ink/10" />
                                </div>
                                <div className="h-9 w-36 animate-pulse rounded-full bg-ink/10" />
                            </div>
                            <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
                                {Array.from({ length: 4 }).map((_, i) => (
                                    <div
                                        key={i}
                                        className="h-16 animate-pulse rounded-2xl border border-divider bg-surface-card-alt"
                                    />
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-8 flex gap-1 border-b border-divider">
                    {Array.from({ length: 4 }).map((_, i) => (
                        <div
                            key={i}
                            className="h-10 w-24 animate-pulse rounded-b-lg bg-ink/10"
                        />
                    ))}
                </div>

                <div className="mt-8 space-y-12">
                    <div className="space-y-4">
                        <div className="h-64 animate-pulse overflow-hidden rounded-2xl border border-divider bg-surface-card-alt" />
                    </div>
                    <div className="space-y-4">
                        <div className="h-6 w-48 animate-pulse rounded-xl bg-ink/10" />
                        <div className="flex gap-4 overflow-hidden">
                            {Array.from({ length: 3 }).map((_, i) => (
                                <div
                                    key={i}
                                    className="h-48 w-72 shrink-0 animate-pulse rounded-2xl border border-divider bg-surface-card-alt"
                                />
                            ))}
                        </div>
                    </div>
                    <div className="space-y-4">
                        <div className="h-6 w-48 animate-pulse rounded-xl bg-ink/10" />
                        <div className="flex gap-4 overflow-hidden">
                            {Array.from({ length: 2 }).map((_, i) => (
                                <div
                                    key={i}
                                    className="h-48 w-72 shrink-0 animate-pulse rounded-2xl border border-divider bg-surface-card-alt"
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </main>
    )
}
