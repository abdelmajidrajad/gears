'use client'

import { useId } from 'react'
import { EmptyState } from '@/src/features/landing/components/EmptyState'
import { useReveal } from '@/src/features/landing/hooks/useReveal'
import type { Program } from '../types'
import { ProgramCard } from './ProgramCard'

type Props = {
    programs: Program[]
}

export function ProgramsGrid({ programs }: Props) {
    const headingId = useId()
    const { ref, revealed } = useReveal<HTMLDivElement>({ threshold: 0.05 })

    if (programs.length === 0) {
        return (
            <section aria-label="قائمة البرامج" className="mt-2">
                <h2 id={headingId} className="sr-only">
                    عرض 0 برنامج
                </h2>
                <div role="status">
                    <EmptyState
                        title="لم يتم العثور على برامج تطابق بحثك"
                        description="جرّب تعديل كلمات البحث أو إعادة ضبط التصفية لاستكشاف المزيد من البرامج."
                    />
                </div>
            </section>
        )
    }

    return (
        <section aria-label="قائمة البرامج" className="mt-2">
            <h2 id={headingId} className="sr-only">
                عرض {programs.length} برنامج
            </h2>
            <div
                ref={ref}
                className={`reveal-stagger grid gap-6 sm:grid-cols-2 lg:grid-cols-3 ${revealed ? 'is-revealed' : ''}`}
            >
                {programs.map((p) => (
                    <ProgramCard key={p.id} program={p} />
                ))}
            </div>
        </section>
    )
}