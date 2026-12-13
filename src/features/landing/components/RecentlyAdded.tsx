'use client'

import { AccordionGallery } from './AccordionGallery'
import { SectionHeader } from './SectionHeader'
import type { AuthState } from '../schema'

type Props = {
    auth: AuthState
    onEnterApp: () => void
}

export function RecentlyAdded({ auth, onEnterApp }: Props) {
    return (
        <section id="recent" className="bg-surface-page py-10 md:py-14 sm:py-20">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <SectionHeader
                    eyebrow="جديد"
                    title="برامجنا"
                    subtitle="أحدث ما أُضيف إلى المنصة. سجّل دخولك للوصول إليها مجاناً."
                />

                <div className="mt-8">
                    <AccordionGallery
                        auth={auth}
                        onEnterApp={onEnterApp}
                    />
                </div>
            </div>
        </section>
    )
}