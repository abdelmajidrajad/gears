import { cn } from '@/src/components/Button'

type Props = {
    count?: number
    className?: string
}

/**
 * Loading placeholder that mirrors `ProductCard` row-for-row so the grid does
 * not shift when real content arrives (CLS ≈ 0).
 *
 * Row heights are derived from the same type-scale metrics the real card uses:
 * category  label-small line   = 22px
 * title     title-small line   = 26px — 2 lines on mobile (183px cards),
 *           1 line on sm+ (309px cards), matching current ProductCard content
 * stars     ★ glyph row        ≈ 30px
 * price     baseline row       ≈ 32px
 * actions   sm button (min-h-10) = 40px (+ mt-3)
 * Body: p-4 / gap-2 — same rhythm as the card body.
 * Keep this file in sync whenever `ProductCard` layout changes.
 */
function SkeletonCard() {
    return (
        <div className="overflow-hidden rounded-2xl border border-divider bg-surface-card shadow-elevation-1">
            {/* Image container — same 4:3 slot as ProductCard's <Link> */}
            <div className="aspect-[4/3] w-full animate-pulse bg-ink/10" />
            <div className="flex flex-col gap-2 p-4">
                <div className="h-[22px] w-1/4 animate-pulse rounded bg-ink/10" />
                <div className="h-[52px] w-3/4 animate-pulse rounded bg-ink/10 sm:h-[26px]" />
                <div className="h-[30px] w-24 animate-pulse rounded bg-ink/10" />
                <div className="mt-auto h-[32px] w-24 animate-pulse rounded bg-ink/10" />
                <div className="mt-3 flex items-center gap-2">
                    <div className="h-10 w-10 shrink-0 animate-pulse rounded-xl bg-ink/10" />
                    <div className="h-10 flex-1 animate-pulse rounded-xl bg-ink/10" />
                </div>
            </div>
        </div>
    )
}

export function SkeletonGrid({ count = 8, className }: Props) {
    return (
        <div
            role="status"
            aria-label="جاري التحميل"
            aria-live="polite"
            className={cn(
                'grid grid-cols-2 gap-4 sm:grid-cols-3',
                className,
            )}
        >
            {Array.from({ length: count }).map((_, i) => (
                <SkeletonCard key={i} />
            ))}
        </div>
    )
}
