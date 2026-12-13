import { ArrowLeft } from 'lucide-react'
import { FAB } from '../labels'

const HREF = '/all-programs'

export function FloatingActionButton() {
    return (
        <a
            href={HREF}
            aria-label={FAB.aria}
            className="fixed inset-x-4 bottom-4 z-30 flex items-center justify-center gap-2 rounded-full bg-teal px-6 py-3.5 md-typescale-body-medium font-bold text-brand-indigo shadow-[0_12px_32px_-10px_rgba(var(--color-accent-green-rgb),0.30)] transition-colors hover:bg-accent-green-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring-brand)] lg:hidden"
        >
            {FAB.label}
            <ArrowLeft size={16} aria-hidden />
        </a>
    )
}
