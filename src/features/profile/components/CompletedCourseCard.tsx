import { memo } from 'react'
import { Award, CircleCheck } from 'lucide-react'
import { COMPLETED_COURSE } from '../labels'
import type { CompletedCourse } from '../types'
import { formatMonthYear } from '../utils/format'
import { CertificateActions } from './CertificateActions'

type Props = {
    course: CompletedCourse
}

function CompletedCourseCardBase({ course }: Props) {
    return (
        <article
            aria-labelledby={`completed-${course.id}-title`}
            className="completed-course-poster lift-card flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 shadow-[0_8px_30px_-18px_rgba(15,23,42,0.35)]"
        >
            <div className="flex flex-1 flex-col p-5">
                <span
                    aria-hidden
                    className="badge-pop flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/15 ring-1 ring-white/30"
                >
                    <Award size={20} className="text-white" />
                </span>
                <h3
                    id={`completed-${course.id}-title`}
                    className="mt-3 line-clamp-2 md-typescale-body-large font-extrabold text-white"
                >
                    {course.titleAr}
                </h3>
                <p className="mt-1.5 inline-flex items-center gap-1.5 md-typescale-label-medium text-white/75">
                    <CircleCheck size={14} className="shrink-0 text-white/80" aria-hidden />
                    {COMPLETED_COURSE.completedPrefix} {formatMonthYear(course.completedAt)}
                </p>
            </div>
            <div className="border-t border-white/15 bg-white/10 px-5 py-4 backdrop-blur-sm">
                {course.certificate ? (
                    <CertificateActions
                        certificate={course.certificate}
                        courseTitle={course.titleAr}
                    />
                ) : (
                    <p className="inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3 py-2 md-typescale-label-medium font-medium text-white/85">
                        <Award size={14} className="shrink-0" aria-hidden />
                        {COMPLETED_COURSE.noCertificate}
                    </p>
                )}
            </div>
        </article>
    )
}

export const CompletedCourseCard = memo(CompletedCourseCardBase)
