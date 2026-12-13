import { Suspense } from 'react'
import AllProgramsPage from '@/src/features/programs/pages/AllProgramsPage'

export const metadata = {
    title: 'برامج الأكاديمية | أكاديمية غراس العلم',
    description: 'استعرض جميع برامج أكاديمية غراس العلم - برامج يمكنك الانتساب لها ومتابعتنا في العلوم الشرعية والثقافية العامة.',
}

function AllProgramsLoadingSkeleton() {
    return (
        <div className="min-h-screen bg-surface-page pt-16">
            <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
                <div className="mb-8 h-56 rounded-2xl bg-ink/10 animate-pulse sm:h-64" />
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {Array.from({ length: 6 }).map((_, i) => (
                        <div key={i} className="h-[30rem] rounded-2xl bg-ink/10 animate-pulse" />
                    ))}
                </div>
            </div>
        </div>
    )
}

export default function AllProgramsRoute() {
    return (
        <Suspense fallback={<AllProgramsLoadingSkeleton />}>
            <AllProgramsPage />
        </Suspense>
    )
}