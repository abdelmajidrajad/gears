'use client'

import { useEffect, useState, useRef } from 'react'
import Dock from './Dock/Dock'
import { LANDING_SECTIONS } from '../data/landingSections'

interface FloatingNavWheelProps {
    className?: string
    onTogglePopular?: () => void
}

export function FloatingNavWheel({ className = '', onTogglePopular }: FloatingNavWheelProps) {
    const [activeIndex, setActiveIndex] = useState(0)
    const isScrolling = useRef(false)

    useEffect(() => {
        const observers: IntersectionObserver[] = []

        // IntersectionObserver: cleanly detects section entry/exit.
        // rootMargin shrinks the detection band to the middle 60% of the viewport
        // so the active state only switches when a section truly dominates the view.
        LANDING_SECTIONS.forEach((item, index) => {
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
                {
                    rootMargin: '-20% 0px -20% 0px',
                    threshold: 0.2,
                }
            )

            observer.observe(element)
            observers.push(observer)
        })

        // Bottom-of-page guard: when the user scrolls to the very end, force the
        // last nav item to activate (otherwise the testimonials icon won't light up).
        const handleScroll = () => {
            if (
                window.innerHeight + window.scrollY >=
                document.body.offsetHeight - 50
            ) {
                setActiveIndex(LANDING_SECTIONS.length - 1)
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
        const item = LANDING_SECTIONS[index]
        if (item) {
            const element = document.querySelector(item.href)
            if (element) {
                element.scrollIntoView({ behavior: 'smooth' })
            }
        }
        if (item?.id === 'popular' && onTogglePopular) {
            onTogglePopular()
        }
        setTimeout(() => {
            isScrolling.current = false
        }, 1000)
    }

    const dockItems = LANDING_SECTIONS.map((section, index) => {
        const Icon = section.icon
        return {
            icon: <Icon size={18} />,
            label: section.label,
            onClick: () => handleClick(index),
        }
    })

    return (
        <div
            className={`fixed end-6 top-1/2 z-50 hidden md:flex -translate-y-1/2 flex-col items-center justify-center ${className}`}
        >
           
                <Dock
                    items={dockItems}
                    panelWidth={68}
                    baseItemSize={50}
                    magnification={60}
                    activeIndex={activeIndex}
                />
     
        </div>
    )
}