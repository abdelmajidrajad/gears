import { Inbox } from 'lucide-react'

type EmptyStateProps = {
    title: string
    description?: string
    icon?: React.ReactNode
}

export function EmptyState({ title, description, icon }: EmptyStateProps) {
    return (
        <div className="flex flex-col items-center gap-3 rounded-[15px] border border-dashed border-divider bg-surface-card-alt px-6 py-12 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-[20em] bg-surface-card text-muted shadow-sm">
                {icon ?? <Inbox size={20} />}
            </div>
            <div>
                <p className="md-typescale-body-medium font-extrabold text-ink">{title}</p>
                {description && (
                    <p className="mt-1 md-typescale-label-medium leading-6 text-muted">{description}</p>
                )}
            </div>
        </div>
    )
}