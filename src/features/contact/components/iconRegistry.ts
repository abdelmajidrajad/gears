'use client'

import { Send } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { SocialIcons } from './SocialIcons'
import type { SocialLink, FatayatChannel } from '../data/contact'

export const SOCIAL_ICON_MAP: Record<SocialLink['iconName'], LucideIcon> = {
    Send,
    Video: SocialIcons.Youtube,
    Camera: SocialIcons.Instagram,
    Globe2: SocialIcons.Facebook,
}

export const FATAYAT_ICON_MAP: Record<FatayatChannel['iconName'], LucideIcon> = {
    Send,
    Video: SocialIcons.Youtube,
    Camera: SocialIcons.Instagram,
    Globe2: SocialIcons.Facebook,
}
