'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, Sparkles } from 'lucide-react'
import { Button } from '@/src/components/Button'
import type {StaticImageData} from 'next/image'
import Image from 'next/image'
import type { AuthState } from '../schema'
import GradientWaves from './GradientWaves/GradientWaves'
import SlideBar from './SlideBar'
import { useGenderMode } from '@/src/features/theme'
import watazowadoImg from '@/src/public/وتزودوا.png'
import jama3atImg from '@/src/public/مجتمع-فتيات-غراس.svg'
import himmImg from '@/src/public/همم.png'
import madarejImg from '@/src/public/مدارج-العلم.png'

type HeroProps = {
    auth: AuthState
    onEnterApp: () => void
}

type Slide = {
    eyebrow: string
    title: string
    titleLine: string
    body: string
    cta: string
    ctaHref: string
    horizonColor: string
    waveColor: string
    crestColor: string
    image?: StaticImageData
}

type SlideColors = {
    horizonColor: string
    waveColor: string
    crestColor: string
}

const SLIDES: Slide[] = [
    {
        eyebrow: 'برنـامــج وتــــزوَّدوا',
        title: 'خمســـة مواســـم رمضانيَّـــة ماضية',
        titleLine: 'شَهر رمضان المبارك',
        body: 'مجموعة من اللِّقاءات والأنشطة تعقد خلال شهر رمضان المبارك للتَّركيز على القضايا القرآنيَّة والإيمانيَّة من خلال طرح يتَّسم بالتَّنوُّع والشُّمول والجمال والفائدة. وقـــد أُطلـــق واستمرَّ لمـــدَّة خمســـة مواســـم رمضانيَّـــة ماضية.',
        cta: 'برنامج وتزوَّدوا',
        ctaHref: '/programs/watazawadoo',
        horizonColor: '#831843',
        waveColor: '#E11D48',
        crestColor: '#3a4778',
        image: watazowadoImg,
    },
    {
        eyebrow: 'مجتمـع فتيات غراس',
        title: 'قرابة 20 ألف أخت',
        titleLine: 'مِن مختلف دول العالم',
        body: 'بيئـــة آمنـــة للمرأة المســـلمة تســـعى للرُّقيِّ بها فكـــرًا ونفسًـــا وصلاحًا من خـــلال برامج وأنشـــطة متعـــدِّدة علميَّة وتربويَّـــة وترفيهيَّـــة. عُقـــدت العديد مـــن البرامـــج والـــدَّورات والمحاضرات الوجاهيَّـــة وعـــن بعد مـــع متخصِّصيـــن ومتخصِّصات في عـــدَّة مجــالات شـرعيَّة وحياتيَّة.',
        cta: 'مجتمع فتيات غراس',
        ctaHref: '/programs/ghiras-girls',
        horizonColor: '#E11D48',
        waveColor: '#BE185D',
        crestColor: '#F9A8D4',
        image: jama3atImg,
    },
    {
        eyebrow: 'برنــامــج هــــمم',
        title: 'مدَّة 10 أيَّام',
        titleLine: 'بالسَّند المتَّصل إلى المصنِّف',
        body: 'برنامج موسميٌّ مكثَّف لمدَّة 10 أيَّام، يُعقَد في جرد كتب السُّنَّة النَّبويَّة والتَّعليق عليها والإسناد بها. وقـــد عُقـــدت ثـــــــثلاث مواســـــــم مـــن هـــذا البرنامــج، وقـــد أُجيز قرابة 1500 طالب وطالبة بالسَّند المتَّصل إلى المصنِّف في كلِّ موسم من مواسمه.',
        cta: 'مواسم همم',
        ctaHref: '/programs/himam',
        horizonColor: '#1e3a5f',
        waveColor: '#3a4778',
        crestColor: '#E11D48',
        image: himmImg,
    },
    {
        eyebrow: 'برنامج مدارج العلم',
        title: 'قرابة 10 مصنَّفات',
        titleLine: 'بين كتاب ومتن في كلِّ موسم',
        body: 'برنامج موسميٌّ مكثَّف لمدَّة 10 أيَّام، يقف الطَّالب فيه على مجموعة من المصنَّفات الشَّرعيَّة في أبواب متعدِّدة ويجاز فيها بالسَّند المتَّصل إلى مصنِّفي معظم هذه الكتب.',
        cta: 'مواسم مدارج العلم',
        ctaHref: '/programs/madarij-ilm',
        horizonColor: '#15294a',
        waveColor: '#E11D48',
        crestColor: '#e09f3e',
        image: madarejImg,
    },
]

