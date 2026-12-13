'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Button } from '@/src/components/Button'
import { PageHero } from '@/src/components/PageHero/PageHero'
import { ArrowLeft, Award, BadgeCheck, BookMarked, BookOpen, Compass, Globe, GraduationCap, Landmark, MessagesSquare, ScrollText, Target } from 'lucide-react'
import { NavBar } from '@/src/features/landing/components/NavBar'
import Dock from '@/src/features/landing/components/Dock/Dock'
import { useAuthState } from '@/src/features/landing/hooks/useAuthState'
import { useReveal } from '@/src/features/landing/hooks/useReveal'

const IDENTITY_CHIPS = [
    { icon: Landmark, label: 'وقفية علمية' },
    { icon: Globe, label: 'عبر الإنترنت' },
    { icon: MessagesSquare, label: 'أسلوب تفاعلي شيّق' },
    { icon: BookOpen, label: 'تراثٌ بصياغة عصرية' },
]

const GOALS = [
    'صناعة جيلٍ من طلبة العلم الراسخين في مختلف بقاع العالم من خلال التعليم المؤصّل والعميق والبحث العلميّ الجاد',
    'إزالة الحواجز التي تحول دون استفادة طلبة العلم الناشئين من كتب التراث، وتدريبهم على التعامل معها بإتقان من خلال اعتمادها في المقرّرات الدراسية وتحليل عبارتها ومناقشتها بعمق',
    'الارتقاء بمهارات طالب العلم في القراءة والاستنباط والتحليل والنقد البنّاء والتفكير في النوازل وكل ما هو جديد',
    'الوصول إلى طالب العلم المشارك في مختلف العلوم الشرعية قبل تحديد الاختصاص العلمي، وبيان أثر هذه المعرفة المتنوعة في تنمية نظرته الشرعية',
    'توفير بيئة علميّة خصبة لطالب العلم الجاد يتمكّن من خلالها من الاستمرار والمواصلة في مشواره المعرفي دون انقطاع أو تعثّر بسبب فقد المنهجية أو المعلّم',
    'رسمُ خطّةٍ علميةٍ منهجية لطالب العلم يستطيع تطبيقها وبناء نفسه من خلالها بعيداً عن التشتت وكثرة التنقل بسبب عدم وضوح الرؤية',
    'الوصول إلى أكبر عدد ممكن من طلبة العلم، وتوفير مِنصّة تعليمية مجانيّة لمن حالت السبل دون وصولهم إلى المعاهد الشرعية المتخصّصة',
    'مدّ جسور العلاقة والتآلف بين طلبة العلم من مختلف بقاع العالم، وزرع القيم والأخلاق الرفعية بينهم',
]

const GOAL_NUMBERS = ['01', '02', '03', '04', '05', '06', '07', '08']

type Chapter = {
    numeral: string
    period: string
    title: string
    body: string
    items?: string[]
}

const SUPERVISOR_JOURNEY: Chapter[] = [
    {
        numeral: '01',
        period: '1411هـ — 1991م',
        title: 'مرحلة الصغر',
        body: 'مواليد عمّان، أتمّ حفظ كتاب الله في التاسعة من عمره على يد والده، ثم شرع في حفظ المصنفات العلمية.',
    },
    {
        numeral: '02',
        period: 'المرحلة الجامعية',
        title: 'من عمّان إلى المدينة المنوّرة',
        body: 'تخرّج من القسم العلمي في الثانوية العامة بتقدير 96.7%، والتحق بكلية الشريعة في الجامعة الأردنية، ثم حاز على منحة للدراسة في الجامعة الإسلامية في المدينة المنوّرة.',
    },
    {
        numeral: '03',
        period: 'المدينة المنوّرة',
        title: 'طلب العلم والتدريس في المسجد النبوي',
        body: 'تتلمذ على ثلّة من علماء المدينة النبوية ولازمهم، وعقد العديد من الدروس والمجالس العلمية في المسجد النبوي الشريف.',
        items: ['النحو والصرف', 'البلاغة والمنطق', 'الفقه والاعتقاد', 'أصول الفقه'],
    },
    {
        numeral: '04',
        period: 'الدراسات العليا',
        title: 'التخرّج والدراسات العليا',
        body: 'تخرّج من كلية الفقه وأصوله بتقدير امتياز مع مرتبة الشرف الأولى، وحصل على الماجستير والدكتوراه في الفقه وأصوله.',
    },
    {
        numeral: '05',
        period: 'الأردن',
        title: 'إطلاق غراس العلم',
        body: 'منذ عودته إلى الأردن أطلق برنامج «غراس العلم لدراسة العلوم الشرعية» لتوجيه الطلبة الراغبين في سلوك هذا الدرب إلى المناهج الصحيحة في الطلب.',
    },
]

