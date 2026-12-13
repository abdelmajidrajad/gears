import * as React from 'react'
import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'
import type { ReactNode } from 'react'
import type {
  CommonInputProps,
  IconPosition,
  InputIconComponent,
  InputSize,
  InputVariant,
} from './types'

export const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs))

const ICON_SIZE_MAP: Record<InputSize, number> = {
  sm: 14,
  md: 18,
  lg: 20,
}

const TYPESCALE_SIZE_VAR: Record<InputSize, string> = {
  sm: 'var(--md-sys-typescale-body-small-size)',
  md: 'var(--md-sys-typescale-body-medium-size)',
  lg: 'var(--md-sys-typescale-body-large-size)',
}

const SIZE_BASE: Record<InputSize, string> = {
  sm: 'min-h-9 px-3 py-2 gap-2 md-typescale-body-small',
  md: 'min-h-11 px-3.5 py-2.5 gap-2 md-typescale-body-medium',
  lg: 'min-h-[52px] px-4 py-3 gap-2.5 md-typescale-body-large',
}

const VARIANT_CLASSES: Record<InputVariant, string> = {
  text: 'border border-divider bg-surface-card',
  elevated:
    'shadow-elevation-2 hover:shadow-elevation-3 bg-surface-card',
}

const STATE_CLASSES =
  'field-focus ' +
  'transition-[box-shadow,border-color] ' +
  'disabled:cursor-not-allowed disabled:opacity-60 disabled:pointer-events-none'

const ERROR_CLASSES = 'border-rose-500 focus-within:shadow-[0_0_0_3px_rgba(244,63,94,0.25)]'

export function getInputClasses(props: CommonInputProps): string {
  const { variant = 'text', size = 'md', hasError, className } = props

  return cn(
    'relative flex items-center rounded-lg text-ink',
    'text-[length:var(--input-text-size)]',
    VARIANT_CLASSES[variant],
    SIZE_BASE[size],
    STATE_CLASSES,
    hasError && ERROR_CLASSES,
    className,
  )
}

export function getInputStyle(props: CommonInputProps): React.CSSProperties {
  const { size = 'md', textSize, textColor, backgroundColor } = props
  const style: React.CSSProperties = {
    ['--input-text-size' as string]: TYPESCALE_SIZE_VAR[size],
  }
  if (textSize) (style as Record<string, string>)['--input-text-size'] = textSize
  if (textColor) style.color = textColor
  if (backgroundColor) style.backgroundColor = backgroundColor
  return style
}

export function getDerivedIconSize(
  size: InputSize,
  iconSize: number | string | undefined,
): number {
  if (iconSize !== undefined) return typeof iconSize === 'string' ? Number(iconSize) || 18 : iconSize
  return ICON_SIZE_MAP[size]
}

export function getIconPosition(
  position: IconPosition | undefined,
  hasIcon: boolean,
): IconPosition {
  if (!hasIcon) return 'suffix'
  return position ?? 'prefix'
}

export function renderIcon(icon: InputIconComponent | ReactNode, size: number) {
  // If the icon is already a rendered React element, render it as-is (preserves
  // caller's size/className/etc.). Otherwise treat it as a component and inject size.
  const content = React.isValidElement(icon)
    ? icon
    : typeof icon === 'function' || (typeof icon === 'object' && icon !== null)
      ? React.createElement(icon as InputIconComponent, { size })
      : icon
  return (
    <span aria-hidden="true" className="shrink-0 inline-flex text-muted">
      {content}
    </span>
  )
}

export const SIZES = ['sm', 'md', 'lg'] as const satisfies readonly InputSize[]
export const VARIANTS = ['text', 'elevated'] as const satisfies readonly InputVariant[]
export const ICON_POSITIONS = ['prefix', 'suffix'] as const satisfies readonly IconPosition[]