// Mode-aware colors per slide: [female, male]
const SLIDE_COLORS: SlideColors[] = [
    // Slide 0: watazowado
    { horizonColor: '#831843', waveColor: '#E11D48', crestColor: '#3a4778' },
    // Slide 1: jama3at
    { horizonColor: '#E11D48', waveColor: '#BE185D', crestColor: '#F9A8D4' },
    // Slide 2: himm (fixed indigos + pink crest)
    { horizonColor: '#1e3a5f', waveColor: '#3a4778', crestColor: '#E11D48' },
    // Slide 3: madarej (fixed indigo + pink wave + gold crest)
    { horizonColor: '#15294a', waveColor: '#E11D48', crestColor: '#e09f3e' },
]

// Male-mode colors per slide
const SLIDE_COLORS_MALE: SlideColors[] = [
    // Slide 0: watazowado
    { horizonColor: '#063b39', waveColor: '#0F766E', crestColor: '#3a4778' },
    // Slide 1: jama3at
    { horizonColor: '#0F766E', waveColor: '#15825f', crestColor: '#44928a' },
    // Slide 2: himm (fixed indigos + teal crest)
    { horizonColor: '#1e3a5f', waveColor: '#3a4778', crestColor: '#0F766E' },
    // Slide 3: madarej (fixed indigo + teal wave + gold crest)
    { horizonColor: '#15294a', waveColor: '#0F766E', crestColor: '#e09f3e' },
]

const SLIDE_DURATION = 7000

function gradientFor(horizonColor: string, waveColor: string, crestColor: string) {
    return `linear-gradient(135deg, ${horizonColor} 0%, ${waveColor} 50%, ${crestColor} 100%)`
}