const MEMORIZED_WORKS = [
    { name: 'ألفية ابن مالك', field: 'النحو والصرف' },
    { name: 'بلوغ المرام', field: 'الحديث' },
    { name: 'عمدة الأحكام', field: 'الحديث' },
    { name: 'العقيدة الطحاويّة', field: ' الاعتقاد' },
    { name: 'سلّم الوصول', field: 'الاعتقاد' },
    { name: 'الغاية والتقريب', field: 'الفقه الشافعي' },
]

const FACT_STRIP = [
    { icon: BookMarked, label: 'حفظ القرآن في التاسعة' },
    { icon: GraduationCap, label: 'تتلمذ على علماء المدينة' },
    { icon: Compass, label: 'درّس في المسجد النبوي' },
    { icon: ScrollText, label: 'دكتوراه في الفقه وأصوله' },
]

const ABOUT_SECTIONS = [
    { id: 'goals', href: '#goals', label: 'أهدافنا', icon: Target },
    { id: 'mentor', href: '#mentor', label: 'تعرّف على المشرف', icon: BadgeCheck },
    { id: 'journey', href: '#journey', label: 'مسيرته العلمية', icon: Compass },
    { id: 'achievements', href: '#achievements', label: 'إنجازاته', icon: Award },
]

function AboutHero() {
    return (
        <PageHero
            eyebrow="أكاديمية غراس العلم"
            eyebrowAccent="bar"
            eyebrowAccentColor="var(--color-peach)"
            title="التعريف بالأكاديمية"
            titleSize="md"
            subtitle="أكاديمية علمية وقفية متخصصة عبر شبكة الإنترنت لتدريس العلوم الشرعية وما يخدمها بأسلوب تفاعلي شيّق، يربط طالب العلم بتراث الأقدمين ليعيد صياغته بأسلوب عصري يلبّي حاجة المجتمعات المسلمة في وقتنا الحاضر."
            contentAlign="center"
            showDotGrid
            showSvgBlob
            identityChips={IDENTITY_CHIPS.map((c) => ({ ...c, iconColor: 'var(--color-peach)' }))}
        />
    )
}

function VisionStatement() {
    const { ref, revealed } = useReveal<HTMLDivElement>()

    return (
        <section aria-labelledby="vision-heading" className="relative overflow-hidden px-4 py-20 sm:py-24">
            <div
                aria-hidden
                className="pointer-events-none absolute top-1/2 right-1/2 h-72 w-72 -translate-y-1/2 translate-x-1/2 rounded-full opacity-30 blur-3xl"
                style={{ background: `radial-gradient(circle, rgba(var(--color-accent-green-rgb),0.35), transparent 70%)` }}
            />

            <div
                ref={ref}
                className={`reveal-stagger-rtl relative mx-auto max-w-3xl text-center ${revealed ? 'is-revealed' : ''}`}
            >
                <span className="inline-flex items-center gap-2 md-typescale-label-large font-bold text-green-leaf">
                    <span className="h-px w-6 bg-ink/80" />
                    رؤيتنا
                    <span className="h-px w-6 bg-ink/80" />
                </span>

                <p
                    id="vision-heading"
                    className="mt-6 md-typescale-headline-small font-bold leading-[1.9] text-ink sm:md-typescale-headline-medium sm:leading-[1.9]"
                >
                    <span aria-hidden className="me-1 align-top md-typescale-headline-medium text-peach">&ldquo;</span>
                    صناعة جيلٍ من طلبة العلم الراسخين في مختلف بقاع العالم، من خلال التعليم المؤصّل
                    والعميق والبحث العلميّ الجاد
                    <span aria-hidden className="ms-1 align-bottom md-typescale-headline-medium text-peach">&rdquo;</span>
                </p>
            </div>
        </section>
    )
}

