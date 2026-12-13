'use client'

import * as React from 'react'
import {
  getButtonClasses,
  getButtonStyle,
  getDerivedIconSize,
  getIconPosition,
  renderIcon,
} from './buttonStyles'
import type { ButtonProps } from './types'

function warnIfIconOnlyMissingAriaLabel(props: ButtonProps) {
  if (typeof window === 'undefined') return
  const isIconOnly = !props.children && !!props.icon
  if (isIconOnly && !props['aria-label']) {
    console.warn(
      '[Button] Icon-only button is missing an aria-label. Provide aria-label or aria-labelledby for screen reader users.',
    )
  }
}

export function Button(props: ButtonProps) {
  const {
    variant,
    tone,
    size,
    icon: Icon,
    iconPosition,
    iconSize,
    textSize,
    textColor,
    bgColor,
    fullWidth,
    disabled,
    className,
    children,
    type,
    style,
    onClick,
    ref,
    ...rest
  } = props

  warnIfIconOnlyMissingAriaLabel(props)

  const isIconOnly = !children && !!Icon
  const resolvedIconSize = Icon
    ? getDerivedIconSize(size ?? 'md', iconSize, isIconOnly)
    : undefined
  const position = getIconPosition(iconPosition, !!Icon)

  const mergedStyle: React.CSSProperties = {
    ...getButtonStyle({ size, textSize, textColor, bgColor }),
    ...(style as React.CSSProperties | undefined),
  }

  return (
    <button
      {...rest}
      ref={ref}
      data-variant={variant ?? 'elevated'}
      data-tone={tone ?? 'primary'}
      data-size={size ?? 'md'}
      type={type ?? 'button'}
      disabled={disabled}
      onClick={onClick}
      className={getButtonClasses({ variant, tone, size, fullWidth, className, children, icon: Icon })}
      style={mergedStyle}
    >
            {Icon && position === 'start' && renderIcon(Icon, resolvedIconSize!, 'icon-start')}
            {children !== undefined && children !== null && children !== false && (
                <span className="inline-flex items-center gap-[inherit] truncate">{children}</span>
            )}
      {Icon && position === 'end' && renderIcon(Icon, resolvedIconSize!, 'icon-end')}
    </button>
  )
}