export function Hero({ auth, onEnterApp }: HeroProps) {
    const primaryCta =
        auth === 'authenticated' ? 'انضم كشريك' : 'استعرض جميع الدورات'

    const { gender } = useGenderMode()
    const [active, setActive] = useState(0)
    const [isPaused, setIsPaused] = useState(false)

    useEffect(() => {
        if (isPaused) return

        const id = window.setInterval(() => {
            setActive((a) => (a + 1) % SLIDES.length)
        }, SLIDE_DURATION)
        return () => window.clearInterval(id)
    }, [isPaused])

    const goTo = (i: number) => {
        setActive(i)
    }

    const slide = SLIDES[active]

    const colors = gender === 'male' ? SLIDE_COLORS_MALE : SLIDE_COLORS
    const slideColors = colors[active]
    const prevSlideColors = colors[(active - 1 + SLIDES.length) % SLIDES.length]
    const heroBg = gradientFor(slideColors.horizonColor, slideColors.waveColor, slideColors.crestColor)

    return (
        <section
            id="hero"
            className="relative isolate min-h-svh w-full overflow-hidden text-white"
            style={{ background: heroBg }}
        >
            <div aria-hidden="true" className="absolute inset-0">
                <GradientWaves
                    horizonColor={slideColors.horizonColor}
                    waveColor={slideColors.waveColor}
                    crestColor={slideColors.crestColor}
                    speed={0.18}
                    amplitude={1.6}
                    waveScale={0.45}
                    waveRatio={0.75}
                    swell={18}
                    turbulence={10}
                    tilt={0.95}
                    zoom={1.25}
                    height={7}
                    fogDepth={18}
                    detail="medium"
                    brightness={0.95}
                    opacity={0.55}
                    mouseInteraction={false}
                    parallaxStrength={0}
                    grain={false}
                    grainIntensity={0}
                />
            </div>

            <ColorWash
                prevColors={prevSlideColors}
                colors={slideColors}
                slideIndex={active}
            />

            <div aria-hidden="true" className="pointer-events-none absolute inset-0">
                <div
                    className="absolute inset-0"
                    style={{
                        background:
                            'radial-gradient(ellipse at 30% 40%, rgba(0,0,0,0) 0%, rgba(0,0,0,0.18) 65%, rgba(0,0,0,0.45) 100%)',
                    }}
                />
                <div
                    className="hero-zoom absolute inset-0"
                    style={{
                        background:
                            'radial-gradient(circle at 18% 28%, rgba(255,255,255,0.10), transparent 45%), radial-gradient(circle at 78% 70%, rgba(245,203,92,0.10), transparent 50%)',
                    }}
                />
            </div>

            <div key={active} className="carousel-fade-in absolute inset-0 z-20">
                <div className="relative mx-auto flex min-h-svh max-w-[1400px] items-center justify-between gap-32 px-6 py-28 sm:px-8 sm:py-32 lg:px-12 xl:px-16">
                    {/* Right side - Text content */}
                    <div className="max-w-xl order-1">
                        <span className="slide-eyebrow inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 md-typescale-label-medium font-extrabold uppercase text-white backdrop-blur sm:md-typescale-body-medium">
                            <Sparkles size={14} />
                            {slide.eyebrow}
                        </span>

                        <h1 className="slide-title mt-6 md-typescale-headline-small sm:md-typescale-headline-large md:md-typescale-display-small lg:md-typescale-display-medium xl:md-typescale-display-large font-extrabold leading-[1.05]">
                            {slide.title}
                            <br />
                            <span className="bg-linear-to-l from-accent-gold-bright to-accent-gold-deep bg-clip-text text-transparent">
                                {slide.titleLine}
                            </span>
                        </h1>

                        <p className="slide-body mt-5 max-w-xl md-typescale-body-large sm:md-typescale-body-large md:md-typescale-title-medium lg:md-typescale-headline-small leading-relaxed text-white/85">
                            {slide.body}
                        </p>

                        <div className="slide-cta mt-8 flex flex-wrap items-center gap-3">
                            <Button
                                type="button"
                                onClick={onEnterApp}
                                size="lg"
                                bgColor="#ffffff"
                                textColor="var(--color-accent-teal)"
                                icon={ArrowLeft}
                                iconSize={14}
                                className="cta-glow rounded-xl font-extrabold hover:bg-white/90"
                            >
                                {primaryCta}
                            </Button>
                            <Link
                                href={slide.ctaHref}
                                className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-4 py-2 md-typescale-body-medium font-extrabold text-white backdrop-blur transition hover:bg-white/20 sm:md-typescale-body-large"
                            >
                                {slide.cta}
                            </Link>
                        </div>
                    </div>

                    {/* Left side - Gallery box */}
                    <div className="hidden lg:block w-full max-w-125 aspect-square order-2">
                        <div className="relative">
                            {/* Decorative transparent frame — sits ~28px behind the gallery */}
                            <div
                                aria-hidden="true"
                                className="pointer-events-none absolute -inset-7 z-0 rounded-2xl"
                            >
                                {/* Diffuse separation shadow between frame and gallery */}
                                <div
                                    className="absolute inset-0 rounded-2xl"
                                    style={{
                                        filter: 'blur(28px)',
                                        background:
                                            'radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0.55), transparent 72%)',
                                    }}
                                />

                                {/* Frosted-glass body */}
                                <div
                                    className="absolute inset-0 rounded-2xl border border-white/10 backdrop-blur-[1.5px]"
                                    style={{
                                        background:
                                            'linear-gradient(135deg, rgba(245,241,232,0.06) 0%, rgba(255,255,255,0.02) 45%, rgba(224,159,62,0.07) 100%)',
                                    }}
                                />

                                {/* Hairline inner stroke following the rounded shape */}
                                <div
                                    className="absolute inset-px rounded-2xl"
                                    style={{
                                        background:
                                            'linear-gradient(135deg, rgba(255,255,255,0.20), rgba(255,255,255,0.04) 35%, rgba(224,159,62,0.24) 100%)',
                                        WebkitMask:
                                            'linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)',
                                        WebkitMaskComposite: 'xor',
                                        maskComposite: 'exclude',
                                        padding: '1px',
                                    }}
                                />

                                {/* Edge highlights — light catches right + bottom (golden source) */}
                                <div className="absolute inset-x-3 top-0 h-px bg-linear-to-r from-transparent via-white/15 to-white/8" />
                                <div className="absolute inset-y-3 right-0 w-px bg-linear-to-b from-accent-gold-deep/15 via-accent-gold-deep/35 to-accent-gold-deep/25" />
                                <div className="absolute inset-x-3 bottom-0 h-px bg-linear-to-l from-transparent via-accent-gold-deep/35 to-white/5" />
                                <div className="absolute inset-y-3 left-0 w-px bg-linear-to-b from-white/8 via-white/4 to-white/6" />
                            </div>

                            {/* Gallery image — sits in front (perfect 1:1 square) */}
                            <div className="relative z-10 aspect-square w-full h-full rounded-2xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur-sm shadow-[0_20px_60px_-20px_rgba(0,0,0,0.15)]">
                                <div className="relative w-full h-full p-8">
                                    {slide.image && (
                                        <Image
                                            src={slide.image}
                                            alt={slide.title}
                                            fill
                                            className="object-contain"
                                            sizes="500px"
                                            priority
                                        />
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Slide Pagination */}
            <div
                className="absolute inset-x-0 bottom-8 z-30 flex justify-center sm:bottom-10"
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
            >
                <SlideBar
                    count={SLIDES.length}
                    activeIndex={active}
                    onChange={goTo}
                />
            </div>
        </section>
    )
}

function ColorWash({
    prevColors,
    colors,
    slideIndex,
}: {
    prevColors: SlideColors
    colors: SlideColors
    slideIndex: number
}) {
    return (
        <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
        >
            <div
                className="absolute inset-0"
                style={{ background: gradientFor(prevColors.horizonColor, prevColors.waveColor, prevColors.crestColor) }}
            />
            <div
                key={slideIndex}
                className="absolute inset-0 color-wash-fade-in"
                style={{ background: gradientFor(colors.horizonColor, colors.waveColor, colors.crestColor) }}
            />
        </div>
    )
}