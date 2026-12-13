import { useEffect, useRef, useState } from 'react'
import { useReveal } from '@/src/features/landing/hooks/useReveal'
import { EmptyState } from '@/src/features/landing/components/EmptyState'
import { SECTION, WISHLIST_CARD, WISHLIST_REMOVE } from '../labels'
import type { WishlistItem } from '../types'
import { WishlistCard } from './WishlistCard'

type Props = {
    items: WishlistItem[]
    removingId: string | null
    removeError: string | null
    onRemove: (id: string) => void
    onClearError: () => void
}

const CONFIRM_TIMEOUT_MS = 4000
const ERROR_TIMEOUT_MS = 6000

export function WishlistSection({
    items,
    removingId,
    removeError,
    onRemove,
    onClearError,
}: Props) {
    const { ref, revealed } = useReveal<HTMLDivElement>()
    const [confirmVisible, setConfirmVisible] = useState(false)
    const previousCountRef = useRef(items.length)

    useEffect(() => {
        const previous = previousCountRef.current
        previousCountRef.current = items.length
        if (items.length >= previous) return
        setConfirmVisible(true)
        const timer = window.setTimeout(() => setConfirmVisible(false), CONFIRM_TIMEOUT_MS)
        return () => window.clearTimeout(timer)
    }, [items.length])

    useEffect(() => {
        if (!removeError) return
        const timer = window.setTimeout(onClearError, ERROR_TIMEOUT_MS)
        return () => window.clearTimeout(timer)
    }, [removeError, onClearError])

    return (
        <section id="wishlist" aria-labelledby="wishlist-heading" className="mt-12">
            <h2 id="wishlist-heading" className="md-typescale-body-large font-bold text-ink">
                {SECTION.F.title}
            </h2>
            <p role="status" className="sr-only">
                {confirmVisible ? WISHLIST_REMOVE.confirming : ''}
            </p>
            {removeError && (
                <p
                    role="alert"
                    className="mt-3 rounded-xl bg-rose-50 px-4 py-2.5 md-typescale-label-medium font-bold text-rose-700"
                >
                    {WISHLIST_REMOVE.failed}
                </p>
            )}
            {items.length === 0 ? (
                <div className="mt-4">
                    <EmptyState
                        title={WISHLIST_CARD.empty.title}
                        description={WISHLIST_CARD.empty.description}
                    />
                </div>
            ) : (
                <div
                    ref={ref}
                    className={`reveal-stagger mt-4 grid gap-3 ${revealed ? 'is-revealed' : ''}`}
                >
                    {items.map((item) => (
                        <WishlistCard
                            key={item.id}
                            item={item}
                            isRemoving={removingId === item.id}
                            onRemove={onRemove}
                        />
                    ))}
                </div>
            )}
        </section>
    )
}
