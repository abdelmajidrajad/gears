'use client'

import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { Search, X } from 'lucide-react'
import type { ProgramFilters, ProgramStatusFilter, ProgramSort } from '../types'
import { STATUS_LABELS } from '../labels'

type Props = {
    filters: ProgramFilters
    onFilterChange: (next: ProgramFilters | ((prev: ProgramFilters) => ProgramFilters)) => void
    resultCount: number
}

const STATUS_OPTIONS: { id: ProgramStatusFilter; label: string }[] = [
    { id: 'all', label: 'الكل' },
    { id: 'enrollable', label: STATUS_LABELS.enrollable.short },
    { id: 'followable', label: STATUS_LABELS.followable.short },
    { id: 'upcoming', label: STATUS_LABELS.upcoming.short },
]

const SORT_OPTIONS: { id: ProgramSort; label: string }[] = [
    { id: 'newest', label: 'الأحدث' },
    { id: 'most-students', label: 'الأكثر طلاباً' },
    { id: 'highest-rated', label: 'الأعلى تقييماً' },
]

const SCROLL_THRESHOLD = 40

export function FilterBar({ filters, onFilterChange, resultCount }: Props) {
    const [scrolledPast, setScrolledPast] = useState(false)
    const [localQuery, setLocalQuery] = useState(filters.query)
    const lastSyncedQueryRef = useRef(filters.query)
    const searchRef = useRef<HTMLInputElement | null>(null)
    const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null)
    const statusRefs = useRef<(HTMLButtonElement | null)[]>([])

    useEffect(() => {
        const onScroll = () => setScrolledPast(window.scrollY > SCROLL_THRESHOLD)
        onScroll()
        window.addEventListener('scroll', onScroll, { passive: true })
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    useEffect(() => {
        if (filters.query !== lastSyncedQueryRef.current) {
            lastSyncedQueryRef.current = filters.query
            setLocalQuery(filters.query)
        }
    }, [filters.query])

    useEffect(() => {
        return () => {
            if (debounceRef.current) clearTimeout(debounceRef.current)
        }
    }, [])

    function handleQueryChange(value: string) {
        setLocalQuery(value)
        if (debounceRef.current) clearTimeout(debounceRef.current)
        debounceRef.current = setTimeout(() => {
            lastSyncedQueryRef.current = value
            onFilterChange((prev) => ({ ...prev, query: value }))
        }, 300)
    }

    function handleClearQuery() {
        if (debounceRef.current) clearTimeout(debounceRef.current)
        setLocalQuery('')
        lastSyncedQueryRef.current = ''
        onFilterChange((prev) => ({ ...prev, query: '' }))
        searchRef.current?.focus()
    }

    function handleQueryKey(e: KeyboardEvent<HTMLInputElement>) {
        if (e.key === 'Escape' && localQuery) {
            e.preventDefault()
            handleClearQuery()
        }
    }

    function handleStatusKey(e: KeyboardEvent<HTMLButtonElement>, index: number) {
        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
            e.preventDefault()
            const dir = e.key === 'ArrowLeft' ? 1 : -1
            const nextIndex = (index + dir + STATUS_OPTIONS.length) % STATUS_OPTIONS.length
            statusRefs.current[nextIndex]?.focus()
        }
    }

    return (
        <div
            className={`sticky top-16 z-30 transition-all duration-300 ${
                scrolledPast
                    ? 'border-b border-divider bg-surface-card/95 shadow-sm backdrop-blur-md'
                    : 'border-b border-transparent bg-transparent'
            }`}
        >
            <nav
                aria-label="تصفية البرامج"
                className="mx-auto max-w-7xl px-4 py-3 sm:px-6 lg:px-8"
            >
                <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                    <div className="flex flex-1 flex-wrap items-center gap-2">
                        <div className="relative w-full sm:w-64">
                            <Search
                                size={14}
                                className="pointer-events-none absolute top-1/2 start-3 -translate-y-1/2 text-muted"
                                aria-hidden
                            />
                            <input
                                ref={searchRef}
                                id="programs-search"
                                name="search"
                                type="search"
                                value={localQuery}
                                onChange={(e) => handleQueryChange(e.target.value)}
                                onKeyDown={handleQueryKey}
                                placeholder="ابحث عن برنامج..."
                                aria-label="البحث عن برنامج"
                                className="w-full rounded-full border border-divider bg-surface-card py-2 ps-9 pe-9 md-typescale-body-large text-ink placeholder:text-muted focus-visible:border-brand-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring-brand)] sm:md-typescale-body-medium"
                            />
                            {localQuery && (
                                <button
                                    type="button"
                                    onClick={handleClearQuery}
                                    aria-label="مسح البحث"
                                    className="absolute top-1/2 end-2 -translate-y-1/2 rounded-full p-1.5 text-muted transition hover:bg-surface-card-alt hover:text-ink"
                                >
                                    <X size={14} />
                                </button>
                            )}
                        </div>

                        <label className="sr-only" htmlFor="programs-sort">
                            ترتيب البرامج
                        </label>
                        <select
                            id="programs-sort"
                            value={filters.sort}
                            onChange={(e) =>
                                onFilterChange((prev) => ({
                                    ...prev,
                                    sort: e.target.value as ProgramSort,
                                }))
                            }
                            aria-label="ترتيب البرامج"
                            className="rounded-full border border-divider bg-surface-card px-3 py-2 md-typescale-body-large text-ink focus-visible:border-brand-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring-brand)] sm:md-typescale-body-medium"
                        >
                            {SORT_OPTIONS.map((o) => (
                                <option key={o.id} value={o.id}>
                                    ترتيب: {o.label}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div
                        role="group"
                        aria-label="تصفية حسب الحالة"
                        className="inline-flex flex-wrap items-center gap-1 rounded-full border border-divider bg-surface-card p-1"
                    >
                        {STATUS_OPTIONS.map((opt, i) => {
                            const isActive = filters.status === opt.id
                            return (
                                <button
                                    key={opt.id}
                                    ref={(el) => {
                                        statusRefs.current[i] = el
                                    }}
                                    type="button"
                                    onClick={() =>
                                        onFilterChange((prev) => ({ ...prev, status: opt.id }))
                                    }
                                    onKeyDown={(e) => handleStatusKey(e, i)}
                                    aria-pressed={isActive}
                                    className={`rounded-full px-3 py-1.5 md-typescale-label-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring-brand)] ${
                                        isActive
                                            ? 'bg-brand font-bold text-brand-indigo shadow-sm'
                                            : 'font-medium text-secondary-gray hover:bg-surface-subtle'
                                    }`}
                                >
                                    {opt.label}
                                </button>
                            )
                        })}
                    </div>
                </div>

                <p
                    role="status"
                    aria-live="polite"
                    className="mt-2 md-typescale-label-medium text-secondary-gray"
                >
                    {resultCount === 0
                        ? 'لا توجد نتائج مطابقة'
                        : (
                              <>
                                  <span className="font-bold">{resultCount}</span> نتيجة مطابقة
                              </>
                          )}
                </p>
            </nav>
        </div>
    )
}