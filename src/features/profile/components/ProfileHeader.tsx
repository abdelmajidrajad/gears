import { PROFILE_HEADER } from '../labels'
import type { ProfileStudent } from '../types'
import { displayName } from '../utils/initials'

type Props = {
    student: ProfileStudent
}

export function ProfileHeader({ student }: Props) {
    const name = displayName(student.nameAr, student.firstname, student.lastname)
    return (
        <header className="pt-10 sm:pt-12">
            <p className="md-typescale-label-medium font-bold text-green-leaf">{PROFILE_HEADER.eyebrow}</p>
            <h1 className="mt-2 md-typescale-headline-small font-bold text-ink">
                {name ? `${PROFILE_HEADER.greetingPrefix} ${name}` : PROFILE_HEADER.fallbackGreeting}
            </h1>
        </header>
    )
}
