import {
    Calendar,
    Clock,
    GraduationCap,
    Layers,
    MonitorPlay,
    Users,
    Wallet,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

import type { ProgramBrief } from '../types'
import { PROGRAM_INFO_LABELS } from '../labels'

type Chip = { icon: LucideIcon; label: string }

function buildChips(brief: ProgramBrief): Chip[] {
    const out: Chip[] = []
    if (brief.duration) out.push({ icon: Clock, label: brief.duration })
    if (brief.cadence) out.push({ icon: Calendar, label: brief.cadence })
    if (brief.audience) out.push({ icon: Users, label: brief.audience })
    if (typeof brief.levels === 'number') {
        out.push({
            icon: Layers,
            label: `${brief.levels} ${brief.levels === 1 ? 'مستوى' : 'مستويات'}`,
        })
    }
    if (brief.format) out.push({ icon: MonitorPlay, label: brief.format })
    if (brief.feeSummary) out.push({ icon: Wallet, label: brief.feeSummary })
    return out
}

type Props = {
    brief?: ProgramBrief
}

export function ProgramBriefChips({ brief }: Props) {
    if (!brief) return null
    const chips = buildChips(brief)
    if (chips.length === 0) return null

    return (
        <section
            aria-labelledby="program-brief-heading"
            className="rounded-3xl border border-divider bg-surface-card p-5 shadow-sm sm:p-6"
        >
            <div className="flex items-center gap-2 pb-3">
                <span
                    aria-hidden
                    className="flex h-7 w-7 items-center justify-center rounded-full bg-teal/10 text-green-leaf"
                >
                    <GraduationCap size={14} aria-hidden />
                </span>
                <h2
                    id="program-brief-heading"
                    className="md-typescale-body-medium font-bold text-ink"
                >
                    {PROGRAM_INFO_LABELS.briefHeading}
                </h2>
            </div>
            <ul role="list" className="flex flex-wrap gap-2.5">
                {chips.map((c, i) => {
                    const Icon = c.icon
                    return (
                        <li key={i}>
                            <span className="inline-flex items-center gap-2 rounded-full border border-divider bg-surface-subtle/60 px-3 py-1.5 md-typescale-label-medium font-bold text-ink shadow-sm">
                                <Icon
                                    size={14}
                                    aria-hidden
                                    className="text-green-leaf"
                                />
                                {c.label}
                            </span>
                        </li>
                    )
                })}
            </ul>
        </section>
    )
}
