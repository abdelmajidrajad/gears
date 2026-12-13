import type * as React from 'react'
import type { ReactNode } from 'react'

export type InputVariant = 'text' | 'elevated'
export type IconPosition = 'prefix' | 'suffix'
export type InputSize = 'sm' | 'md' | 'lg'

export type InputIconComponent = React.ComponentType<{
  size?: number | string
  className?: string
  'aria-hidden'?: boolean
}>

export type CommonInputProps = {
  variant?: InputVariant
  size?: InputSize
  iconPosition?: IconPosition
  icon?: InputIconComponent | ReactNode
  iconSize?: number | string
  trailing?: ReactNode

  textColor?: string
  backgroundColor?: string
  textSize?: string

  hasError?: boolean

  disabled?: boolean
  readOnly?: boolean
  required?: boolean
  className?: string
  'aria-label'?: string
  'aria-describedby'?: string
}

export type InputProps = CommonInputProps &
  Omit<
    React.InputHTMLAttributes<HTMLInputElement>,
    'className' | 'disabled' | 'children' | 'onChange' | 'size'
  > & {
    onChange?: (value: string) => void
    inputRef?: React.Ref<HTMLInputElement>
  }
