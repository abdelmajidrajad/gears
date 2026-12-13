import type { AuthState } from '../schema'
export type { AuthState }

export type NavLink = {
    href: string
    label: string
    matchPrefixes: string[]
}

export function isActiveTab(pathname: string, link: NavLink): boolean {
    return link.matchPrefixes.some(
        (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
    )
}

export const DEFAULT_LINKS: NavLink[] = [
    { href: '/shop', label: 'المتجر', matchPrefixes: ['/shop'] },
    {
        href: '/all-programs',
        label: 'جميع البرامج',
        matchPrefixes: ['/all-programs', '/programs'],
    },
]
