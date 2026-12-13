import { Info } from 'lucide-react'
import type { PolicyBlock, PolicySection } from '../schema'

type Props = {
    section: PolicySection
    index: number
}

function Block({ block }: { block: PolicyBlock }) {
    if (block.kind === 'paragraph') {
        return <p className="mt-3 md-typescale-body-medium leading-5 text-secondary-gray sm:md-typescale-body-medium">{block.text}</p>
    }

    if (block.kind === 'subheading') {
        return (
            <h3 className="mt-6 md-typescale-body-medium font-bold text-ink sm:md-typescale-body-large print:break-after-avoid">
                {block.text}
            </h3>
        )
    }

    if (block.kind === 'note') {
        return (
            <p className="mt-5 flex items-start gap-2 rounded-lg border border-ink/20 bg-ink/8 px-3 py-2.5 md-typescale-label-large leading-7 text-ink">
                <Info size={15} className="mt-1 shrink-0 text-green-leaf" aria-hidden="true" />
                <span>{block.text}</span>
            </p>
        )
    }

    return (
        <ul className="mt-3 flex flex-col gap-2">
            {block.items.map((item, itemIndex) => (
                <li key={itemIndex} className="flex items-start gap-2 md-typescale-body-medium leading-5 text-secondary-gray sm:md-typescale-body-medium print:break-inside-avoid">
                    <span
                        aria-hidden="true"
                        className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-green"
                    />
                    <span>{item}</span>
                </li>
            ))}
        </ul>
    )
}

export function PolicySection({ section, index }: Props) {
    return (
        <section
            id={section.id}
            aria-labelledby={`${section.id}-heading`}
            role="region"
            className="scroll-mt-24 border-t border-divider pt-8 first:border-t-0 first:pt-0 print:break-inside-avoid print:pt-0 print:mt-6"
        >
            <div className="flex items-baseline gap-3">
                <span className="md-typescale-label-medium font-bold tabular-nums text-green-leaf/70" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                </span>
                <h2
                    id={`${section.id}-heading`}
                    className="md-typescale-body-large font-bold leading-7 text-ink sm:md-typescale-title-medium print:break-after-avoid"
                >
                    {section.title}
                </h2>
            </div>

            <div className="mt-1">
                {section.blocks.map((block, blockIndex) => (
                    <Block key={blockIndex} block={block} />
                ))}
            </div>
        </section>
    )
}