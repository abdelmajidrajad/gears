'use client'

import { useRef, useState, useEffect } from 'react'
import { gsap } from 'gsap'
import { ArrowLeft, Users, Star, Clock } from 'lucide-react'
import Image, { type StaticImageData } from 'next/image'
import Link from 'next/link'
import type { AuthState } from '../schema'
import watazowadoImg from '@/src/public/وتزودوا.png'
import jama3atImg   from '@/src/public/مجتمع-فتيات-غراس.svg'
import himmImg      from '@/src/public/همم.png'
import madarejImg   from '@/src/public/مدارج-العلم.png'

type AccordionItem = {
    id: string
    title: string
    subtitle: string
    description: string
    image: StaticImageData
    instructor: string
    studentsCount: number
    rating?: number
    durationWeeks?: number
    slug: string
}

type Props = {
    auth: AuthState
    onEnterApp?: () => void
}

const ACCORDION_ITEMS: AccordionItem[] = [
    {
        id: 'watazowado',
        title: 'وتزودوا',
        subtitle: 'دورة تربوية متكاملة',
        description: 'دورة تعليمية شاملة تهدف إلى بناء الشخصية الإسلامية المتزنة، تجمع بين العلم والعمل والتطبيق.',
        image: watazowadoImg,
        instructor: 'فريق غراس',
        studentsCount: 1247,
        rating: 4.9,
        durationWeeks: 8,
        slug: 'watazawadoo',
    },
    {
        id: 'jama3at',
        title: 'مجتمع فتيات غراس',
        subtitle: 'مجتمع تفاعلي للفتيات',
        description: 'مجتمع خاص بالفتيات يجمع بين التعلم والتطور الشخصي في بيئة داعمة ومحفزة.',
        image: jama3atImg,
        instructor: 'فريق غراس',
        studentsCount: 892,
        rating: 4.8,
        durationWeeks: 6,
        slug: 'ghiras-girls',
    },
    {
        id: 'himm',
        title: 'همم',
        subtitle: 'برنامج تطوير الذات',
        description: 'برنامج متكامل لتطوير مهارات الذات والطموح، يساعدك على اكتشاف قدراتك وإمكاناتك.',
        image: himmImg,
        instructor: 'فريق غراس',
        studentsCount: 2156,
        rating: 4.7,
        durationWeeks: 6,
        slug: 'himam',
    },
    {
        id: 'madarej',
        title: 'مدارج العلم',
        subtitle: 'مسار في طلب العلم',
        description: 'مسار علمي منظم يرتقي بطالب العلم من المبتدئ إلى المرحلة المتقدمة في العلوم الشرعية.',
        image: madarejImg,
        instructor: 'فريق غراس',
        studentsCount: 1834,
        rating: 4.9,
        durationWeeks: 12,
        slug: 'madarij-ilm',
    },
]

