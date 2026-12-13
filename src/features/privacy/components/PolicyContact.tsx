import { Mail } from 'lucide-react'
import type { PolicyContact } from '../schema'

type Props = {
    channels: PolicyContact[]
    heading: string
    responseTime: string
}

export function PolicyContact({ channels, heading, responseTime }: Props) {
    return (
        <div className="mt-8 rounded-2xl border border-ink/20 bg-linear-to-bl from-ink/8 to-accent-green/8 px-5 py-6 sm:px-7 sm:py-7">
            <h3 className="md-typescale-body-medium font-bold text-ink sm:md-typescale-body-large">
                {heading}
            </h3>
            <p className="mt-1.5 md-typescale-label-large leading-7 text-secondary-gray">{responseTime}</p>

            <ul className="mt-5 flex flex-col gap-4">
                {channels.map((channel) => (
                    <li key={channel.email} className="flex items-start gap-3">
                        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-surface-card text-green-leaf shadow-sm">
                            <Mail size={15} aria-hidden="true" />
                        </span>
                        <span className="flex flex-col gap-0.5">
                            <span className="md-typescale-label-medium font-bold text-muted">
                                {channel.label}
                            </span>
                            <a
                                href={`mailto:${channel.email}`}
                                className="w-fit md-typescale-body-medium font-bold text-ink underline decoration-ink/40 underline-offset-4 transition hover:decoration-ink"
                            >
                                {channel.email}
                            </a>
                            {channel.note && (
                                <span className="md-typescale-label-medium leading-6 text-muted">
                                    {channel.note}
                                </span>
                            )}
                        </span>
                    </li>
                ))}
            </ul>
        </div>
    )
}