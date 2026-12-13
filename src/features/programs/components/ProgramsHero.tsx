import { PageHero } from '@/src/components/PageHero/PageHero'
import { STATUS_LABELS } from '../labels'

type Props = {
    totalCount: number
    enrollableCount: number
    followableCount: number
}

export function ProgramsHero({ totalCount, enrollableCount, followableCount }: Props) {
    return (
        <PageHero
            eyebrow="برامج الأكاديمية"
            eyebrowAccent="bar"
            eyebrowAccentColor="var(--color-green-leaf)"
            title="برامج يمكنك الانتساب لها ومتابعتنا"
            titleSize="md"
            subtitle="اختر بين الانتساب المباشر إلى أحد برامجنا الأكاديمية أو متابعة محتوى متجدد يصلك كل أسبوع. كل البرامج مجانية وتُقدَّم بنخبة من المحاضرين."
            contentAlign="start"
            showDotGrid
            showSvgBlob
            stats={[
                { value: enrollableCount, label: STATUS_LABELS.enrollable.short, dotColor: 'bg-emerald-500' },
                { value: followableCount, label: STATUS_LABELS.followable.short, dotColor: 'bg-amber-500' },
                { value: totalCount, label: 'إجمالي البرامج', dotColor: 'bg-gray-400' },
            ]}
        />
    )
}