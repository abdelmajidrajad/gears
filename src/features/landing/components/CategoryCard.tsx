import { ArrowLeft } from 'lucide-react'
import type { Category } from '../schema'

type PatternKey = 'star' | 'squares' | 'circles' | 'hexagons' | 'arabesque' | 'arches'

const PATTERN_BY_ID: Record<string, PatternKey> = {
    'cat-professional': 'star',
    'cat-specialized': 'squares',
    'cat-public': 'circles',
    'cat-youth': 'hexagons',
    'cat-research': 'arabesque',
    'cat-academic': 'arches',
}

export function CategoryCard({ category }: { category: Category }) {
    const [a, b] = category.gradient
    const pattern = PATTERN_BY_ID[category.id] ?? 'star'
    const patternId = `pat-${category.id}`

    return (
        <a
            href={`#category-${category.id}`}
            className="category-card group relative block aspect-[4/3] sm:aspect-[4/3] overflow-hidden rounded-2xl border border-white/10 shadow-[0_18px_40px_-18px_rgba(0,0,0,0.18)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_28px_60px_-20px_rgba(0,0,0,0.22)] snap-start"
            style={{
                background: `linear-gradient(135deg, ${a} 0%, ${b} 100%)`,
            }}
        >
            {/* Full-card Islamic geometric pattern — subtle watermark overlay */}
            <svg
                aria-hidden="true"
                className="absolute inset-0 h-full w-full text-white mix-blend-overlay opacity-[0.22] pointer-events-none"
                viewBox="0 0 200 200"
                preserveAspectRatio="xMidYMid slice"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
            >
                <defs>
                    <pattern
                        id={patternId}
                        x="0"
                        y="0"
                        width="60"
                        height="60"
                        patternUnits="userSpaceOnUse"
                    >
                        {pattern === 'star' && <StarMotif />}
                        {pattern === 'squares' && <SquaresMotif />}
                        {pattern === 'circles' && <CirclesMotif />}
                        {pattern === 'hexagons' && <HexagonsMotif />}
                        {pattern === 'arabesque' && <ArabesqueMotif />}
                        {pattern === 'arches' && <ArchesMotif />}
                    </pattern>
                </defs>
                <rect width="100%" height="100%" fill={`url(#${patternId})`} />
            </svg>

            {/* Soft vignette for atmospheric depth */}
            <div
                aria-hidden="true"
                className="absolute inset-0 pointer-events-none"
                style={{
                    background:
                        'radial-gradient(ellipse at 30% 30%, rgba(255,255,255,0.10), transparent 55%), linear-gradient(180deg, transparent 60%, rgba(0,0,0,0.25) 100%)',
                }}
            />

            {/* Top glossy edge (glass reflection) */}
            <div
                aria-hidden="true"
                className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/45 to-transparent"
            />

            {/* Inset ring border */}
            <div
                aria-hidden="true"
                className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/10 pointer-events-none"
            />

            {/* Premium green corner mark */}
            <div
                aria-hidden="true"
                className="absolute top-5 end-5 h-1.5 w-1.5 rotate-45 bg-accent-green/70 shadow-[0_0_10px_rgba(97,206,112,0.55)]"
            />

            {/* Text content — right-aligned (RTL) */}
            <div className="absolute inset-0 flex flex-col justify-between p-5 sm:p-6 text-end">
                <div>
                    <h3 className="md-typescale-body-large sm:md-typescale-title-medium font-extrabold leading-7 text-white">
                        {category.nameAr}
                    </h3>
                    <p className="mt-1 md-typescale-label-medium sm:md-typescale-label-large text-white/70">
                        {category.name}
                    </p>
                    <p className="mt-3 md-typescale-label-medium sm:md-typescale-label-large leading-6 text-white/80">
                        {category.description}
                    </p>
                </div>

                    <span className="inline-flex items-center justify-end gap-1.5 md-typescale-label-medium sm:md-typescale-label-large font-extrabold text-white/95 self-end">
                    استعرض
                    <ArrowLeft
                        size={13}
                        className="transition-transform duration-300 group-hover:-translate-x-0.5"
                    />
                </span>
            </div>
        </a>
    )
}

/* ------------------------ Islamic Geometric Motifs ------------------------ */

function StarMotif() {
    return (
        <g
            stroke="currentColor"
            strokeWidth="0.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
        >
            <path d="M30 8 L36 24 L52 30 L36 36 L30 52 L18 36 L8 30 L18 24 Z" />
            <circle cx="30" cy="30" r="10" />
            <circle cx="30" cy="30" r="20" opacity="0.5" />
            <path d="M30 0 L30 60 M0 30 L60 30" opacity="0.35" />
        </g>
    )
}

function SquaresMotif() {
    return (
        <g
            stroke="currentColor"
            strokeWidth="0.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
        >
            <rect x="6" y="6" width="34" height="34" />
            <rect x="20" y="20" width="34" height="34" />
            <rect x="34" y="6" width="20" height="20" opacity="0.5" />
            <rect x="6" y="34" width="20" height="20" opacity="0.5" />
        </g>
    )
}

function CirclesMotif() {
    return (
        <g
            stroke="currentColor"
            strokeWidth="0.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
        >
            <circle cx="30" cy="30" r="22" />
            <circle cx="30" cy="30" r="14" />
            <circle cx="30" cy="30" r="6" />
            <circle cx="14" cy="18" r="8" opacity="0.5" />
            <circle cx="46" cy="42" r="8" opacity="0.5" />
            <path d="M8 30 L52 30" opacity="0.4" />
        </g>
    )
}

function HexagonsMotif() {
    return (
        <g
            stroke="currentColor"
            strokeWidth="0.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
        >
            <polygon points="30,6 52,18 52,42 30,54 8,42 8,18" />
            <polygon points="30,18 42,24 42,36 30,42 18,36 18,24" opacity="0.5" />
        </g>
    )
}

function ArabesqueMotif() {
    return (
        <g
            stroke="currentColor"
            strokeWidth="0.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
        >
            <path d="M0 30 Q15 10 30 30 T60 30" />
            <path d="M0 45 Q15 25 30 45 T60 45" opacity="0.5" />
            <path d="M0 15 Q15 -5 30 15 T60 15" opacity="0.5" />
            <circle cx="15" cy="30" r="3" />
            <circle cx="45" cy="30" r="3" />
            <circle cx="30" cy="30" r="5" opacity="0.6" />
        </g>
    )
}

function ArchesMotif() {
    return (
        <g
            stroke="currentColor"
            strokeWidth="0.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
        >
            <path d="M10 50 L10 28 Q10 10 30 10 Q50 10 50 28 L50 50" />
            <path d="M18 50 L18 30 Q18 18 30 18 Q42 18 42 30 L42 50" opacity="0.5" />
            <circle cx="30" cy="30" r="4" opacity="0.6" />
        </g>
    )
}