export function AccordionGallery({ auth, onEnterApp }: Props) {
    const [expandedIndex, setExpandedIndex] = useState<number | null>(0)
    const [isMobile, setIsMobile] = useState(false)
    const containerRef = useRef<HTMLDivElement>(null)
    const itemRefs = useRef<(HTMLDivElement | null)[]>([])

    useEffect(() => {
        const checkMobile = () => setIsMobile(window.innerWidth < 768)
        checkMobile()
        window.addEventListener('resize', checkMobile)
        return () => window.removeEventListener('resize', checkMobile)
    }, [])

    const handleToggle = (index: number) => {
        if (isMobile) return
        setExpandedIndex(expandedIndex === index ? null : index)
    }

    useEffect(() => {
        if (!containerRef.current || isMobile) return

        const containerWidth = containerRef.current.offsetWidth
        const gap = 12
        const totalGaps = (ACCORDION_ITEMS.length - 1) * gap

        itemRefs.current.forEach((item, i) => {
            if (!item) return
            const isExpanded = expandedIndex === i
            const shouldExpand = expandedIndex !== null

            const content = item.querySelector('.card-content') as HTMLElement | null
            const overlay = item.querySelector('.card-overlay') as HTMLElement | null
            const label = item.querySelector('.card-label') as HTMLElement | null

            if (shouldExpand) {
                if (isExpanded) {
                    const otherItemsWidth = ACCORDION_ITEMS.length > 1
                        ? (containerWidth - totalGaps) * 0.15 * (ACCORDION_ITEMS.length - 1)
                        : 0
                    const expandedWidth = containerWidth - totalGaps - otherItemsWidth

                    gsap.to(item, {
                        width: expandedWidth,
                        duration: 0.6,
                        ease: 'power3.out',
                    })

                    if (content) {
                        gsap.set(content, { pointerEvents: 'auto' })
                        gsap.to(content, {
                            opacity: 1,
                            x: 0,
                            duration: 0.4,
                            delay: 0.15,
                            ease: 'power2.out',
                        })
                    }

                    if (overlay) {
                        gsap.to(overlay, { opacity: 0, duration: 0.3 })
                    }

                    if (label) {
                        gsap.to(label, { opacity: 0, duration: 0.25 })
                    }
                } else {
                    const collapsedWidth = (containerWidth - totalGaps) * 0.15

                    gsap.to(item, {
                        width: collapsedWidth,
                        duration: 0.6,
                        ease: 'power3.out',
                    })

                    if (content) {
                        gsap.to(content, {
                            opacity: 0,
                            x: -20,
                            duration: 0.3,
                            ease: 'power2.in',
                            onComplete: () => {
                                content.style.pointerEvents = 'none'
                            },
                        })
                    }

                    if (overlay) {
                        gsap.to(overlay, { opacity: 1, duration: 0.3 })
                    }

                    if (label) {
                        gsap.to(label, { opacity: 1, duration: 0.3, delay: 0.1 })
                    }
                }
            } else {
                const equalWidth = (containerWidth - totalGaps) / ACCORDION_ITEMS.length

                gsap.to(item, {
                    width: equalWidth,
                    duration: 0.5,
                    ease: 'power3.inOut',
                })

                if (content) {
                    gsap.to(content, {
                        opacity: 0,
                        duration: 0.3,
                        onComplete: () => {
                            content.style.pointerEvents = 'none'
                        },
                    })
                }

                if (overlay) {
                    gsap.to(overlay, { opacity: 1, duration: 0.3 })
                }

                if (label) {
                    gsap.to(label, { opacity: 1, duration: 0.3 })
                }
            }
        })
    }, [expandedIndex, isMobile])

    if (isMobile) {
        return (
            <div className="flex overflow-x-auto snap-x snap-mandatory gap-3 pb-4 px-4 md:overflow-visible md:gap-2 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
                {ACCORDION_ITEMS.map((item) => (
                    <Link
                        key={item.id}
                        href={
                            auth === 'authenticated'
                                ? `#course-${item.slug}`
                                : `/programs/${item.slug}`
                        }
                        className="group relative block cursor-pointer overflow-hidden rounded-2xl bg-slate-900 snap-start min-w-[160px] w-[160px] max-w-[160px] h-[220px] flex-shrink-0"
                    >
                        <div className="absolute inset-0">
                            <Image
                                src={item.image}
                                alt={item.title}
                                fill
                                sizes="160px"
                                className="object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                        </div>

                        <div className="relative z-10 flex h-full w-full flex-col justify-between p-3">
                            <span className="self-start w-fit rounded-full bg-[#DC143C] px-2 py-0.5 md-typescale-label-small font-extrabold text-white">
                                جديد
                            </span>

                            <div className="flex items-center justify-between">
                                <h3 className="md-typescale-body-medium font-extrabold text-white line-clamp-2 leading-tight">
                                    {item.title}
                                </h3>
                                <ArrowLeft size={16} className="text-white/80 flex-shrink-0 me-1" />
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        )
    }

    return (
        <div
            ref={containerRef}
            className="flex h-105 gap-3 overflow-hidden rounded-3xl"
            style={{ width: '100%' }}
        >
            {ACCORDION_ITEMS.map((item, index) => (
                <div
                    key={item.id}
                    ref={(el) => { itemRefs.current[index] = el }}
                    className="group relative cursor-pointer overflow-hidden rounded-2xl bg-slate-900"
                    onClick={() => handleToggle(index)}
                    style={{
                        width: '25%',
                        minWidth: '80px',
                    }}
                >
                    <div className="absolute inset-0">
                        <Image
                            src={item.image}
                            alt={item.title}
                            fill
                            sizes="(max-width: 768px) 100vw, 25vw"
                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/40 to-black/20" />
                    </div>

                    <div className="card-overlay absolute inset-0 bg-black/40" />

                    <div className="relative z-10 flex h-full w-full flex-col justify-end p-5">
                        <div
                            className="card-content translate-x-0"
                            style={{
                                opacity: index === 0 ? 1 : 0,
                                pointerEvents: index === 0 ? 'auto' : 'none',
                            }}
                        >
                            <span className="mb-2 inline-block w-fit rounded-full bg-[#DC143C] px-3 py-1 md-typescale-label-medium font-extrabold text-white backdrop-blur-sm">
                                جديد
                            </span>
                            <h3 className="md-typescale-title-medium font-extrabold text-white">{item.title}</h3>
                            <p className="mt-1 md-typescale-label-medium font-medium text-white/80">{item.subtitle}</p>
                            <p className="mt-3 line-clamp-2 md-typescale-label-medium text-white/70">{item.description}</p>

                            <div className="mt-3 flex flex-wrap items-center gap-2 md-typescale-label-medium text-white/60">
                                <span className="inline-flex items-center gap-1">
                                    <Users size={11} /> {item.studentsCount.toLocaleString('ar-EG-u-nu-latn')}
                                </span>
                                {item.rating && (
                                    <span className="inline-flex items-center gap-1">
                                        <Star size={11} className="fill-amber-400 text-amber-400" /> {item.rating}
                                    </span>
                                )}
                                {item.durationWeeks && (
                                    <span className="inline-flex items-center gap-1">
                                        <Clock size={11} /> {item.durationWeeks} أسابيع
                                    </span>
                                )}
                            </div>

                            <div className="mt-4 flex items-center gap-2">
                                {auth === 'authenticated' ? (
                                    <a
                                        href={`#course-${item.slug}`}
                                        className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-3 py-1.5 md-typescale-label-medium font-extrabold text-white transition hover:bg-emerald-600"
                                        onClick={(e) => {
                                            if (!onEnterApp) return
                                            e.preventDefault()
                                            e.stopPropagation()
                                            onEnterApp()
                                        }}
                                    >
                                        ابدأ التعلم
                                        <ArrowLeft size={12} />
                                    </a>
                                ) : (
                                    <Link
                                        href={`/programs/${item.slug}`}
                                        onClick={(e) => e.stopPropagation()}
                                        className="inline-flex items-center gap-2 rounded-full bg-white/20 backdrop-blur-sm px-3 py-1.5 md-typescale-label-medium font-extrabold text-white transition hover:bg-white/30"
                                    >
                                        عرض تفاصيل
                                        <ArrowLeft size={12} />
                                    </Link>
                                )}
                            </div>
                        </div>

                        <div
                            className="card-label pointer-events-none absolute bottom-5 left-5 right-5 z-20 text-white"
                            style={{
                                opacity: index === 0 ? 0 : 1,
                            }}
                        >
                            <h3 className="md-typescale-body-large font-extrabold">{item.title}</h3>
                            <p className="mt-0.5 md-typescale-label-medium text-white/70">{item.subtitle}</p>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    )
}