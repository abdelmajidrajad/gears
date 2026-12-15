import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import Image from 'next/image'
import { Check, ChevronDown, Search } from 'lucide-react'
import { COUNTRIES, flagUrl, type CountryOption } from '../data/authOptions'

type CountrySelectProps = {
    value: string
    onChange: (dial: string) => void
    anchorRef?: React.RefObject<HTMLElement | null>
}

type PanelPos = { top: number; left: number; width: number }

export function CountrySelect({ value, onChange, anchorRef }: CountrySelectProps) {
    const [open, setOpen] = useState(false)
    const [highlight, setHighlight] = useState(0)
    const [query, setQuery] = useState('')
    const [pos, setPos] = useState<PanelPos | null>(null)
    const triggerRef = useRef<HTMLButtonElement>(null)
    const panelRef = useRef<HTMLDivElement>(null)
    const searchRef = useRef<HTMLInputElement>(null)
    const listRef = useRef<HTMLUListElement>(null)
    const listboxId = useId()

    const sorted = useMemo(
        () => [...COUNTRIES].sort((a, b) => {
            const priority: Record<string, number> = { SA: 0, EG: 1, JO: 2, AE: 3, KW: 4, QA: 5 }
            const pa = priority[a.code] ?? 99
            const pb = priority[b.code] ?? 99
            if (pa !== pb) return pa - pb
            return a.nameAr.localeCompare(b.nameAr, 'ar')
        }),
        [],
    )

    const filtered = useMemo(() => {
        const q = query.trim().toLowerCase()
        if (!q) return sorted
        return sorted.filter((c) =>
            c.dial.includes(q) ||
            c.nameAr.toLowerCase().includes(q) ||
            c.name.toLowerCase().includes(q) ||
            c.code.toLowerCase().includes(q),
        )
    }, [query, sorted])

    const selected = sorted.find((c) => c.dial === value) ?? sorted[0]
const measure = useCallback((): PanelPos | null => {
    const anchor = anchorRef?.current ?? triggerRef.current
    if (!anchor) return null
    
    const rect = anchor.getBoundingClientRect()
    
    return { 
        // Add scroll offsets to handle absolute positioning
        top: rect.top + window.scrollY, 
        left: rect.left + window.scrollX, 
        width: rect.width,
    }
}, [anchorRef, triggerRef])

    const refreshPosition = useCallback(() => {
        const next = measure()
        if (next) setPos(next)
    }, [measure])

    const openPanel = () => {
        const next = measure()
        if (next) setPos(next)
        const idx = sorted.findIndex((c) => c.dial === value)
        setHighlight(idx >= 0 ? idx : 0)
        setOpen(true)
        window.setTimeout(() => searchRef.current?.focus(), 30)
    }

    const closePanel = () => {
        setOpen(false)
        setPos(null)
    }

    useEffect(() => {
        if (!open) return
        const handler = () => refreshPosition()
        window.addEventListener('scroll', handler, true)
        window.addEventListener('resize', handler)
        return () => {
            window.removeEventListener('scroll', handler, true)
            window.removeEventListener('resize', handler)
        }
    }, [open, refreshPosition])

    useEffect(() => {
        if (!open) return
        const onDocClick = (e: MouseEvent) => {
            const t = e.target as Node
            if (triggerRef.current?.contains(t)) return
            if (panelRef.current?.contains(t)) return
            closePanel()
        }
        document.addEventListener('mousedown', onDocClick)
        return () => document.removeEventListener('mousedown', onDocClick)
    }, [open])

    useEffect(() => {
        if (!open) return
        const el = listRef.current?.children[highlight] as HTMLElement | undefined
        el?.scrollIntoView({ block: 'nearest' })
    }, [highlight, open])

    const select = (dial: string) => {
        onChange(dial)
        closePanel()
        setQuery('')
        window.setTimeout(() => triggerRef.current?.focus(), 0)
    }

    const onKeyDownTrigger = (e: React.KeyboardEvent<HTMLButtonElement>) => {
        if (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            openPanel()
        }
    }

    const onKeyDownList = (e: React.KeyboardEvent<HTMLElement>) => {
        if (e.key === 'ArrowDown') {
            e.preventDefault()
            setHighlight((h) => Math.min(h + 1, filtered.length - 1))
        } else if (e.key === 'ArrowUp') {
            e.preventDefault()
            setHighlight((h) => Math.max(h - 1, 0))
        } else if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            const item = filtered[highlight]
            if (item) select(item.dial)
        } else if (e.key === 'Escape') {
            e.preventDefault()
            closePanel()
        } else if (e.key === 'Tab') {
            closePanel()
        }
    }

    const panelNode = open && pos ? (
        <div
            ref={panelRef}
            role="presentation"
            style={{
                position: 'fixed',
                top: pos.top,
                left: pos.left,
                minWidth: Math.max(pos.width, 240),
            }}
            className="country-panel-in z-50 overflow-hidden rounded-2xl border border-divider bg-surface-card shadow-[0_18px_40px_-18px_rgba(24,50,47,0.22)]"
        >
            <div className="flex items-center gap-2 border-b border-divider/60 px-3 py-2.5">
                <Search size={13} className="shrink-0 text-muted" aria-hidden="true" />
                <input
                    ref={searchRef}
                    type="text"
                    value={query}
                    onChange={(e) => { setQuery(e.target.value); setHighlight(0) }}
                    onKeyDown={onKeyDownList}
                    placeholder= 'ابحث عن دولة أو رمز'
                    aria-label= 'ابحث عن دولة أو رمز…'
                    aria-controls={listboxId}
                    aria-activedescendant={filtered[highlight] ? `${listboxId}-${filtered[highlight].code}` : undefined}
                    className="w-full bg-transparent md-typescale-label-large text-secondary-gray placeholder:text-muted focus:outline-none"
                />
            </div>

            <ul
                ref={listRef}
                id={listboxId}
                role="listbox"
                aria-label="قائمة الدول"
                className="max-h-64 overflow-y-auto py-1.5"
            >
                {filtered.length === 0 ? (
                    <li className="px-4 py-3 md-typescale-label-medium text-muted">لا توجد دول مطابقة لبحثك.</li>
                ) : filtered.map((c, i) => {
                    const isSelected = c.dial === value
                    const isHighlighted = i === highlight
                    return (
                        <CountryOptionRow
                            key={c.code}
                            id={`${listboxId}-${c.code}`}
                            country={c}
                            selected={isSelected}
                            highlighted={isHighlighted}
                            onSelect={() => select(c.dial)}
                            onHover={() => setHighlight(i)}
                        />
                    )
                })}
            </ul>
        </div>
    ) : null

    return (
        <>
            <button
                type="button"
                ref={triggerRef}
                onClick={() => (open ? closePanel() : openPanel())}
                onKeyDown={onKeyDownTrigger}
                aria-haspopup="listbox"
                aria-expanded={open}
                aria-controls={listboxId}
                aria-label="رمز الدولة"
                className="flex h-full w-full items-center gap-1.5 rounded-s-md border-e border-divider bg-surface-subtle px-2 text-start md-typescale-label-medium font-medium text-secondary-gray transition hover:bg-surface-card-alt focus:outline-none focus-visible:bg-surface-card-alt sm:px-2.5 sm:md-typescale-label-large"
            >
                <Image
                    src={flagUrl(selected.flagCode)}
                    alt=""
                    aria-hidden="true"
                    width={24}
                    height={16}
                    unoptimized
                    draggable={false}
                    className="h-4 w-6 shrink-0 rounded-[3px] object-cover ring-1 ring-ink/10"
                />
                <span>{selected.dial}</span>
                <ChevronDown size={12} className={`ms-auto shrink-0 text-muted transition-transform duration-200 ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
            </button>

            {typeof document !== 'undefined' && panelNode
                ? createPortal(panelNode, document.body)
                : null}
        </>
    )
}

type CountryOptionRowProps = {
    id: string
    country: CountryOption
    selected: boolean
    highlighted: boolean
    onSelect: () => void
    onHover: () => void
}

function CountryOptionRow({ id, country, selected, highlighted, onSelect, onHover }: CountryOptionRowProps) {
    return (
        <li
            id={id}
            role="option"
            aria-selected={selected}
            onMouseDown={(e) => { e.preventDefault(); onSelect() }}
            onMouseEnter={onHover}
            className={`flex cursor-pointer items-center gap-3 px-3 py-2.5 md-typescale-label-large transition-colors ${
                highlighted ? 'bg-surface-card-alt' : 'bg-surface-card'
            } ${selected ? 'text-ink' : 'text-secondary-gray'}`}
        >
            <Image
                src={flagUrl(country.flagCode)}
                alt=""
                aria-hidden="true"
                width={28}
                height={18}
                unoptimized
                draggable={false}
                className="h-[18px] w-7 shrink-0 rounded-[3px] object-cover ring-1 ring-ink/10"
            />
            <span className="flex-1 truncate font-medium">{country.nameAr}</span>
            <span className="shrink-0 font-mono md-typescale-label-medium text-muted">{country.dial}</span>
            {selected && <Check size={14} className="shrink-0 text-ink" aria-hidden="true" />}
        </li>
    )
}