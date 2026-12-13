'use client'

import { Target, Compass, BookOpen, Users, Award, Clock } from 'lucide-react'
import { useReveal } from '../hooks/useReveal'

const CARDS = [
    {
        icon: Target,
        title: 'رسالتنا',
        description: 'تيسير تعلم العلوم الشرعية وفق منهج أهل السنة والجماعة، وتقديمها بجودة عالية وأساليب تعليمية حديثة تصل لكل راغب في العلم الشرعي في كل مكان.',
        badge: 'تأصيل شرعي دقيق',
        badgeColor: 'teal',
    },
    {
        icon: Compass,
        title: 'رؤيتنا',
        description: 'أن نكون الأكاديمية الرائدة عالمياً في نشر التعليم الشرعي الأصيل وتمكين طلاب العلم من دراسة العلوم الشرعية بإتقان واطمئنان.',
        badge: 'ريادة عالمية',
        badgeColor: 'slate',
    },
    {
        icon: BookOpen,
        title: 'مناهج منظمة',
        description: 'نتبع منهجية واضحة ومتسلسلة في تقديم العلوم الشرعية، من المبتدئ إلى المتقدم.',
        badge: null,
        badgeColor: null,
    },
    {
        icon: Users,
        title: 'نخبة من المحاضرين',
        description: 'فريق من المحاضرين المتخصصين في العلوم الشرعية مع سنوات من الخبرة.',
        badge: null,
        badgeColor: null,
    },
    {
        icon: Award,
        title: 'إجازات معتمدة',
        description: 'احصل على إجازة معتمدة بعد إكمال كل دورة بنجاح.',
        badge: null,
        badgeColor: null,
    },
    {
        icon: Clock,
        title: 'مرونة في التعلم',
        description: 'تعلّم في أي وقت ومن أي مكان عبر منصتنا الإلكترونية المتطورة.',
        badge: null,
        badgeColor: null,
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
                        أهدافنا الاستراتيجية
                        <span className="h-px w-6 bg-ink/50" />
                    </span>
                    <h2 className="md-typescale-headline-small sm:md-typescale-headline-medium font-extrabold text-ink">
                        رسالتنا ورؤيتنا
                    </h2>
                    <p className="mt-3 md-typescale-body-medium text-secondary-gray">
                        نحو تأصيل علمي راسخ ونشر نافع للعلوم الشرعية
                    </p>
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
                                    {card.badge && (
                                        <span className={`mt-5 md:mt-6 inline-flex items-center gap-2 md-typescale-label-medium md:md-typescale-label-large font-extrabold px-4 md:px-5 py-2 md:py-2.5 rounded-[20em] ${
                                            card.badgeColor === 'teal'
                                                ? 'text-ink bg-ink/10'
                                                : 'text-secondary-gray bg-divider/50'
                                        }`}>
                                            {card.badgeColor === 'teal' ? '✓' : '✦'} {card.badge}
                                        </span>
                                    )}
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
                                ما الذي يميّزنا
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
