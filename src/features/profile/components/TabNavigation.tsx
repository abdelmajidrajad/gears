'use client'

import { useEffect, useRef } from 'react'
import { TABS } from '../labels'

export type TabId = (typeof TABS)[keyof Omit<typeof TABS, 'heading'>]['id']

type Tab = {
    id: TabId
    label: string
    aria: string
}

const TABS_LIST: Tab[] = [TABS.learning, TABS.wishlist, TABS.certificates, TABS.completed, TABS.orders]

type Props = {
    activeTab: TabId
    onTabChange: (id: TabId) => void
    tabRefs: React.MutableRefObject<Map<TabId, HTMLButtonElement>>
}

export function TabNavigation({ activeTab, onTabChange, tabRefs }: Props) {
    const containerRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const activeEl = tabRefs.current.get(activeTab)
        if (activeEl && containerRef.current) {
            const containerRect = containerRef.current.getBoundingClientRect()
            const elRect = activeEl.getBoundingClientRect()
            if (elRect.left < containerRect.left || elRect.right > containerRect.right) {
                activeEl.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' })
            }
        }
    }, [activeTab, tabRefs])

    const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, currentIndex: number) => {
        let nextIndex: number | null = null
        if (e.key === 'ArrowRight') {
            nextIndex = currentIndex + 1 >= TABS_LIST.length ? 0 : currentIndex + 1
        } else if (e.key === 'ArrowLeft') {
            nextIndex = currentIndex - 1 < 0 ? TABS_LIST.length - 1 : currentIndex - 1
        } else if (e.key === 'Home') {
            nextIndex = 0
        } else if (e.key === 'End') {
            nextIndex = TABS_LIST.length - 1
        }
        if (nextIndex !== null) {
            e.preventDefault()
            const nextTab = TABS_LIST[nextIndex]
            onTabChange(nextTab.id)
            const el = tabRefs.current.get(nextTab.id)
            el?.focus()
        }
    }

    return (
        <div className="sticky top-16 z-20 -mx-4 mt-8 border-b border-divider bg-surface-page/80 px-4 backdrop-blur supports-[backdrop-filter]:bg-surface-page/70 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
            <div
                ref={containerRef}
                role="tablist"
                aria-label={TABS.heading}
                className="scrollbar-none -mb-px flex gap-1 overflow-x-auto"
            >
                {TABS_LIST.map((tab, index) => {
                    const isActive = tab.id === activeTab
                    return (
                        <button
                            key={tab.id}
                            ref={(el) => {
                                if (el) tabRefs.current.set(tab.id, el)
                            }}
                            role="tab"
                            type="button"
                            id={`tab-${tab.id}`}
                            aria-selected={isActive}
                            aria-controls={`tabpanel-${tab.id}`}
                            tabIndex={isActive ? 0 : -1}
                            onClick={() => onTabChange(tab.id)}
                            onKeyDown={(e) => handleKeyDown(e, index)}
                            className={`relative shrink-0 px-4 py-3 md-typescale-body-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring-brand)] ${
                                isActive
                                    ? 'font-bold text-brand-text dark:text-green-leaf'
                                    : 'font-medium text-muted hover:text-ink'
                            }`}
                        >
                            {tab.label}
                            <span
                                aria-hidden
                                className={`absolute inset-x-0 bottom-0 h-0.5 rounded-full transition-opacity ${
                                    isActive ? 'bg-brand dark:bg-green-leaf opacity-100' : 'opacity-0'
                                }`}
                            />
                        </button>
                    )
                })}
            </div>
        </div>
    )
}
