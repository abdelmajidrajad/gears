'use client'

import { useState } from 'react'
import { Reply, Send, Star, ThumbsUp } from 'lucide-react'
import { Button, ButtonLink } from '@/src/components/Button'
import { Input } from '@/src/components/Input'
import { formatDateAr } from '../../lib/format'
import type { Review } from '../../types'

function StarsRow({ rating, size = 16 }: { rating: number; size?: number }) {
    const rounded = Math.round(rating)
    return (
        <div
            className="flex items-center gap-0.5"
            aria-label={`${rating} من 5`}
            role="img"
        >
            {Array.from({ length: 5 }).map((_, i) => {
                const filled = i < rounded
                return (
                    <Star
                        key={i}
                        size={size}
                        aria-hidden="true"
                        className={
                            filled
                                ? 'fill-accent-gold-bright text-accent-gold-bright'
                                : 'text-muted'
                        }
                    />
                )
            })}
        </div>
    )
}

function RatingPicker({
    value,
    onChange,
}: {
    value: number
    onChange: (v: number) => void
}) {
    const [hover, setHover] = useState(0)
    const shown = hover || value
    return (
        <div
            className="flex items-center gap-1"
            role="radiogroup"
            aria-label="اختر تقييماً"
            onMouseLeave={() => setHover(0)}
        >
            {Array.from({ length: 5 }).map((_, i) => {
                const filled = i < shown
                return (
                    <button
                        key={i}
                        type="button"
                        role="radio"
                        aria-checked={value === i + 1}
                        aria-label={`${i + 1} من 5`}
                        onClick={() => onChange(i + 1)}
                        onMouseEnter={() => setHover(i + 1)}
                        className="rounded p-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring-brand)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-background)]"
                    >
                        <Star
                            size={20}
                            aria-hidden="true"
                            className={
                                filled
                                    ? 'fill-accent-gold-bright text-accent-gold-bright'
                                    : 'text-muted'
                            }
                        />
                    </button>
                )
            })}
        </div>
    )
}

type Props = {
    productId: string
    initialReviews: Review[]
}

