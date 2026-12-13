'use client'

import type { PolicySection } from '../schema'

type Props = {
    sections: PolicySection[]
    activeId?: string
    label: string
    hint: string
}

function linkClass(active: boolean) {
    return `block rounded-md border-s-2 py-1.5 ps-3 md-typescale-label-large leading-6 transition-colors ${
        active
            ? 'border-ink font-bold text-green-leaf'
            : 'border-transparent font-medium text-secondary-gray hover:border-ink/30 hover:text-ink'
    }`
}

function SectionList({
    sections,
    activeId,
}: {
    sections: PolicySection[]
    activeId?: string
}) {
    return (
        <ol className="flex flex-col gap-0.5">
            {sections.map((section) => {
                const active = section.id === activeId
                return (
                    <li key={section.id}>
                        <a
                            href={`#${section.id}`}
                            aria-current={active ? 'location' : undefined}
                            className={linkClass(active)}
                        >
                            {section.title}
                        </a>
                    </li>
                )
            })}
        </ol>
    )
}

/**
 * Quick navigation for the policy.
 *
 * On desktop it is a sticky sidebar that follows the reader down the page and
 * marks the section currently in view. On small screens the same list collapses
 * into a disclosure so it never pushes the policy itself off screen.
 */
export function PolicyToc({ sections, activeId, label, hint }: Props) {
    return (
        <>
            <details className="print:hidden rounded-xl border border-divider bg-surface-card px-4 py-3 shadow-sm lg:hidden">
                <summary className="cursor-pointer list-none md-typescale-label-large font-bold text-ink [&::-webkit-details-marker]:hidden">
                    {label}
                </summary>
                <p className="mt-2 md-typescale-label-medium leading-6 text-muted">{hint}</p>
                <div className="mt-2">
                    <SectionList sections={sections} activeId={activeId} />
                </div>
            </details>

            <div className="hidden print:hidden lg:block">
                <nav
                    aria-label={label}
                    className="sticky top-24"
                >
                    <p className="md-typescale-label-small font-bold uppercase text-green-leaf">
                        {label}
                    </p>
                    <p className="mt-2 md-typescale-label-medium leading-6 text-muted">{hint}</p>

                    <div className="mt-4 border-s border-divider ps-1">
                        <SectionList sections={sections} activeId={activeId} />
                    </div>
                </nav>
            </div>
        </>
    )
}
