import { notFound } from 'next/navigation'

import { ProgramDetailPage } from '@/src/features/programs/pages/ProgramDetailPage'
import { getProgramBySlug } from '@/src/features/programs/data/lookup'
import { PROGRAMS } from '@/src/features/programs/data/programs'

type Params = { programSlug: string }

export async function generateStaticParams(): Promise<Params[]> {
    return PROGRAMS.map((p) => ({ programSlug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<Params> }) {
    const { programSlug } = await params
    const program = getProgramBySlug(programSlug)
    if (!program) return {}
    return {
        title: `${program.titleAr} | أكاديمية غراس العلم`,
        description: program.descriptionAr,
    }
}

export default async function ProgramRoute({
    params,
}: {
    params: Promise<Params>
}) {
    const { programSlug } = await params
    const program = getProgramBySlug(programSlug)
    if (!program) notFound()
    return <ProgramDetailPage program={program} />
}