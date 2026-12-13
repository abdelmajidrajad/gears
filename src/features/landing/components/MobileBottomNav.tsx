'use client'

import { LANDING_SECTIONS } from '../data/landingSections'

export function MobileBottomNav() {
    const handleClick = (href: string) => {
        const element = document.querySelector(href)
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' })
        }
    }

    return (
        <nav
            className="fixed bottom-0 left-0 right-0 z-50 flex md:hidden items-center justify-around bg-surface-card/90 backdrop-blur-md border-t border-divider py-2 px-1"
            role="toolbar"
            aria-label="Mobile navigation"
        >
            {LANDING_SECTIONS.map((section) => {
                const Icon = section.icon
                return (
                    <button
                        key={section.href}
                        onClick={() => handleClick(section.href)}
                        className="flex items-center justify-center w-12 h-12 text-secondary-gray hover:text-ink transition-colors"
                        aria-label={section.id}
                    >
                        <Icon size={20} />
                    </button>
                )
            })}
        </nav>
    )
}
