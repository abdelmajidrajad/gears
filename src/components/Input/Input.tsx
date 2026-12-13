'use client'

import * as React from 'react'
import {
  getDerivedIconSize,
  getIconPosition,
  getInputClasses,
  getInputStyle,
  renderIcon,
} from './inputStyles'
import type { InputProps } from './types'

export function Input(props: InputProps) {
  const {
    variant,
    size,
    iconPosition,
    icon,
    iconSize,
    trailing,
    textSize,
    textColor,
    backgroundColor,
    hasError,
    disabled,
    readOnly,
    required,
    className,
    style,
    inputRef,
    id,
    value,
    defaultValue,
    onChange,
    'aria-label': ariaLabel,
    'aria-describedby': ariaDescribedby,
    ...rest
  } = props

  const reactId = React.useId()
  const resolvedId = id ?? reactId

  const isControlled = value !== undefined
  const [internalValue, setInternalValue] = React.useState<string>(
    typeof defaultValue === 'string' ? defaultValue : '',
  )
  const resolvedValue = isControlled ? (value as string) : internalValue

  const hasIcon = icon !== undefined && icon !== null
  const resolvedIconSize = hasIcon ? getDerivedIconSize(size ?? 'md', iconSize) : undefined
  const position = getIconPosition(iconPosition, hasIcon)

  const mergedStyle: React.CSSProperties = {
    ...getInputStyle({ size, textSize, textColor, backgroundColor }),
    ...(style as React.CSSProperties | undefined),
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const next = e.target.value
    if (!isControlled) setInternalValue(next)
    onChange?.(next)
  }

  return (
    <div
      data-variant={variant ?? 'text'}
      data-size={size ?? 'md'}
      data-state={hasError ? 'error' : disabled ? 'disabled' : 'default'}
      data-has-icon={hasIcon ? 'true' : undefined}
      data-has-trailing={trailing ? 'true' : undefined}
      className={getInputClasses({ variant, size, hasError, className })}
      style={mergedStyle}
    >
      {hasIcon && position === 'prefix' && renderIcon(icon!, resolvedIconSize!)}
      <input
        {...rest}
        ref={inputRef}
        id={resolvedId}
        value={resolvedValue}
        onChange={handleChange}
        disabled={disabled}
        readOnly={readOnly}
        required={required}
        aria-label={ariaLabel}
        aria-describedby={ariaDescribedby}
        aria-invalid={hasError ? true : undefined}
        aria-disabled={disabled ? true : undefined}
        className="w-full min-w-0 flex-1 bg-transparent text-ink placeholder:text-muted focus:outline-none disabled:cursor-not-allowed"
      />
      {trailing}
      {hasIcon && position === 'suffix' && renderIcon(icon!, resolvedIconSize!)}
    </div>
  )
}
