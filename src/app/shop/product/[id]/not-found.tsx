import { PackageOpen } from 'lucide-react'
import { ButtonLink } from '@/src/components/Button'

export default function ProductNotFound() {
    return (
        <main className="flex min-h-screen items-center justify-center bg-surface-page px-4 text-ink">
            <div className="max-w-md text-center">
                <PackageOpen
                    size={64}
                    aria-hidden="true"
                    className="mx-auto text-muted"
                />
                <h1 className="mt-4 md-typescale-headline-medium font-extrabold text-ink">
                    لم نعثر على المنتج
                </h1>
                <p className="mt-2 md-typescale-body-large text-muted">
                    قد يكون قد تم حذفه أو نقله.
                </p>
                <div className="mt-6">
                    <ButtonLink href="/shop" tone="primary">
                        العودة إلى المتجر
                    </ButtonLink>
                </div>
            </div>
        </main>
    )
}