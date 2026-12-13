import { memo } from 'react'
import { ArrowUpRight, Loader2, X } from 'lucide-react'
import { WISHLIST_CARD, WISHLIST_STATUS_META } from '../labels'
import type { WishlistItem } from '../types'

type Props = {
    item: WishlistItem
    isRemoving: boolean
    onRemove: (id: string) => void
}

function WishlistCardBase({ item, isRemoving, onRemove }: Props) {
    const status = WISHLIST_STATUS_META[item.status]
    const titleId = `wishlist-${item.id}-title`
    return (
        <article
            aria-labelledby={titleId}
            className="lift-card flex flex-col gap-4 rounded-2xl border border-divider bg-surface-card p-5 shadow-[0_8px_30px_-18px_rgba(15,23,42,0.18)] sm:flex-row sm:items-center"
        >
            <div className="min-w-0 flex-1">
                <span
                    className={`badge-pop inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 md-typescale-label-medium font-bold ${status.classes}`}
                >
                    <span aria-hidden className={`h-1.5 w-1.5 rounded-full ${status.dot}`} />
                    {status.label}
                </span>
                <h3 id={titleId} className="mt-2 line-clamp-2 md-typescale-body-large font-extrabold text-ink">
                    {item.titleAr}
                </h3>
                {item.descriptionAr && (
                    <p className="mt-1 line-clamp-2 md-typescale-body-medium text-muted">
                        {item.descriptionAr}
                    </p>
                )}
            </div>
            <div className="flex shrink-0 items-center gap-2">
                <a
                    href={item.catalogUrl}
                    className="inline-flex items-center gap-1.5 rounded-full border border-brand-text/25 bg-surface-card px-4 py-2 md-typescale-label-medium font-bold text-brand-text transition-colors hover:border-brand-text/50 hover:bg-brand/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring-brand)]"
                >
                    {WISHLIST_CARD.viewCourseCta}
                    <ArrowUpRight size={13} aria-hidden />
                </a>
                <button
                    type="button"
                    onClick={() => onRemove(item.id)}
                    disabled={isRemoving}
                    aria-label={WISHLIST_CARD.ariaRemove(item.titleAr)}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-divider text-muted transition-colors hover:bg-surface-card-alt hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring-brand)] disabled:cursor-wait disabled:opacity-50"
                >
                    {isRemoving ? (
                        <Loader2 size={15} aria-hidden className="animate-spin" />
                    ) : (
                        <X size={15} aria-hidden />
                    )}
                </button>
            </div>
        </article>
    )
}

export const WishlistCard = memo(WishlistCardBase)
