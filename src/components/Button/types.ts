import type * as React from 'react'
import type Link from 'next/link'

export type ButtonVariant = 'text' | 'elevated'
export type ButtonTone = 'primary' | 'neutral' | 'inverse'
export type ButtonSize = 'sm' | 'md' | 'lg'
export type IconPosition = 'start' | 'end'

export type ButtonIconComponent = React.ComponentType<{
  size?: number | string
  className?: string
  'aria-hidden'?: boolean
}>

export type CommonButtonProps = {
  variant?: ButtonVariant
  tone?: ButtonTone
  size?: ButtonSize
  icon?: ButtonIconComponent
  iconPosition?: IconPosition
  iconSize?: number | string
  textSize?: string
  textColor?: string
  bgColor?: string
  disabled?: boolean
  fullWidth?: boolean
  className?: string
  children?: React.ReactNode
  'aria-label'?: string
}

export type ButtonProps = CommonButtonProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'children' | 'disabled'> & {
    ref?: React.Ref<HTMLButtonElement>
  }

export type ButtonLinkProps = CommonButtonProps &
  Omit<React.ComponentProps<typeof Link>, 'className' | 'children' | 'disabled'> & {
    ref?: React.Ref<HTMLAnchorElement>
  }
