import { withDash } from '../utils/format'

type Props = {
    term: string
    value?: string | null
}

export function InfoRow({ term, value }: Props) {
    const display = withDash(value ?? null)
    return (
        <div className="flex flex-col gap-1 py-3 first:pt-0 last:pb-0">
            <dt className="md-typescale-label-medium text-muted">{term}</dt>
            <dd className="md-typescale-body-medium font-bold text-ink">
                {display}
            </dd>
        </div>
    )
}
