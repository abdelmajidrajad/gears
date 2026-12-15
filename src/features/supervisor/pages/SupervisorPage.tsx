'use client'

import { useEffect, useMemo, useState } from 'react'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { ArrowLeft, BadgeCheck, BookMarked, Compass, GraduationCap, Quote, ScrollText } from 'lucide-react'
import { NavBar } from '@/src/features/landing/components/NavBar'
import { useAuthState } from '@/src/features/landing/hooks/useAuthState'
import { useReveal } from '@/src/features/landing/hooks/useReveal'
import { SUPERVISOR_BIRTH_PERIOD } from '@/src/lib/academy'
import shuyukhMulazama from '@/src/public/supervisor/shuyukh-mulazama.png'
import shuyukhGhayrMulazama from '@/src/public/supervisor/shuyukh-ghayr-mulazama.png'
import shuruhCatalog from '@/src/public/supervisor/shuruh-catalog.png'

type Chapter = {
    numeral: string
    period: string
    title: string
    body: string
    items?: string[]
    highlight?: boolean
    cta?: { label: string; href: string }
}

const CHAPTERS: Chapter[] = [
    {
        numeral: '01',
        period: SUPERVISOR_BIRTH_PERIOD,
        title: 'مرحلة الصغر',
        body: 'مواليد عمّان، أتمّ حفظ كتاب الله في التاسعة من عمره على يد والده، ثم شرع في حفظ المصنفات العلمية واستشرحها على ثلّة من طلبة العلم المتقدّمين، فحفظ: ألفية ابن مالك، وبلوغ المرام، وعمدة الأحكام، والعقيدة الطحاويّة، وسلّم الوصول، والغاية والتقريب، ومتوناً مختصرة في النحو ومصطلح الحديث والتجويد، وأُسند في روايتي حفص وشعبة عن عاصم من طريق الشاطبية.',
    },
    {
        numeral: '02',
        period: 'المرحلة الجامعية',
        title: 'من عمّان إلى المدينة المنوّرة',
        body: 'تخرّج من القسم العلمي في الثانوية العامة بتقدير 96.7%، والتحق بكلية الشريعة في الجامعة الأردنية، ثم حاز على منحة للدراسة في الجامعة الإسلامية في المدينة المنوّرة ليبدأ مشواراً جديداً في طلب العلم.',
    },
    {
        numeral: '03',
        period: 'المدينة المنوّرة',
        title: 'طلب العلم والتدريس في المسجد النبوي',
        body: 'تتلمذ على ثلّة من علماء المدينة النبوية ولازمهم، وحفظ الألفيات العلمية والمصنفات الحديثية والمتون الشرعية في شتى العلوم وأجيز في العديد منها، وعقد العديد من الدروس والمجالس العلمية في المسجد النبوي الشريف فدرّس:',
        items: ['النحو والصرف', 'البلاغة والمنطق', 'الفقه والاعتقاد', 'أصول الفقه'],
    },
    {
        numeral: '04',
        period: 'الدراسات العليا',
        title: 'التخرّج والدراسات العليا',
        body: 'تخرّج من كلية الفقه وأصوله بتقدير امتياز مع مرتبة الشرف الأولى، والتحق بقسم أصول الفقه ومقاصد الشريعة في الدراسات العليا، ثم أكملها في الجامعة الأردنية حيث حصل على الماجستير في الفقه وأصوله بتقدير «ممتاز»، ثم أكمل درجة الدكتوراه في الفقه وأصوله.',
    },
    {
        numeral: '05',
        period: 'الأردن',
        title: 'إطلاق غراس العلم',
        body: 'منذ عودته إلى الأردن أطلق برنامج «غراس العلم لدراسة العلوم الشرعية» لتوجيه الطلبة الراغبين في سلوك هذا الدرب إلى المناهج الصحيحة في الطلب، ومباشرة التدريس والتعليم للمقبلين على هذا الميدان.',
        highlight: true,
        cta: { label: 'تعرّف على الأكاديمية', href: '/about-us' },
    },
]

