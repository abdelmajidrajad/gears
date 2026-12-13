import { useReveal } from '@/src/features/landing/hooks/useReveal'
import { SECTION, STUDENT_INFO_LABELS } from '../labels'
import type { ProfileStudent } from '../types'
import { formatLongDate } from '../utils/format'
import { displayName, getInitials } from '../utils/initials'
import { Avatar } from './Avatar'
import { InfoRow } from './InfoRow'

type Props = {
    student: ProfileStudent
}

export function StudentInfoCard({ student }: Props) {
    const { ref, revealed } = useReveal<HTMLDivElement>()
    const name = displayName(student.nameAr, student.firstname, student.lastname)
    const dateOfBirth = student.dateOfBirth ? formatLongDate(student.dateOfBirth) : null
    return (
        <section id="student-info" aria-labelledby="student-info-heading" className="mt-12">
            <h2 id="student-info-heading" className="md-typescale-body-large font-bold text-ink">
                {SECTION.B.title}
            </h2>
            <div
                ref={ref}
                className={`reveal mt-4 rounded-2xl border border-divider bg-surface-card p-6 shadow-[0_8px_30px_-18px_rgba(15,23,42,0.18)] ${
                    revealed ? 'is-revealed' : ''
                }`}
            >
                <Avatar
                    name={name || student.username}
                    initials={getInitials(student.firstname, student.lastname)}
                    src={student.avatarUrl}
                    size={72}
                />
                <dl className="mt-6 divide-y divide-divider/60">
                    <InfoRow term={STUDENT_INFO_LABELS.nameAr} value={name || null} />
                    <InfoRow term={STUDENT_INFO_LABELS.email} value={student.email} />
                    <InfoRow term={STUDENT_INFO_LABELS.phone} value={student.phone} />
                    <InfoRow term={STUDENT_INFO_LABELS.telegram} value={student.telegramName} />
                    <InfoRow term={STUDENT_INFO_LABELS.dateOfBirth} value={dateOfBirth} />
                </dl>
            </div>
        </section>
    )
}
