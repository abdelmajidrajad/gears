import { type LucideIcon } from 'lucide-react'

export type PageHeroProps = {
    eyebrow: string
    eyebrowAccent?: 'bar' | 'icon' | 'none'
    eyebrowIcon?: LucideIcon
    eyebrowAccentColor?: string
    title: string
    titleSize?: 'sm' | 'md' | 'lg'
    subtitle?: string
    contentAlign?: 'start' | 'center'
    showDotGrid?: boolean
    showSvgBlob?: boolean
    stats?: Array<{
        value: string | number
        label: string
        dotColor?: string
    }>
    identityChips?: Array<{
        icon: LucideIcon
        label: string
        iconColor?: string
    }>
}