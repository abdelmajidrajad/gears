'use client'

import * as React from 'react'
import NextLink from 'next/link'
import {
  getButtonClasses,
  getButtonStyle,
  getDerivedIconSize,
  getIconPosition,
  renderIcon,
} from './buttonStyles'
import type { ButtonLinkProps } from './types'

function warnIfIconOnlyMissingAriaLabel(props: ButtonLinkProps) {
  if (typeof window === 'undefined') return
  const isIconOnly = !props.children && !!props.icon
  if (isIconOnly && !props['aria-label']) {
    console.warn(
      '[ButtonLink] Icon-only link is missing an aria-label. Provide aria-label or aria-labelledby for screen reader users.',
    )
  }
}

export function ButtonLink(props: ButtonLinkProps) {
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
    style,
    onClick,
    'aria-label': ariaLabel,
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

  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (disabled) {
      event.preventDefault()
      return
    }
    onClick?.(event)
  }

  return (
    <NextLink
      {...rest}
      ref={ref as React.Ref<HTMLAnchorElement> | undefined}
      data-variant={variant ?? 'elevated'}
      data-tone={tone ?? 'primary'}
      data-size={size ?? 'md'}
      aria-disabled={disabled || undefined}
      aria-label={ariaLabel}
      tabIndex={disabled ? -1 : undefined}
      onClick={handleClick}
      className={getButtonClasses({ variant, tone, size, fullWidth, className, children, icon: Icon })}
      style={mergedStyle}
    >
      {Icon && position === 'start' && renderIcon(Icon, resolvedIconSize!, 'icon-start')}
      {children !== undefined && children !== null && children !== false && (
        <span className="truncate">{children}</span>
      )}
      {Icon && position === 'end' && renderIcon(Icon, resolvedIconSize!, 'icon-end')}
    </NextLink>
  )
}
