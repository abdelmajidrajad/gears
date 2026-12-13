'use client'

import { Sparkles } from 'lucide-react'
import { ContactForm } from './ContactForm'
import { ContactCommunityBand } from './ContactCommunityBand'
import { CONTACT_CHANNELS } from '../data/contact'
import { useReveal } from '@/src/features/landing/hooks/useReveal'

export function ContactBentoGrid() {
    const { ref, revealed } = useReveal<HTMLDivElement>()

    const bot1 = CONTACT_CHANNELS.find((c) => c.id === 'telegram-bot')!
    const bot2 = CONTACT_CHANNELS.find((c) => c.id === 'telegram-support')!
    const email = CONTACT_CHANNELS.find((c) => c.id === 'email')!
    const website = CONTACT_CHANNELS.find((c) => c.id === 'website')!

    return (
        <div
            ref={ref}
            className={`grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 ${
                revealed ? 'is-revealed reveal' : 'reveal'
            }`}
        >
            <div className="order-1 flex flex-col overflow-hidden rounded-3xl border border-divider bg-surface-card p-6 sm:col-span-2 sm:p-8 lg:col-span-2 lg:row-span-2 lg:p-10">
                <div className="mb-6 flex items-center gap-2">
                    <Sparkles size={18} aria-hidden="true" className="text-brand-primary" />
                    <h2 className="md-typescale-title-large font-bold text-ink">
                        أرسل لنا رسالة
                    </h2>
                </div>
                <ContactForm />
            </div>

            <div className="order-2 sm:order-3 lg:order-2 lg:col-span-2">
                <ContactCommunityBand />
            </div>

            <div className="order-3 sm:order-4 lg:order-3 lg:col-span-2">
                <div className="flex flex-col overflow-hidden rounded-2xl border border-divider bg-surface-card p-5">
                    {[
                        { ...bot1, description: 'الرد الأسرع عبر تيليجرام' },
                        bot2,
                        email,
                        website,
                    ].map((channel) => (
                        <a
                            key={channel.id}
                            href={channel.href ?? '#'}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="lift-card group flex items-center gap-3 border-b border-divider py-3 last:border-b-0 last:pb-0 first:pt-0"
                        >
                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-primary/12">
                                <channel.icon
                                    size={18}
                                    aria-hidden="true"
                                    className="text-brand-primary"
                                />
                            </div>
                            <div className="flex-1">
                                <p className="md-typescale-label-large font-bold text-secondary-gray">
                                    {channel.label}
                                </p>
                                <p className="md-typescale-body-medium font-medium text-ink">
                                    {channel.value}
                                </p>
                            </div>
                        </a>
                    ))}
                </div>
            </div>
        </div>
    )
}
