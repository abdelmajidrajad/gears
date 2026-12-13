import { Text, Title } from '@/src/components/typography'

type SectionHeaderProps = {
    eyebrow?: string
    title: string
    subtitle?: string
    align?: 'start' | 'center'
    action?: React.ReactNode
}

export function SectionHeader({ eyebrow, title, subtitle, align = 'start', action }: SectionHeaderProps) {
    const alignment = align === 'center' ? 'items-center text-center' : 'items-start text-start'
    return (
        <div className={`flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between ${align === 'center' ? 'sm:flex-col' : ''}`}>
            <div className={`flex flex-col gap-2 ${alignment}`}>
                {eyebrow && (
                    <span className="inline-flex items-center gap-1.5 self-start rounded-[20em] bg-ink/15 px-3 py-1 md-typescale-label-small font-extrabold uppercase text-ink">
                        <span className="h-1 w-6 rounded-[20em] bg-brand-indigo" />
                        {eyebrow}
                    </span>
                )}
                    <Title level={2} className="md-typescale-headline-small font-extrabold leading-tight text-ink sm:md-typescale-title-large lg:md-typescale-display-small">
                    {title}
                </Title>
                {subtitle && (
                    <Text variant="body-sm" className={`max-w-2xl leading-5 text-secondary-gray ${align === 'center' ? 'mx-auto' : ''}`}>
                        {subtitle}
                    </Text>
                )}
            </div>
            {action && <div className="shrink-0">{action}</div>}
        </div>
    )
}