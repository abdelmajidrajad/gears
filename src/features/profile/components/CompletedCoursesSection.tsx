import { EmptyState } from '@/src/features/landing/components/EmptyState'
import { useReveal } from '@/src/features/landing/hooks/useReveal'
import { COMPLETED_COURSE, SECTION } from '../labels'
import type { CompletedCourse } from '../types'
import { CompletedCourseCard } from './CompletedCourseCard'
import { CourseCarousel } from './CourseCarousel'

type Props = {
    courses: CompletedCourse[]
    layout?: 'carousel' | 'grid'
    className?: string
}

export function CompletedCoursesSection({ courses, layout = 'grid', className = '' }: Props) {
    const { ref, revealed } = useReveal<HTMLDivElement>()
    return (
        <section
            id="completed-courses"
            aria-labelledby="completed-courses-heading"
            className={className}
        >
            <h2
                id="completed-courses-heading"
                className="md-typescale-body-large font-bold text-ink"
            >
                {SECTION.E.title}
            </h2>
            {courses.length === 0 ? (
                <div className="mt-4">
                    <EmptyState
                        title={COMPLETED_COURSE.empty.title}
                        description={COMPLETED_COURSE.empty.description}
                    />
                </div>
            ) : layout === 'carousel' ? (
                <div className="mt-4">
                    <CourseCarousel
                        id="completed-courses-scroller"
                        ariaLabel={SECTION.E.aria}
                    >
                        {courses.map((course) => (
                            <CompletedCourseCard key={course.id} course={course} />
                        ))}
                    </CourseCarousel>
                </div>
            ) : (
                <div
                    ref={ref}
                    className={`reveal-stagger mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 ${
                        revealed ? 'is-revealed' : ''
                    }`}
                >
                    {courses.map((course) => (
                        <CompletedCourseCard key={course.id} course={course} />
                    ))}
                </div>
            )}
        </section>
    )
}
