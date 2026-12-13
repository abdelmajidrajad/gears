import * as React from 'react'

type TitleLevel = 1 | 2 | 3 | 4

type TitleProps = {
  level?: TitleLevel
  as?: keyof React.JSX.IntrinsicElements
  className?: string
  children: React.ReactNode
}

const titleClassByLevel: Record<TitleLevel, string> = {
  1: 'md-typescale-headline-small sm:md-typescale-headline-medium lg:md-typescale-headline-large font-bold text-ink',
  2: 'md-typescale-headline-small sm:md-typescale-title-large font-bold text-ink',
  3: 'md-typescale-title-medium font-bold text-ink',
  4: 'md-typescale-body-large font-bold text-ink',
}

const defaultTagByLevel: Record<TitleLevel, keyof React.JSX.IntrinsicElements> = {
  1: 'h1',
  2: 'h2',
  3: 'h3',
  4: 'h4',
}

export function Title({
  level = 1,
  as,
  className,
  children,
}: TitleProps) {
  const Tag = (as ?? defaultTagByLevel[level]) as React.ElementType
  const classes = [titleClassByLevel[level], className].filter(Boolean).join(' ')
  return <Tag className={classes}>{children}</Tag>
}

type TextVariant =
  | 'micro'
  | 'caption'
  | 'label'
  | 'body-sm'
  | 'body-md'
  | 'body'

type TextProps = {
  variant?: TextVariant
  as?: 'p' | 'span' | 'div' | 'li' | 'small' | keyof React.JSX.IntrinsicElements
  className?: string
  children: React.ReactNode
}

const variantClassMap: Record<TextVariant, string> = {
  'micro': 'md-typescale-label-small',
  'caption': 'md-typescale-label-medium',
  'label': 'md-typescale-label-large',
  'body-sm': 'md-typescale-body-medium',
  'body-md': 'md-typescale-body-medium',
  'body': 'md-typescale-body-large',
}

export function Text({
  variant = 'body',
  as = 'p',
  className,
  children,
}: TextProps) {
  const Tag = as as React.ElementType
  const classes = [variantClassMap[variant], className].filter(Boolean).join(' ')
  return <Tag className={classes}>{children}</Tag>
}
