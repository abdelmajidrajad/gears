import { Suspense } from 'react'
import ProfilePage from '@/src/features/profile/pages/ProfilePage'
import { ProfileSkeleton } from '@/src/features/profile/components/ProfileSkeleton'
import { PAGE_META } from '@/src/features/profile/labels'

export const metadata = {
    title: PAGE_META.title,
    description: PAGE_META.description,
}

export default function ProfileRoute() {
    return (
        <Suspense fallback={<ProfileSkeleton />}>
            <ProfilePage />
        </Suspense>
    )
}
