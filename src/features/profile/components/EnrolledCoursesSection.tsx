import { EmptyState } from '@/src/features/landing/components/EmptyState'
import { useReveal } from '@/src/features/landing/hooks/useReveal'
import { ENROLLED_COURSE, SECTION } from '../labels'
import type { EnrolledCourse } from '../types'
import { CourseCarousel } from './CourseCarousel'
import { EnrolledCourseCard } from './EnrolledCourseCard'

type Props = {
    courses: EnrolledCourse[]
    layout?: 'carousel' | 'grid'
    className?: string
}

export function EnrolledCoursesSection({ courses, layout = 'grid', className = '' }: Props) {
    const { ref, revealed } = useReveal<HTMLDivElement>()
    return (
        <section
            id="enrolled-courses"
            aria-labelledby="enrolled-courses-heading"
            className={className}
        >
            <h2
                id="enrolled-courses-heading"
                className="md-typescale-body-large font-bold text-ink"
            >
                {SECTION.D.title}
            </h2>
            {courses.length === 0 ? (
                <div className="mt-4">
                    <EmptyState
                        title={ENROLLED_COURSE.empty.title}
                        description={ENROLLED_COURSE.empty.description}
                    />
                </div>
            ) : layout === 'carousel' ? (
                <div className="mt-4">
                    <CourseCarousel
                        id="enrolled-courses-scroller"
                        ariaLabel={SECTION.D.aria}
                    >
                        {courses.map((course) => (
                            <EnrolledCourseCard key={course.id} course={course} />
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
                        <EnrolledCourseCard key={course.id} course={course} />
                    ))}
                </div>
            )}
        </section>
    )
}
