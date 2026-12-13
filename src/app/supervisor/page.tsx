import type { Metadata } from 'next'
import SupervisorPage from '@/src/features/supervisor/pages/SupervisorPage'

export const metadata: Metadata = {
    title: 'المشرف العام الشيخ د. إبراهيم رفيق الطويل | أكاديمية غراس العلم',
    description:
        'سيرة المشرف العام لأكاديمية غراس العلم: حفظه للقرآن والمتون، تلقّيه العلم في المدينة النبوية، تدريسه في المسجد النبوي، وإجازاته العلمية.',
}

export default function SupervisorRoute() {
    return <SupervisorPage />
}