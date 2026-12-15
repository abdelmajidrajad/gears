'use client'

import { Target, Compass, BookOpen, Users, Award, Clock } from 'lucide-react'
import { useReveal } from '../hooks/useReveal'
import { ACADEMY_MISSION, ACADEMY_NAME, ACADEMY_VISION } from '@/src/lib/academy'

const CARDS = [
    {
        icon: Compass,
        title: 'الرُّؤيّة',
        description: ACADEMY_VISION,
    },
    {
        icon: Target,
        title: 'الرسالـــة',
        description: ACADEMY_MISSION,
    },
    {
        icon: Award,
        title: 'منهجيَّة علميَّة متكاملة',
        description: 'منهجيَّة علميَّة متكاملة، تشمل علوم الوسائل والمقاصد.',
    },
    {
        icon: BookOpen,
        title: 'تقريب كتب التُّراث',
        description: 'تقريب كتب التُّراث بلغة عصريَّة.',
    },
    {
        icon: Clock,
        title: 'شروح وتشجيرات وأسئلة إثرائيَّة',
        description: 'توفير شروح وتشجيرات وأسئلة إثرائيَّة للمادَّة العلميَّة.',
    },
    {
        icon: Users,
        title: 'بيئـة تفاعليَّة حاضنة',
        description: 'توفير بيئة تفاعليَّة، وحاضنة لطلَّاب العلم، والشَّباب المسلم.',
    },
]

export function VisionSection() {
    const { ref, revealed } = useReveal<HTMLDivElement>()

    return (
        <section
            id="vision"
            className="scroll-mt-20 py-16 px-4"
            style={{ background: 'linear-gradient(180deg, var(--color-surface-page) 0%, var(--color-surface-card-alt) 100%)' }}
        >
            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-12">
                    <span className="inline-flex items-center gap-2 md-typescale-label-medium font-extrabold uppercase text-ink mb-4">
                        <span className="h-px w-6 bg-ink/50" />
                        {ACADEMY_NAME}
                        <span className="h-px w-6 bg-ink/50" />
                    </span>
                    <h2 className="md-typescale-headline-small sm:md-typescale-headline-medium font-extrabold text-ink">
                        الرُّؤيّة والرسالـــة
                    </h2>
                </div>

                <div
                    ref={ref}
                    className={`reveal-stagger-rtl ${revealed ? 'is-revealed' : ''}`}
                >
                    {/* Top Tier: Vision + Mission — large, prominent, 2-column */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-8 mb-10 md:mb-14">
                        {CARDS.slice(0, 2).map((card, index) => {
                            const Icon = card.icon
                            return (
                                <div
                                    key={index}
                                    className="reveal-item bg-surface-card-alt border border-divider rounded-[15px] p-7 md:p-10 text-center hover:bg-surface-card hover:shadow-elevation-2 transition-all duration-500 flex flex-col items-center"
                                    style={{
                                        animationDelay: `${index * 150}ms`,
                                    }}
                                >
                                    <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-gradient-to-br from-brand-indigo to-brand-indigo flex items-center justify-center mb-5 md:mb-7 shadow-elevation-2">
                                        <Icon className="w-8 h-8 md:w-10 md:h-10 text-white" />
                                    </div>
                                    <h3 className="md-typescale-title-medium md:md-typescale-headline-small font-extrabold text-ink mb-3 md:mb-4">{card.title}</h3>
                                    <p className="md-typescale-body-medium md:md-typescale-body-medium leading-5 md:leading-6 text-secondary-gray flex-1">
                                        {card.description}
                                    </p>
                                </div>
                            )
                        })}
                    </div>

                    {/* Bottom Tier: Why Us? — 4-column grid of feature cards */}
                    <div className="text-center">
                    <span className="inline-flex items-center gap-2 md-typescale-label-medium font-extrabold uppercase text-ink mb-4">
                                <span className="h-px w-6 bg-ink/50" />
                                لماذا نحن
                                <span className="h-px w-6 bg-ink/50" />
                            </span>
                            <h3 className="md-typescale-title-medium sm:md-typescale-headline-small font-extrabold text-ink mb-6 md:mb-8">
                                ميزَات أكاديميَّة غراس العلم
                            </h3>
                        </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
                        {CARDS.slice(2).map((card, index) => {
                            const Icon = card.icon
                            return (
                                <div
                                    key={index + 2}
                                    className="reveal-item bg-surface-card-alt border border-divider rounded-[15px] p-5 md:p-6 text-center hover:bg-surface-card hover:shadow-elevation-2 transition-all duration-500 flex flex-col items-center"
                                    style={{
                                        animationDelay: `${(index + 2) * 150}ms`,
                                    }}
                                >
                                    <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-gradient-to-br from-brand-indigo to-brand-indigo flex items-center justify-center mb-4 shadow-elevation-2">
                                        <Icon className="w-6 h-6 md:w-7 md:h-7 text-white" />
                                    </div>
                                    <h3 className="md-typescale-body-large md:md-typescale-body-large font-extrabold text-ink mb-2">{card.title}</h3>
                                    <p className="md-typescale-label-medium md:md-typescale-label-large leading-6 text-secondary-gray flex-1">
                                        {card.description}
                                    </p>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </div>
        </section>
    )
}