function GoalsGrid() {
    const { ref, revealed } = useReveal<HTMLDivElement>()

    return (
        <section
            id="goals"
            aria-labelledby="goals-heading"
            className="px-4 pb-20 sm:px-6 sm:pb-24 lg:px-8"
            style={{ scrollMarginTop: '7rem' }}
        >
            <div className="mx-auto max-w-7xl">
                <div className="mb-10 flex flex-col items-start gap-3 border-t border-divider pt-10">
                    <span className="inline-flex items-center gap-1.5 md-typescale-label-small font-bold text-green-leaf">
                        <span className="h-1 w-6 rounded-full bg-accent-green" />
                        أهدافنا
                    </span>
                    <h2
                        id="goals-heading"
                        className="md-typescale-headline-small font-bold text-ink"
                    >
                        الرؤية والأهداف
                    </h2>
                </div>

                <div
                    ref={ref}
                    className={`reveal-stagger-rtl grid gap-4 sm:grid-cols-2 ${revealed ? 'is-revealed' : ''}`}
                >
                    {GOALS.map((goal, index) => (
                        <article
                            key={GOAL_NUMBERS[index]}
                            className="lift-card flex items-start gap-5 rounded-2xl border border-divider/80 bg-surface-card p-6"
                        >
                            <span
                                aria-hidden
                                className="shrink-0 bg-linear-to-b from-ink to-ink bg-clip-text md-typescale-headline-small font-bold leading-none text-transparent"
                            >
                                {GOAL_NUMBERS[index]}
                            </span>
                            <p className="md-typescale-body-medium leading-7 text-secondary-gray">{goal}</p>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    )
}

function AboutSectionDock() {
    const [activeIndex, setActiveIndex] = useState(0)
    const isScrolling = useRef(false)

    useEffect(() => {
        const observers: IntersectionObserver[] = []

        ABOUT_SECTIONS.forEach((item, index) => {
            const element = document.querySelector(item.href)
            if (!element) return

            const observer = new IntersectionObserver(
                (entries) => {
                    entries.forEach((entry) => {
                        if (entry.isIntersecting && !isScrolling.current) {
                            setActiveIndex(index)
                        }
                    })
                },
                { rootMargin: '-20% 0px -20% 0px', threshold: 0.2 },
            )

            observer.observe(element)
            observers.push(observer)
        })

        const handleScroll = () => {
            if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 50) {
                setActiveIndex(ABOUT_SECTIONS.length - 1)
            }
        }

        window.addEventListener('scroll', handleScroll, { passive: true })
        handleScroll()

        return () => {
            observers.forEach((observer) => observer.disconnect())
            window.removeEventListener('scroll', handleScroll)
        }
    }, [])

    const handleClick = (index: number) => {
        isScrolling.current = true
        setActiveIndex(index)
        const item = ABOUT_SECTIONS[index]
        document.querySelector(item.href)?.scrollIntoView({ behavior: 'smooth' })
        window.setTimeout(() => {
            isScrolling.current = false
        }, 1000)
    }

    const dockItems = ABOUT_SECTIONS.map((section, index) => {
        const Icon = section.icon
        return {
            icon: <Icon size={18} />,
            label: section.label,
            onClick: () => handleClick(index),
        }
    })

    const activeId = ABOUT_SECTIONS[activeIndex]?.id

    return (
        <>
            <div className="fixed end-6 top-1/2 z-50 hidden -translate-y-1/2 md:block">
                <Dock
                    items={dockItems}
                    panelWidth={68}
                    baseItemSize={50}
                    magnification={60}
                    activeIndex={activeIndex}
                />
            </div>

            <div className="sticky top-16 z-30 border-b border-divider/80 bg-surface-card/95 backdrop-blur supports-backdrop-filter:bg-surface-card/85 md:hidden">
                <nav
                    aria-label="أقسام الصفحة"
                    className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-4 py-3 sm:px-6"
                >
                    {ABOUT_SECTIONS.map((item) => {
                        const active = activeId === item.id
                        return (
                            <a
                                key={item.id}
                                href={item.href}
                                aria-current={active ? 'true' : undefined}
                                className={`shrink-0 rounded-full px-4 py-1.5 md-typescale-label-medium font-bold transition-colors ${
                                    active
                                        ? 'bg-accent-green text-brand-indigo'
                                        : 'bg-surface-card-alt text-secondary-gray hover:bg-ink/10'
                                }`}
                            >
                                {item.label}
                            </a>
                        )
                    })}
                </nav>
            </div>
        </>
    )
}

function MentorIntro() {
    const { ref, revealed } = useReveal<HTMLDivElement>()

    return (
        <section
            id="mentor"
            aria-labelledby="mentor-heading"
            className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
            style={{ scrollMarginTop: '7rem' }}
        >
            <div
                ref={ref}
                className={`reveal mx-auto max-w-7xl ${revealed ? 'is-revealed' : ''}`}
            >
                <div className="mb-8 flex flex-col items-center gap-3 text-center">
                    <span className="inline-flex items-center gap-1.5 md-typescale-label-small font-bold text-green-leaf">
                        <span className="h-px w-6 bg-ink/80" />
                        المشرف العام
                        <span className="h-px w-6 bg-ink/80" />
                    </span>
                    <h2
                        id="mentor-heading"
                        className="md-typescale-headline-small font-bold text-ink sm:md-typescale-headline-medium"
                    >
                        قائد المسيرة العلمية
                    </h2>
                </div>

                <div className="card-shadow relative overflow-hidden rounded-3xl bg-linear-to-bl from-brand-indigo via-brand-indigo to-accent-green p-8 text-white sm:p-12 lg:p-16">
                    <div
                        aria-hidden
                        className="pointer-events-none absolute inset-0 opacity-25"
                        style={{
                            backgroundImage:
                                'radial-gradient(circle at 85% 20%, rgba(245,203,92,0.22), transparent 45%), radial-gradient(circle at 10% 85%, rgba(255,255,255,0.14), transparent 45%)',
                        }}
                    />

                    <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
                        <div className="flex flex-col items-center gap-8 text-center sm:flex-row sm:items-center sm:gap-10 sm:text-start">
                            <div className="relative shrink-0">
                                <div
                                    aria-hidden
                                    className="absolute -inset-3 rounded-full border border-peach/40"
                                />
                                <div className="flex h-28 w-28 items-center justify-center rounded-full border border-white/25 bg-white/10 md-typescale-display-small font-bold text-peach backdrop-blur sm:h-32 sm:w-32">
                                    إ
                                </div>
                            </div>

                            <div className="min-w-0">
                                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 md-typescale-label-small font-bold text-white/90 backdrop-blur">
                                    <BadgeCheck size={13} aria-hidden="true" className="text-peach" />
                                    المشرف العام
                                </span>

                                <h3 className="mt-4 md-typescale-headline-small font-bold sm:md-typescale-headline-medium">
                                    الشيخ د. إبراهيم رفيق الطويل
                                </h3>

                                <p className="mt-2 max-w-xl md-typescale-body-medium leading-7 text-white/80">
                                    يقود المسيرة العلمية للأكاديمية ويشرف على مناهجها وبرامجها، حاملاً رسالة علمية
                                   继承ة من老师们 في المدينة النبوية.
                                </p>

                                <Link
                                    href="/supervisor"
                                    className="mt-6 inline-flex items-center gap-2 rounded-full bg-surface-card px-5 py-2.5 md-typescale-body-medium font-bold text-green-leaf transition hover:bg-surface-card/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
                                >
                                    اقرأ السيرة كاملة
                                    <ArrowLeft size={15} aria-hidden="true" />
                                </Link>
                            </div>
                        </div>

                        <ul className="grid shrink-0 gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
                            {FACT_STRIP.map(({ icon: Icon, label }) => (
                                <li
                                    key={label}
                                    className="inline-flex items-center gap-2.5 rounded-xl border border-white/15 bg-white/10 px-4 py-2.5 md-typescale-label-medium leading-6 text-white/90 backdrop-blur"
                                >
                                    <Icon size={14} aria-hidden="true" className="text-peach" />
                                    {label}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    )
}

function MentorJourney() {
    const { ref, revealed } = useReveal<HTMLDivElement>()

    return (
        <section
            id="journey"
            aria-labelledby="journey-heading"
            className="bg-surface-subtle px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
            style={{ scrollMarginTop: '7rem' }}
        >
            <div
                ref={ref}
                className="mx-auto max-w-6xl"
            >
                <div className="mb-10 flex flex-col items-center gap-3 text-center">
                    <span className="inline-flex items-center gap-1.5 md-typescale-label-small font-bold text-green-leaf">
                        <span className="h-px w-6 bg-ink/80" />
                        المسيرة العلمية
                        <span className="h-px w-6 bg-ink/80" />
                    </span>
                    <h2
                        id="journey-heading"
                        className="md-typescale-headline-small font-bold text-ink sm:md-typescale-headline-medium"
                    >
                        رحلة العمر في طلب العلم
                    </h2>
                </div>

                <div className={`reveal-stagger-rtl grid gap-4 sm:grid-cols-2 ${revealed ? 'is-revealed' : ''}`}>
                    {SUPERVISOR_JOURNEY.map((chapter, index) => (
                        <article
                            key={chapter.numeral}
                            className={`lift-card flex flex-col rounded-2xl border border-divider/80 bg-surface-card p-6 sm:p-7 ${
                                index === SUPERVISOR_JOURNEY.length - 1 ? 'sm:col-span-2' : ''
                            }`}
                        >
                            <div className="flex items-center justify-between gap-3">
                                <span
                                    aria-hidden
                                    className="bg-linear-to-b from-brand-primary to-ink bg-clip-text md-typescale-headline-small font-bold leading-none text-transparent"
                                >
                                    {chapter.numeral}
                                </span>
                                <span className="rounded-full bg-brand-primary/15 px-3 py-1 md-typescale-label-small font-bold text-green-leaf">
                                    {chapter.period}
                                </span>
                            </div>

                            <h3 className="mt-4 md-typescale-title-medium font-bold text-ink">
                                {chapter.title}
                            </h3>
                            <p className="mt-3 md-typescale-body-medium leading-7 text-secondary-gray">{chapter.body}</p>

                            {chapter.items && (
                                <ul className="mt-4 flex flex-wrap gap-2">
                                    {chapter.items.map((item) => (
                                        <li
                                            key={item}
                                            className="rounded-full bg-brand-primary/15 px-3.5 py-1.5 md-typescale-label-medium font-bold text-green-leaf"
                                        >
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </article>
                    ))}
                </div>
            </div>
        </section>
    )
}

function MentorAchievements() {
    const { ref, revealed } = useReveal<HTMLDivElement>()

    return (
        <section
            id="achievements"
            aria-labelledby="achievements-heading"
            className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
            style={{ scrollMarginTop: '7rem' }}
        >
            <div
                ref={ref}
                className={`reveal mx-auto max-w-6xl ${revealed ? 'is-revealed' : ''}`}
            >
                <div className="mb-10 flex flex-col items-center gap-3 text-center">
                    <span className="inline-flex items-center gap-1.5 md-typescale-label-small font-bold text-green-leaf">
                        <span className="h-px w-6 bg-ink/80" />
                        التحصيل العلمي
                        <span className="h-px w-6 bg-ink/80" />
                    </span>
                    <h2
                        id="achievements-heading"
                        className="md-typescale-headline-small font-bold text-ink sm:md-typescale-headline-medium"
                    >
                        المتون المحفوظة والإجازات
                    </h2>
                </div>

                <div className="grid gap-4 lg:grid-cols-2">
                    <div className="lift-card rounded-2xl border border-divider/80 bg-surface-card p-7 sm:p-8">
                        <div className="flex items-center gap-3">
                            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-ink/15">
                                <BookMarked size={19} aria-hidden="true" className="text-green-leaf" />
                            </div>
                            <h3 className="md-typescale-body-large font-bold text-ink">
                                المتون والمنظومات المحفوظة
                            </h3>
                        </div>

                        <ul className="mt-6 divide-y divide-divider/60">
                            {MEMORIZED_WORKS.map((work) => (
                                <li
                                    key={work.name}
                                    className="flex flex-wrap items-center justify-between gap-2 py-3"
                                >
                                    <span className="md-typescale-body-medium font-bold text-ink">
                                        {work.name}
                                    </span>
                                    <span className="rounded-full bg-surface-card-alt px-3 py-1 md-typescale-label-small font-bold text-secondary-gray">
                                        {work.field}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="lift-card rounded-2xl border border-divider/80 bg-surface-card p-7 sm:p-8">
                        <div className="flex items-center gap-3">
                            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-peach/15">
                                <ScrollText size={19} aria-hidden="true" className="text-peach" />
                            </div>
                            <h3 className="md-typescale-body-large font-bold text-ink">
                                الإجازات العلمية
                            </h3>
                        </div>

                        <div className="mt-6 space-y-4">
                            <div className="rounded-xl border border-divider/60 bg-surface-subtle p-5">
                                <p className="md-typescale-body-medium font-bold text-ink">
                                    الشيخ إلياس بن أحمد البرماوي
                                </p>
                                <p className="mt-2 md-typescale-label-medium leading-6 text-secondary-gray">
                                    أجازه في العديد من المصنفات.
                                </p>
                            </div>
                            <div className="rounded-xl border border-divider/60 bg-surface-subtle p-5">
                                <p className="md-typescale-body-medium font-bold text-ink">
                                    الأستاذ أحمد بن أبي بكر الحبيشي
                                </p>
                                <p className="mt-2 md-typescale-label-medium leading-6 text-secondary-gray">
                                    أجازه بثبت والده «الدليل المشير» في كل ما تلقّاه من شيوخه وعلماء عصره.
                                </p>
                            </div>
                        </div>

                        <Link
                            href="/supervisor"
                            className="mt-6 inline-flex items-center gap-2 rounded-full border border-green-leaf px-5 py-2.5 md-typescale-label-medium font-bold text-green-leaf transition hover:bg-accent-green/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring-brand)]"
                        >
                            اقرأ المزيد
                            <ArrowLeft size={14} aria-hidden="true" />
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    )
}

function LocationCard() {
    const { ref, revealed } = useReveal<HTMLDivElement>()
    const router = useRouter()

    return (
        <section aria-label="ابدأ رحلتك" className="px-4 pb-24 sm:px-6 sm:pb-28 lg:px-8">
            <div
                ref={ref}
                className={`reveal mx-auto max-w-7xl ${revealed ? 'is-revealed' : ''}`}
            >
                <div className="flex flex-col items-center gap-5 rounded-2xl border border-ink/15 bg-ink/8 px-6 py-8 text-center sm:flex-row sm:justify-between sm:text-start">
                    <p className="md-typescale-body-medium leading-7 text-secondary-gray">
                        تعرّف على برامج الأكاديمية وابدأ رحلتك العلمية — كل البرامج مجانية.
                    </p>
                    <Button
                        type="button"
                        onClick={() => router.push('/all-programs')}
                        size="lg"
                        icon={ArrowLeft}
                        iconSize={15}
                        className="shrink-0 font-bold hover:bg-brand-hover"
                    >
                        تصفّح برامج الأكاديمية
                    </Button>
                </div>
            </div>
        </section>
    )
}

export default function AboutPage() {
    const auth = useAuthState()
    const router = useRouter()

    return (
        <main className="min-h-screen bg-surface-page text-ink">
            <NavBar auth={auth} onEnterApp={() => router.push('/login')} forceTransparent />
            <AboutSectionDock />
            <AboutHero />
            <VisionStatement />
            <GoalsGrid />
            <MentorIntro />
            <MentorJourney />
            <MentorAchievements />
            <LocationCard />
            <footer className="border-t border-divider bg-surface-card">
                <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-6 md-typescale-label-medium text-secondary-gray sm:flex-row sm:px-6 lg:px-8">
                    <span>
                        © {new Date().getFullYear()} أكاديمية غراس العلم لدراسة العلوم الشرعية تحت إشراف
                        الشيخ إبراهيم رفيق الطويل. جميع الحقوق محفوظة.
                    </span>
                </div>
            </footer>
        </main>
    )
}
