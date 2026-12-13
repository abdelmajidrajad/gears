import * as React from 'react'
import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'
import type {
  ButtonIconComponent,
  ButtonSize,
  ButtonTone,
  ButtonVariant,
  CommonButtonProps,
  IconPosition,
} from './types'

export const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs))

const ICON_ONLY_SIZES: Record<ButtonSize, number> = { sm: 20, md: 20, lg: 22 }

const TYPESCALE_SIZE_VAR: Record<ButtonSize, string> = {
  sm: '17px',
  md: '18px',
  lg: '20px',
}

const SIZE_BASE: Record<ButtonSize, string> = {
  sm: 'min-h-10 px-3 gap-1.5 md-typescale-label-medium font-extrabold',
  md: 'min-h-11 px-4 gap-2 md-typescale-label-large font-extrabold',
  lg: 'min-h-12 px-6 gap-2 md-typescale-body-medium font-extrabold',
}

const ICON_ONLY_SIZE_CLASS: Record<ButtonSize, string> = {
  sm: 'w-11 px-0',
  md: 'w-12 px-0',
  lg: 'w-14 px-0',
}

const TONE_CLASSES: Record<ButtonVariant, Record<ButtonTone, string>> = {
  text: {
    primary: 'text-green-leaf hover:bg-accent-green/10',
    neutral: 'text-ink hover:text-ink-hover',
    inverse: 'text-white/85 hover:bg-white/10 hover:text-white',
  },
  elevated: {
    primary:
      'cta-glow bg-green-leaf text-white hover:bg-[#A91750] ' +
      'shadow-elevation-1 hover:shadow-elevation-2',
    neutral:
      'bg-surface-card text-ink border border-divider hover:bg-surface-card-alt ' +
      'shadow-elevation-1 hover:shadow-elevation-2',
    inverse:
      'bg-white/10 text-white border border-white/30 backdrop-blur hover:bg-white/20 ' +
      'shadow-elevation-1 hover:shadow-elevation-2',
  },
}

const STATE_CLASSES =
  'transition-[transform,background-color,box-shadow,color,border-color,filter] ' +
  'active:scale-[0.98] ' +
  'focus-visible:outline-none focus-visible:ring-2 ' +
  'focus-visible:ring-[var(--ring-brand)] ' +
  'focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-background)] ' +
  'disabled:cursor-not-allowed disabled:opacity-60 disabled:pointer-events-none'

export function getButtonClasses(props: CommonButtonProps): string {
  const {
    variant = 'elevated',
    tone = 'primary',
    size = 'md',
    fullWidth,
    className,
    children,
  } = props

  const isIconOnly = !children && props.icon

  return cn(
    'relative inline-flex items-center justify-center rounded-xl select-none whitespace-nowrap',
    'text-[length:var(--btn-text-size)]',
    TONE_CLASSES[variant][tone],
    SIZE_BASE[size],
    isIconOnly && ICON_ONLY_SIZE_CLASS[size],
    fullWidth && 'w-full',
    STATE_CLASSES,
    className,
  )
}

export function getButtonStyle(props: CommonButtonProps): React.CSSProperties {
  const { size = 'md', textSize, textColor, bgColor } = props
  const style: React.CSSProperties = {
    ['--btn-text-size' as string]: TYPESCALE_SIZE_VAR[size],
  }
  if (textSize) (style as Record<string, string>)['--btn-text-size'] = textSize
  if (textColor) style.color = textColor
  if (bgColor) style.backgroundColor = bgColor
  return style
}

export function getDerivedIconSize(
  size: ButtonSize,
  iconSize: number | string | undefined,
  isIconOnly: boolean,
): number | string {
  if (iconSize !== undefined) return iconSize
  if (isIconOnly) return ICON_ONLY_SIZES[size]
  if (size === 'sm') return 16
  if (size === 'lg') return 20
  return 18
}

export function getIconPosition(position: IconPosition | undefined, hasIcon: boolean): IconPosition {
  if (!hasIcon) return 'end'
  return position ?? 'end'
}

export function renderIcon(
  Icon: ButtonIconComponent,
  size: number | string,
  k: string,
) {
  return (
    <span key={k} aria-hidden="true" className="shrink-0 inline-flex">
      <Icon size={size} />
    </span>
  )
}

export const SIZES = ['sm', 'md', 'lg'] as const satisfies readonly ButtonSize[]
export const TONES = ['primary', 'neutral', 'inverse'] as const satisfies readonly ButtonTone[]
export const VARIANTS = ['text', 'elevated'] as const satisfies readonly ButtonVariant[]
export const ICON_POSITIONS = ['start', 'end'] as const satisfies readonly IconPosition[]