const MEMORIZED_WORKS = [
    { name: 'ألفية ابن مالك', field: 'النحو والصرف' },
    { name: 'بلوغ المرام', field: 'الحديث' },
    { name: 'عمدة الأحكام', field: 'الحديث' },
    { name: 'العقيدة الطحاويّة', field: 'الاعتقاد' },
    { name: 'سلّم الوصول', field: 'الاعتقاد' },
    { name: 'الغاية والتقريب', field: 'الفقه الشافعي' },
    { name: 'متون مختصرة', field: 'النحو ومصطلح الحديث والتجويد' },
]

const IJAZAHS = [
    {
        title: 'الشيخ إلياس بن أحمد البرماوي',
        body: 'أجازه في العديد من المصنفات.',
    },
    {
        title: 'الأستاذ أحمد بن أبي بكر الحبيشي',
        body: 'أجازه بثبت والده «الدليل المشير» في كل ما تلقّاه من شيوخه وعلماء عصره.',
    },
]

const FACT_STRIP = [
    { icon: BookMarked, label: 'حفظ القرآن في التاسعة' },
    { icon: GraduationCap, label: 'تتلمذ على علماء المدينة' },
    { icon: Compass, label: 'درّس في المسجد النبوي' },
    { icon: ScrollText, label: 'دكتوراه في الفقه وأصوله' },
]

const TOC = [
    { id: 'sira', label: 'السيرة العلمية' },
    { id: 'slj', label: 'سجلّه العلمي' },
    { id: 'shuyukh', label: 'شيوخه وشروحه' },
]

const SUPERVISOR_SOURCE_URL = 'https://gheras-3elm.com/dr-ibrahem/'

function useScrollSpy(ids: string[]) {
    const [activeId, setActiveId] = useState<string>(ids[0] ?? '')

    useEffect(() => {
        const elements = ids
            .map((id) => document.getElementById(id))
            .filter((element): element is HTMLElement => element !== null)

        if (elements.length === 0) return

        const visible = new Set<string>()
        const observer = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) {
                    if (entry.isIntersecting) visible.add(entry.target.id)
                    else visible.delete(entry.target.id)
                }
                const next = ids.find((id) => visible.has(id))
                if (next) setActiveId(next)
            },
            { rootMargin: '-25% 0px -55% 0px', threshold: 0 },
        )

        elements.forEach((element) => observer.observe(element))
        return () => observer.disconnect()
    }, [ids])

    return activeId
}

