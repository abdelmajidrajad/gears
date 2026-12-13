'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { PROGRAMS } from '../data/programs'
import type { ProgramFilters } from '../types'
import { NavBar } from '@/src/features/landing/components/NavBar'
import { useAuthState } from '@/src/features/landing/hooks/useAuthState'
import { ProgramsHero } from '../components/ProgramsHero'
import { FilterBar } from '../components/FilterBar'
import { ProgramsMeta } from '../components/ProgramsMeta'
import { ProgramsGrid } from '../components/ProgramsGrid'

const ARABIC_DIACRITICS = /[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED]/g
const normalizeArabic = (s: string) =>
    s.normalize('NFKD').replace(ARABIC_DIACRITICS, '').toLowerCase()

function readFiltersFromParams(params: URLSearchParams): ProgramFilters {
    const status = params.get('status')
    const sort = params.get('sort')
    const allowedStatus: ProgramFilters['status'][] = ['all', 'enrollable', 'followable', 'upcoming']
    const allowedSort: ProgramFilters['sort'][] = ['newest', 'most-students', 'highest-rated']
    return {
        query: params.get('q') ?? '',
        status: (allowedStatus as readonly string[]).includes(status ?? '') ? (status as ProgramFilters['status']) : 'all',
        sort: (allowedSort as readonly string[]).includes(sort ?? '') ? (sort as ProgramFilters['sort']) : 'newest',
    }
}

export default function AllProgramsPage() {
    const router = useRouter()
    const searchParams = useSearchParams()
    const auth = useAuthState()

    const [filters, setFiltersState] = useState<ProgramFilters>(
        () => readFiltersFromParams(searchParams),
    )

    const setFilters = (next: ProgramFilters | ((prev: ProgramFilters) => ProgramFilters)) => {
        setFiltersState((prev) => (typeof next === 'function' ? next(prev) : next))
    }

    const firstRenderRef = useRef(true)
    useEffect(() => {
        if (firstRenderRef.current) {
            firstRenderRef.current = false
            return
        }
        const params = new URLSearchParams()
        if (filters.query) params.set('q', filters.query)
        if (filters.status !== 'all') params.set('status', filters.status)
        if (filters.sort !== 'newest') params.set('sort', filters.sort)
        const query = params.toString()
        const current = searchParams.toString()
        if (query === current) return
        router.replace(query ? `/all-programs?${query}` : '/all-programs', { scroll: false })
    }, [filters, router, searchParams])

    const displayedPrograms = useMemo(() => {
        let result = [...PROGRAMS]

        if (filters.query) {
            const q = normalizeArabic(filters.query)
            result = result.filter(
                (p) =>
                    normalizeArabic(p.titleAr).includes(q) ||
                    normalizeArabic(p.descriptionAr).includes(q) ||
                    p.titleEn.toLowerCase().includes(q) ||
                    p.descriptionEn.toLowerCase().includes(q),
            )
        }
        if (filters.status !== 'all') {
            result = result.filter((p) => p.status === filters.status)
        }

        switch (filters.sort) {
            case 'most-students':
                result.sort((a, b) => b.studentsCount - a.studentsCount)
                break
            case 'highest-rated':
                result.sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0))
                break
            case 'newest':
                result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
                break
            default:
                break
        }

        return result
    }, [filters])

    const totals = useMemo(() => {
        const enrollable = PROGRAMS.filter((p) => p.status === 'enrollable').length
        const followable = PROGRAMS.filter((p) => p.status === 'followable').length
        const upcoming = PROGRAMS.filter((p) => p.status === 'upcoming').length
        return { enrollable, followable, upcoming, total: PROGRAMS.length }
    }, [])

    return (
        <main className="min-h-screen bg-surface-page text-ink">
            <NavBar auth={auth} onEnterApp={() => router.push('/login')} forceTransparent />
            <ProgramsHero
                totalCount={totals.total}
                enrollableCount={totals.enrollable}
                followableCount={totals.followable}
            />
            <FilterBar
                filters={filters}
                onFilterChange={setFilters}
                resultCount={displayedPrograms.length}
            />
            <div className="mx-auto max-w-7xl px-4 pb-16 pt-6 sm:px-6 lg:px-8">
                <ProgramsMeta
                    displayedCount={displayedPrograms.length}
                    enrollableCount={totals.enrollable}
                    followableCount={totals.followable}
                    upcomingCount={totals.upcoming}
                />
                <ProgramsGrid programs={displayedPrograms} />
            </div>
            <footer className="border-t border-divider bg-surface-card">
                <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-6 md-typescale-label-medium text-secondary-gray sm:flex-row sm:px-6 lg:px-8">
                    <span>© {new Date().getFullYear()} أكاديمية غراس العلم. جميع الحقوق محفوظة.</span>
                </div>
            </footer>
        </main>
    )
}