import { AlertTriangle, RefreshCw, RotateCcw } from 'lucide-react'
import { Button } from '@/src/components/Button'
import { PROFILE_ERROR } from '../labels'

type Props = {
    onRetry: () => void
}

export function ProfileError({ onRetry }: Props) {
    return (
        <main className="min-h-screen bg-surface-page pt-16 pb-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div
                    role="alert"
                    className="mx-auto mt-16 flex max-w-md flex-col items-center gap-4 rounded-2xl border border-divider bg-surface-card px-6 py-10 text-center shadow-[0_8px_30px_-18px_rgba(15,23,42,0.18)]"
                >
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-amber-100 text-amber-600">
                        <AlertTriangle size={20} aria-hidden />
                    </span>
                    <h1 className="md-typescale-body-large font-bold text-ink">
                        {PROFILE_ERROR.title}
                    </h1>
                    <p className="md-typescale-body-medium text-secondary-gray">{PROFILE_ERROR.description}</p>
                    <div className="mt-2 flex flex-col gap-2 sm:flex-row">
                        <Button
                            type="button"
                            onClick={onRetry}
                            size="lg"
                            icon={RotateCcw}
                            iconSize={14}
                            iconPosition="start"
                            className="font-bold"
                        >
                            {PROFILE_ERROR.retryCta}
                        </Button>
                        <Button
                            type="button"
                            onClick={() => window.location.reload()}
                            tone="neutral"
                            size="lg"
                            icon={RefreshCw}
                            iconSize={14}
                            iconPosition="start"
                            className="border-brand-text/25 font-bold text-brand-text hover:border-brand-text/50 hover:bg-brand/5"
                        >
                            {PROFILE_ERROR.reloadCta}
                        </Button>
                    </div>
                </div>
            </div>
        </main>
    )
}
