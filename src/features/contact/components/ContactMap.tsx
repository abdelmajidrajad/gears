'use client'

import { DIRECTIONS_URL, MAP_EMBED_URL } from '../data/contact'
import { useReveal } from '@/src/features/landing/hooks/useReveal'
import { MapPin } from 'lucide-react'

export function ContactMap({ className }: { className?: string }) {
    const { ref, revealed } = useReveal<HTMLDivElement>()

    return (
        <div ref={ref} className={`reveal ${revealed ? 'is-revealed' : ''} ${className ?? ''}`}>
            <div className="overflow-hidden rounded-2xl border border-divider">
                <iframe
                    src={MAP_EMBED_URL}
                    title="خريطة موقع أكاديمية غراس العلم"
                    aria-label="خريطة موقع أكاديمية غراس العلم"
                    className="h-56 w-full border-0 sm:h-64 lg:h-72"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                />
            </div>
            <div className="mt-3">
                <a
                    href={DIRECTIONS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="lift-card inline-flex items-center gap-2 rounded-xl border border-divider bg-surface-card px-4 py-2.5 md-typescale-label-large font-medium text-ink transition hover:border-brand-primary/40"
                >
                    <MapPin size={16} aria-hidden="true" className="text-brand-primary" />
                    احصل على الاتجاهات
                </a>
            </div>
        </div>
    )
}
