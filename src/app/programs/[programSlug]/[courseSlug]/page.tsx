import { Suspense } from 'react'
import { notFound } from 'next/navigation'

import { getCourseBySlugs } from '@/src/features/programs/data/lookup'
import WatchPage from '@/src/features/programs/pages/WatchPage'
import { WatchPageSkeleton } from '@/src/features/programs/components/WatchPageSkeleton'
import { COURSES } from '@/src/features/programs/data/courses'
import { PROGRAMS } from '@/src/features/programs/data/programs'

type Params = { programSlug: string; courseSlug: string }

export async function generateStaticParams(): Promise<Params[]> {
    // Canonical course URLs use the program slug (e.g. /programs/gheras-sharia/usul-al-fiqh).
    return COURSES.flatMap((c) => {
        const program = PROGRAMS.find((p) => p.id === c.programId)
        if (!program) return []
        return [{ programSlug: program.slug, courseSlug: c.slug }]
    })
}

export async function generateMetadata({ params }: { params: Promise<Params> }) {
    const { programSlug, courseSlug } = await params
    const found = getCourseBySlugs(programSlug, courseSlug)
    if (!found) return {}
    return {
        title: `${found.course.titleAr} | ${found.program.titleAr} | أكاديمية غراس العلم`,
        description: found.course.descriptionAr,
    }
}

export default async function CourseRoute({
    params,
}: {
    params: Promise<Params>
}) {
    const { programSlug, courseSlug } = await params
    const found = getCourseBySlugs(programSlug, courseSlug)
    if (!found) notFound()
    return (
        <Suspense
            fallback={<WatchPageSkeleton courseTitle={found.course.titleAr} />}
        >
            <WatchPage programSlug={programSlug} courseSlug={courseSlug} />
        </Suspense>
    )
}