export function ReviewSection({
    productId,
    initialReviews,
}: Props) {
    const [reviews, setReviews] = useState<Review[]>(initialReviews)
    const [author, setAuthor] = useState('')
    const [text, setText] = useState('')
    const [rating, setRating] = useState(5)
    const [votes, setVotes] = useState<Record<number, number>>({})
    const [replyInputs, setReplyInputs] = useState<Record<number, string>>({})
    const [openReply, setOpenReply] = useState<Record<number, boolean>>({})

    const submitReview = (e: React.FormEvent) => {
        e.preventDefault()
        if (!author.trim() || !text.trim()) return
        const next: Review = {
            id: Date.now(),
            productId,
            author: author.trim(),
            date: new Date().toISOString().slice(0, 10),
            rating,
            text: text.trim(),
            votes: 0,
            replies: [],
        }
        setReviews((prev) => [next, ...prev])
        setAuthor('')
        setText('')
        setRating(5)
    }

    const toggleVote = (id: number) => {
        setVotes((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }))
    }

    const toggleReply = (id: number) => {
        setOpenReply((prev) => ({ ...prev, [id]: !prev[id] }))
    }

    const submitReply = (reviewId: number) => {
        const reply = replyInputs[reviewId]?.trim()
        if (!reply) return
        setReviews((prev) =>
            prev.map((r) =>
                r.id === reviewId
                    ? {
                          ...r,
                          replies: [
                              ...r.replies,
                              {
                                  id: Date.now(),
                                  author: 'الزائر',
                                  date: new Date().toISOString().slice(0, 10),
                                  text: reply,
                              },
                          ],
                      }
                    : r,
            ),
        )
        setReplyInputs((prev) => ({ ...prev, [reviewId]: '' }))
        setOpenReply((prev) => ({ ...prev, [reviewId]: false }))
    }

    const computedAverage =
        reviews.length === 0
            ? 0
            : Math.round(
                  (reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length) *
                      10,
              ) / 10

    return (
        <section
            data-visual="product-reviews"
          className="flex flex-col gap-6"
            aria-labelledby="reviews-title"
        >
            <div className="flex flex-wrap items-center justify-between gap-3">
                <h2
                    id="reviews-title"
                    className="md-typescale-title-large font-bold text-ink"
                >
                    التقييمات
                </h2>
                <div className="flex items-center gap-3">
                    <StarsRow rating={computedAverage} />
                    <span className="md-typescale-body-medium text-secondary">
                        {computedAverage} / 5
                    </span>
                    <span className="md-typescale-label-small text-muted">
                        ({reviews.length} تقييم)
                    </span>
                </div>
            </div>

            <form
                onSubmit={submitReview}
                className="flex flex-col gap-3 rounded-2xl border border-divider bg-surface-card p-4 shadow-elevation-1"
            >
                <h3 className="md-typescale-title-medium font-bold text-ink">
                    أضف تقييمك
                </h3>
                <Input
                    placeholder="اسمك"
                    value={author}
                    onChange={setAuthor}
                    aria-label="اسمك"
                    required
                />
                <div className="flex items-center gap-3">
                    <span className="md-typescale-label-medium text-secondary">
                        تقييمك:
                    </span>
                    <RatingPicker value={rating} onChange={setRating} />
                </div>
                <Input
                    size="lg"
                    placeholder="اكتب تعليقك…"
                    value={text}
                    onChange={setText}
                    aria-label="تعليقك"
                    required
                />
                <div>
                    <Button type="submit" tone="primary" icon={Send}>
                        نشر التقييم
                    </Button>
                </div>
            </form>

            <ul className="flex flex-col gap-4">
                {reviews.length === 0 ? (
                    <li className="rounded-2xl border border-divider bg-surface-card p-6 text-center">
                        <p className="md-typescale-body-medium text-muted">
                            لا توجد تقييمات بعد. كن أول من يضع تقييماً.
                        </p>
                    </li>
                ) : (
                    reviews.map((review) => {
                        const voteDelta = votes[review.id] ?? 0
                        const open = !!openReply[review.id]
                        return (
                            <li
                                key={review.id}
                                className="flex flex-col gap-3 rounded-2xl border border-divider bg-surface-card p-4 shadow-elevation-1"
                            >
                                <header className="flex flex-wrap items-center justify-between gap-2">
                                    <div className="flex flex-col gap-1">
                                        <span className="md-typescale-title-medium font-bold text-ink">
                                            {review.author}
                                        </span>
                                        <span className="md-typescale-label-small text-muted">
                                            {formatDateAr(review.date)}
                                        </span>
                                    </div>
                                    <StarsRow rating={review.rating} size={14} />
                                </header>
                                <p className="md-typescale-body-medium text-ink">
                                    {review.text}
                                </p>
                                <div className="flex items-center gap-2">
                                    <Button
                                        variant="text"
                                        tone="neutral"
                                        size="sm"
                                        onClick={() => toggleVote(review.id)}
                                        icon={ThumbsUp}
                                        aria-label="اقتراح بأنه مفيد"
                                    >
                                        مفيد ({review.votes + voteDelta})
                                    </Button>
                                    <Button
                                        variant="text"
                                        tone="neutral"
                                        size="sm"
                                        onClick={() => toggleReply(review.id)}
                                        icon={Reply}
                                        aria-label="الرد على التقييم"
                                    >
                                        رد
                                    </Button>
                                </div>
                                {open && (
                                    <div className="flex flex-col gap-2">
                                        <Input
                                            placeholder="اكتب ردك…"
                                            value={replyInputs[review.id] ?? ''}
                                            onChange={(v) =>
                                                setReplyInputs((prev) => ({
                                                    ...prev,
                                                    [review.id]: v,
                                                }))
                                            }
                                            aria-label="نص الرد"
                                        />
                                        <div>
                                            <Button
                                                size="sm"
                                                tone="primary"
                                                onClick={() => submitReply(review.id)}
                                            >
                                                إرسال
                                            </Button>
                                        </div>
                                    </div>
                                )}
                                {review.replies.length > 0 && (
                                    <ul className="ms-6 border-s border-divider ps-4">
                                        {review.replies.map((reply) => (
                                            <li
                                                key={reply.id}
                                                className="flex flex-col gap-1 py-2"
                                            >
                                                <div className="flex items-center gap-2">
                                                    <span className="md-typescale-title-medium font-bold text-ink">
                                                        {reply.author}
                                                    </span>
                                                    <span className="md-typescale-label-small text-muted">
                                                        {formatDateAr(reply.date)}
                                                    </span>
                                                </div>
                                                <p className="md-typescale-body-medium text-secondary">
                                                    {reply.text}
                                                </p>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </li>
                        )
                    })
                )}
            </ul>

            <div>
                <ButtonLink href="/shop" tone="neutral" variant="text">
                    العودة إلى المتجر
                </ButtonLink>
            </div>
        </section>
    )
}