function ProfileHero() {
    return (
        <section
            id="profile"
            className="relative overflow-hidden bg-linear-to-bl from-brand-indigo via-brand-indigo to-accent-green pb-20 text-white sm:pb-28"
            style={{ paddingTop: 'calc(var(--spacing-nav) + 6rem)' }}
        >
            <div
                aria-hidden
                className="pointer-events-none absolute inset-0 opacity-30"
                style={{
                    backgroundImage:
                        'radial-gradient(circle at 50% 0%, rgba(245,203,92,0.30), transparent 55%), radial-gradient(circle at 15% 90%, rgba(255,255,255,0.14), transparent 50%), radial-gradient(circle at 85% 80%, rgba(224,159,62,0.18), transparent 50%)',
                }}
            />
            <div
                aria-hidden
                className="pointer-events-none absolute inset-0 opacity-[0.07]"
                style={{
                    backgroundImage:
                        'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
                    backgroundSize: '36px 36px',
                    maskImage: 'radial-gradient(circle at center, black 30%, transparent 75%)',
                    WebkitMaskImage: 'radial-gradient(circle at center, black 30%, transparent 75%)',
                }}
            />

            <div className="relative mx-auto flex max-w-4xl flex-col items-center px-4 text-center sm:px-6 lg:px-8">
                <span className="hero-eyebrow inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 md-typescale-label-small font-bold text-white backdrop-blur">
                    <BadgeCheck size={13} aria-hidden="true" className="text-peach" />
                    المشرف العام
                </span>

                <h1 className="hero-title mt-6 md-typescale-headline-medium font-bold leading-[1.15] sm:md-typescale-headline-large lg:md-typescale-display-small">
                    الشيخ د. إبراهيم رفيق الطويل
                </h1>

                <p className="hero-sub mt-4 max-w-2xl md-typescale-body-large leading-8 text-white/85 sm:md-typescale-body-medium sm:leading-9">
                    المشرف العام على أكاديمية غراس العلم، يقود مسيرتها العلمية ويشرف على مناهجها وبرامجها.
                </p>

                <div className="relative mt-10">
                    <div
                        aria-hidden
                        className="absolute -inset-5 rounded-full border border-peach/35"
                    />
                    <div
                        aria-hidden
                        className="absolute -inset-3 rounded-full border border-peach/55"
                    />
                    <div className="flex h-32 w-32 items-center justify-center rounded-full border border-white/25 bg-white/10 md-typescale-display-medium font-bold text-peach backdrop-blur sm:h-40 sm:w-40 sm:md-typescale-display-large">
                        إ
                    </div>
                </div>

                <ul className="hero-stats mt-12 flex flex-wrap items-center justify-center gap-2.5">
                    {FACT_STRIP.map(({ icon: Icon, label }) => (
                        <li
                            key={label}
                            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 md-typescale-label-medium font-bold text-white backdrop-blur"
                        >
                            <Icon size={14} aria-hidden="true" className="text-peach" />
                            {label}
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    )
}

function StickyToc({ activeId }: { activeId: string }) {
    return (
        <div className="sticky top-16 z-30 border-b border-divider/80 bg-surface-card/95 backdrop-blur supports-backdrop-filter:bg-surface-card/85">
            <nav
                aria-label="أقسام الصفحة"
                className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-4 py-3 sm:px-6 sm:justify-center lg:px-8"
            >
                {TOC.map((item) => {
                    const active = activeId === item.id
                    return (
                        <a
                            key={item.id}
                            href={`#${item.id}`}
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
    )
}

function SiraSection() {
    const { ref, revealed } = useReveal<HTMLDivElement>()

    return (
        <section
            id="sira"
            aria-labelledby="sira-heading"
            className="px-4 py-20 sm:px-6 sm:py-24 lg:px-8"
            style={{ scrollMarginTop: '7rem' }}
        >
            <div className="mx-auto max-w-6xl">
                <div className="mb-10 flex flex-col items-center gap-3 text-center">
                    <span className="inline-flex items-center gap-1.5 md-typescale-label-small font-bold text-green-leaf">
                        <span className="h-px w-6 bg-ink/80" />
                        سيرة المشرف العام
                        <span className="h-px w-6 bg-ink/80" />
                    </span>
                    <h2
                        id="sira-heading"
                        className="md-typescale-headline-small font-bold text-ink sm:md-typescale-headline-medium"
                    >
                        المسيرة العلمية
                    </h2>
                </div>

                <div
                    ref={ref}
                    className={`reveal-stagger-rtl grid gap-4 sm:grid-cols-2 ${revealed ? 'is-revealed' : ''}`}
                >
                    {CHAPTERS.map((chapter, index) => (
                        <article
                            key={chapter.numeral}
                            className={`lift-card flex flex-col rounded-2xl border p-6 sm:p-7 ${
                                chapter.highlight
                                    ? 'border-peach/40 bg-linear-to-bl from-ink/5 via-transparent to-peach/10 sm:col-span-2'
                                    : 'border-divider/80 bg-surface-card'
                            } ${index === CHAPTERS.length - 1 ? 'sm:col-span-2' : ''}`}
                        >
                            <div className="flex items-center justify-between gap-3">
                                <span
                                    aria-hidden
                                    className={`bg-clip-text md-typescale-headline-small font-bold leading-none text-transparent ${
                                        chapter.highlight
                                            ? 'bg-linear-to-b from-ink to-peach'
                                            : 'bg-linear-to-b from-brand-primary to-ink'
                                    }`}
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

                            {chapter.cta && (
                                <a
                                    href={chapter.cta.href}
                                    className="mt-5 inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-accent-green px-5 py-2.5 md-typescale-label-medium font-bold text-brand-indigo transition hover:bg-brand-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring-brand)]"
                                >
                                    {chapter.cta.label}
                                    <ArrowLeft size={14} aria-hidden="true" />
                                </a>
                            )}
                        </article>
                    ))}
                </div>
            </div>
        </section>
    )
}

function IlmiRecordSection() {
    const { ref, revealed } = useReveal<HTMLDivElement>()

    return (
        <section
            id="slj"
            aria-labelledby="slj-heading"
            className="bg-surface-subtle px-4 py-20 sm:px-6 sm:py-24 lg:px-8"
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
                        id="slj-heading"
                        className="md-typescale-headline-small font-bold text-ink sm:md-typescale-headline-medium"
                    >
                        المتون والإجازات
                    </h2>
                </div>

                <div className="grid gap-4 lg:grid-cols-5">
                    <div className="lift-card rounded-2xl border border-divider/80 bg-surface-card p-7 sm:p-8 lg:col-span-3">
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

                        <p className="mt-5 rounded-xl bg-peach/15 px-4 py-3 md-typescale-label-medium leading-6 text-ink">
                            وأُسند في روايتي حفص وشعبة عن عاصم من طريق الشاطبية.
                        </p>
                    </div>

                    <div className="lift-card rounded-2xl border border-divider/80 bg-surface-card p-7 sm:p-8 lg:col-span-2">
                        <div className="flex items-center gap-3">
                            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-peach/15">
                                <ScrollText size={19} aria-hidden="true" className="text-peach" />
                            </div>
                            <h3 className="md-typescale-body-large font-bold text-ink">
                                الإجازات العلمية
                            </h3>
                        </div>

                        <ul className="mt-6 space-y-4">
                            {IJAZAHS.map((ijazah) => (
                                <li
                                    key={ijazah.title}
                                    className="rounded-xl border border-divider/60 bg-surface-subtle p-5"
                                >
                                    <p className="md-typescale-body-medium font-bold text-ink">
                                        {ijazah.title}
                                    </p>
                                    <p className="mt-2 md-typescale-label-medium leading-6 text-secondary-gray">
                                        {ijazah.body}
                                    </p>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    )
}

function FiguresSection() {
    const { ref, revealed } = useReveal<HTMLDivElement>()

    const figures = [
        {
            src: shuyukhMulazama,
            alt: 'قائمة بأسماء العلماء الذين تتلمذ الشيخ إبراهيم رفيق الطويل على أيديهم في المدينة النبوية بالملازمة',
            caption: 'العلماء الذين تتلمذ على يدهم في المدينة النبوية بالملازمة',
            width: 1024,
            height: 111,
        },
        {
            src: shuyukhGhayrMulazama,
            alt: 'قائمة بأسماء العلماء الذين حظي الشيخ إبراهيم رفيق الطويل بشرف التعلم على أيديهم من دون ملازمة',
            caption: 'ممّن حظي بشرف التعلم على يديهم من دون ملازمة',
            width: 1024,
            height: 111,
        },
        {
            src: shuruhCatalog,
            alt: 'مجموعة الشروح العلمية والأبحاث التي شارك فيها أو ألقاها الشيخ د. إبراهيم رفيق الطويل',
            caption: 'مجموعة الشروح العلمية والأبحاث',
            width: 959,
            height: 530,
        },
    ]

    return (
        <section
            id="shuyukh"
            aria-labelledby="shuyukh-heading"
            className="px-4 py-20 sm:px-6 sm:py-24 lg:px-8"
            style={{ scrollMarginTop: '7rem' }}
        >
            <div
                ref={ref}
                className={`reveal-stagger mx-auto max-w-5xl ${revealed ? 'is-revealed' : ''}`}
            >
                <div className="mb-10 flex flex-col items-center gap-3 text-center">
                    <span className="inline-flex items-center gap-1.5 md-typescale-label-small font-bold text-green-leaf">
                        <span className="h-px w-6 bg-ink/80" />
                        شيوخه وشروحه
                        <span className="h-px w-6 bg-ink/80" />
                    </span>
                    <h2
                        id="shuyukh-heading"
                        className="md-typescale-headline-small font-bold text-ink sm:md-typescale-headline-medium"
                    >
                        شيوخه وشروحه
                    </h2>
                </div>

                <div className="grid gap-5 md:grid-cols-1">
                    {figures.map((figure) => (
                        <figure
                            key={figure.caption}
                            className="lift-card overflow-hidden rounded-2xl border border-divider/80 bg-surface-card p-5 sm:p-6"
                        >
                            <div className="relative w-full overflow-hidden rounded-xl bg-surface-subtle">
                                <Image
                                    src={figure.src}
                                    alt={figure.alt}
                                    width={figure.width}
                                    height={figure.height}
                                    className="h-auto w-full"
                                />
                            </div>
                            <figcaption className="mt-4 flex flex-col items-start justify-between gap-2 md-typescale-body-medium font-bold text-ink sm:flex-row sm:items-center">
                                <span>{figure.caption}</span>
                                <a
                                    href={SUPERVISOR_SOURCE_URL}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="md-typescale-label-medium font-bold text-green-leaf underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring-brand)]"
                                >
                                    المصدر: الموقع الرسمي
                                </a>
                            </figcaption>
                        </figure>
                    ))}
                </div>
            </div>
        </section>
    )
}

function ClosingCta() {
    return (
        <section className="relative overflow-hidden bg-linear-to-bl from-brand-indigo via-brand-indigo to-accent-green py-16 text-white sm:py-20">
            <div
                aria-hidden="true"
                className="absolute inset-0 opacity-25"
                style={{
                    backgroundImage:
                        'radial-gradient(circle at 15% 20%, rgba(255,255,255,0.16), transparent 45%), radial-gradient(circle at 80% 80%, rgba(245,203,92,0.20), transparent 50%)',
                }}
            />

            <div className="relative mx-auto flex max-w-4xl flex-col items-center px-4 text-center sm:px-6 lg:px-8">
                <Quote size={28} aria-hidden="true" className="text-peach/70" />

                <h2 className="mt-4 md-typescale-headline-small font-bold leading-9 sm:md-typescale-headline-medium">
                    الأكاديمية التي أطلقها الشيخ
                </h2>

                <p className="mt-4 max-w-2xl md-typescale-body-medium leading-8 text-white/85">
                    تعرّف على رسالة غراس العلم ومناهجها العلمية، أو استعرض البرامج المتاحة للمشاركين.
                </p>

                <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                    <a
                        href="/about-us"
                        className="inline-flex items-center gap-2 rounded-full bg-surface-card px-6 py-3 md-typescale-body-medium font-bold text-green-leaf transition hover:bg-surface-card/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
                    >
                        تعرّف على الأكاديمية
                        <ArrowLeft size={15} aria-hidden="true" />
                    </a>
                    <a
                        href="/all-programs"
                        className="inline-flex items-center gap-2 rounded-full bg-accent-green px-6 py-3 md-typescale-body-medium font-bold text-brand-indigo transition hover:bg-brand-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
                    >
                        تصفّح برامج الأكاديمية
                        <ArrowLeft size={15} aria-hidden="true" />
                    </a>
                </div>
            </div>
        </section>
    )
}

export default function SupervisorPage() {
    const auth = useAuthState()
    const router = useRouter()

    const sectionIds = useMemo(() => TOC.map((item) => item.id), [])
    const activeId = useScrollSpy(sectionIds)

    return (
        <main className="min-h-screen bg-surface-page text-ink">
            <NavBar auth={auth} onEnterApp={() => router.push('/login')} forceTransparent />
            <ProfileHero />
            <StickyToc activeId={activeId} />
            <SiraSection />
            <IlmiRecordSection />
            <FiguresSection />
            <ClosingCta />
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