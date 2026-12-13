'use client'

import { ArrowLeft, Sparkles } from 'lucide-react'
import { Button } from '@/src/components/Button'
import type { AuthState } from '../schema'

type Props = {
    auth: AuthState
    onEnterApp: () => void
}

export function FooterCta({ auth, onEnterApp }: Props) {
    const title = auth === 'authenticated'
        ? 'استكشف المزيد من الدورات لتطوير مهاراتك!'
        : 'هل أنت مستعد لبدء رحلة التعلم؟ إنها مجانية تماماً!'

    const cta = auth === 'authenticated'
        ? 'استكشف المزيد من الدورات'
        : 'انضم الآن — إنها مجانية'

    const secondary = auth === 'authenticated'
        ? 'تصفّح الكتالوج كاملاً'
        : 'استعرض الدورات أولًا'

    return (
        <section id="cta" className="relative overflow-hidden bg-linear-to-bl from-brand-indigo via-brand-indigo to-accent-green py-16 text-white sm:py-20">
            <div
                aria-hidden="true"
                className="absolute inset-0 opacity-25"
                style={{
                    backgroundImage:
                        'radial-gradient(circle at 15% 20%, rgba(255,255,255,0.16), transparent 45%), radial-gradient(circle at 80% 80%, rgba(97,206,112,0.20), transparent 50%)',
                }}
            />

            <div className="relative mx-auto flex max-w-5xl flex-col items-center gap-6 px-4 text-center sm:px-6 lg:px-8">
                <span className="inline-flex items-center gap-1.5 rounded-[20em] border border-white/20 bg-white/10 px-3 py-1 md-typescale-label-small font-extrabold uppercase text-white backdrop-blur">
                    <Sparkles size={12} />
                    ابدأ اليوم
                </span>

                <h2 className="md-typescale-headline-small font-extrabold leading-9 sm:md-typescale-headline-medium lg:md-typescale-display-small">
                    {title}
                </h2>

                <p className="max-w-2xl md-typescale-body-medium leading-8 text-white/85">
                    انضم إلى آلاف الطلاب الذين يتعلمون بحرية على منصتنا. كل الدورات مجانية بالكامل،
                    والمجتمع في انتظارك.
                </p>

                <div className="flex flex-wrap items-center justify-center gap-3">
                    <Button
                        type="button"
                        onClick={onEnterApp}
                        tone="neutral"
                        size="lg"
                        icon={ArrowLeft}
                        iconSize={16}
                        className="font-extrabold hover:bg-surface-card/90"
                    >
                        {cta}
                    </Button>
                    <a
                        href="#popular"
                        className="inline-flex items-center gap-2 rounded-[20em] border border-white/30 bg-white/10 px-6 py-3 md-typescale-body-medium font-extrabold text-white backdrop-blur transition hover:bg-white/20"
                    >
                        {secondary}
                    </a>
                </div>
            </div>
        </section>
    )
}