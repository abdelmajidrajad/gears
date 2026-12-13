import { ArrowLeft } from 'lucide-react'
import { BROWSE_COURSES, CTA, SECTION } from '../labels'

type Props = {
    variant: 'floating' | 'static'
}

export function BrowseCoursesButton({ variant }: Props) {
    if (variant === 'floating') {
        return (
            <a
                href={CTA.href}
                aria-label={BROWSE_COURSES.floatingAria}
                className="fixed inset-x-4 bottom-4 z-30 flex items-center justify-center gap-2 rounded-full bg-teal px-6 py-3.5 md-typescale-body-medium font-bold text-brand-indigo shadow-[0_12px_32px_-10px_rgba(var(--color-accent-green-rgb),0.30)] transition-colors hover:bg-accent-green-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring-brand)] lg:hidden"
            >
                {BROWSE_COURSES.label}
                <ArrowLeft size={16} aria-hidden />
            </a>
        )
    }
    return (
        <section
            aria-labelledby="browse-courses-heading"
            className="mx-auto mt-12 hidden w-full max-w-7xl px-4 sm:px-6 lg:block lg:px-8"
        >
            <div className="rounded-3xl border border-divider bg-surface-card p-8 text-center shadow-[0_8px_30px_-18px_rgba(15,23,42,0.18)] sm:p-10">
                <h2 id="browse-courses-heading" className="md-typescale-body-large font-bold text-ink">
                    {SECTION.H.title}
                </h2>
                <p className="mx-auto mt-2 max-w-md md-typescale-body-medium text-muted">
                    {BROWSE_COURSES.bannerHint}
                </p>
                <a
                    href={CTA.href}
                    className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-teal px-8 py-3 md-typescale-body-medium font-bold text-brand-indigo transition-colors hover:bg-accent-green-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring-brand)]"
                >
                    {BROWSE_COURSES.label}
                    <ArrowLeft size={16} aria-hidden />
                </a>
            </div>
        </section>
    )
}
