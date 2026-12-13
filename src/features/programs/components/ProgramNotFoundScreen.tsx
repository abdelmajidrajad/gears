import Link from 'next/link'
import { ChevronRight } from 'lucide-react'

/**
 * Branded "program not found" screen. Kept as a standalone server
 * component (no hooks, no client module imports) so it can be rendered
 * from a not-found boundary reliably.
 */
export function ProgramNotFoundScreen() {
    return (
        <div className="min-h-screen bg-surface-page">
            <div className="pt-[var(--nav-h)]">
                <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
                    <Link
                        href="/all-programs"
                        className="inline-flex items-center gap-1 rounded-full px-2 py-1 md-typescale-label-medium text-muted hover:bg-surface-card-alt hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring-brand)]"
                    >
                        <ChevronRight size={14} />
                        العودة إلى جميع البرامج
                    </Link>
                </div>
            </div>
            <div className="mx-auto flex max-w-xl flex-col items-center gap-4 px-4 py-16 text-center sm:px-6 lg:px-8">
                <h1 className="md-typescale-headline-small font-bold text-ink">البرنامج غير موجود</h1>
                <p className="md-typescale-body-large text-secondary-gray">
                    عذراً، لم نتمكن من العثور على هذا البرنامج. قد يكون قد أُزيل أو تم تغيير
                    عنوانه.
                </p>
                <Link
                    href="/all-programs"
                    className="mt-2 inline-flex items-center justify-center rounded-full bg-teal px-5 py-2.5 md-typescale-body-medium font-bold text-brand-indigo shadow-[0_8px_24px_-8px_rgba(var(--color-accent-green-rgb),0.28)] transition-colors hover:bg-accent-green-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring-brand)]"
                >
                    استعرض البرامج
                </Link>
            </div>
        </div>
    )
}
