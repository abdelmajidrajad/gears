import Image from 'next/image'
import { AVATAR } from '../labels'
import { getInitials } from '../utils/initials'

type Props = {
    name: string
    initials?: string
    src?: string
    size?: number
}

const PALETTES = ['bg-brand text-brand-indigo', 'bg-teal text-brand-indigo', 'bg-amber-400 text-amber-950']

function hashName(name: string): number {
    let hash = 0
    for (const ch of name) {
        hash = (hash * 31 + (ch.codePointAt(0) ?? 0)) % 9973
    }
    return hash
}

export function Avatar({ name, initials, src, size = 72 }: Props) {
    const alt = AVATAR.alt(name)
    if (src) {
        return (
            <Image
                src={src}
                alt={alt}
                width={size}
                height={size}
                className="shrink-0 rounded-2xl object-cover ring-1 ring-ink/10"
            />
        )
    }
    const palette = PALETTES[hashName(name) % PALETTES.length]
    return (
        <div
            role="img"
            aria-label={alt}
            className={`flex shrink-0 items-center justify-center rounded-2xl font-bold ring-1 ring-ink/10 ${palette}`}
            style={{ width: size, height: size, fontSize: Math.round(size / 2.6) }}
        >
            {initials ?? getInitials()}
        </div>
    )
}
