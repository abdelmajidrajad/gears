---
title: Shared Components
tags: [gheras/components, ui-kit]
project: gheras-academy
updated: 2026-11-15
sources: ["src/components/**"]
---

# Shared Components (`src/components/`)

The entire shared UI kit. Everything else lives in features ([[Feature Inventory]]).

## Button — `src/components/Button` (barrel `index.ts`)

`Button`, `ButtonLink` (both `'use client'`), types, style helpers. Props (verbatim from `types.ts`):

```ts
type ButtonVariant = 'text' | 'elevated'
type ButtonTone = 'primary' | 'neutral' | 'inverse'
type ButtonSize = 'sm' | 'md' | 'lg'
type IconPosition = 'start' | 'end'
type CommonButtonProps = {
  variant?: ButtonVariant; tone?: ButtonTone; size?: ButtonSize
  icon?: ButtonIconComponent; iconPosition?: IconPosition; iconSize?: number | string
  textSize?: string; textColor?: string; bgColor?: string
  disabled?: boolean; fullWidth?: boolean; className?: string
  children?: React.ReactNode; 'aria-label'?: string
}
// ButtonProps = CommonButtonProps & Omit<ButtonHTMLAttributes,...> & { ref?: Ref<HTMLButtonElement> }
// ButtonLinkProps = CommonButtonProps & Omit<ComponentProps<typeof Link>,...> & { ref?: Ref<HTMLAnchorElement> }
```

Behavior: renders `data-variant/data-tone/data-size`; sets `--btn-text-size` (sm 17px / md 18px / lg 20px; unit test pins md default to `calc(var(--md-sys-typescale-label-large-size) - 2px)`); **warns in console when icon-only without `aria-label`**. `ButtonLink` uses `next/link`, `aria-disabled` + `tabIndex={-1}` + `preventDefault` when disabled. React 19 ref-as-prop.

Import: `import { Button, ButtonLink } from "@/src/components/Button"`.

## Input — `src/components/Input` (barrel `index.ts`)

`Input` (`'use client'`). Key props (verbatim): `variant?: 'text' | 'elevated'`, `size?: 'sm'|'md'|'lg'`, `iconPosition?: 'prefix' | 'suffix'`, `icon`, `trailing?: ReactNode`, `hasError?`, `onChange?: (value: string) => void` (string-based!), `inputRef?`, `aria-label`, `aria-describedby`. Controlled-or-uncontrolled; `id` via `useId()`; `aria-invalid` on `hasError`. Icon sizes: sm 14 / md 18 / lg 20; md/lg text bind to `--md-sys-typescale-body-*` size vars.

Import: `import { Input } from "@/src/components/Input"`.

## PageHero — `src/components/PageHero/PageHero.tsx` (⚠️ no barrel)

```ts
type PageHeroProps = {
  eyebrow: string; eyebrowAccent?: 'bar' | 'icon' | 'none'; eyebrowIcon?: LucideIcon
  eyebrowAccentColor?: string; title: string; titleSize?: 'sm' | 'md' | 'lg'
  subtitle?: string; contentAlign?: 'start' | 'center'
  showDotGrid?: boolean; showSvgBlob?: boolean
  stats?: Array<{ value: string | number; label: string; dotColor?: string }>
  identityChips?: Array<{ icon: LucideIcon; label: string; iconColor?: string }>
}
```
Styled by sibling `PageHero.css`; gradient `.page-hero-gradient` shared with `ProfileHero` (defined in `globals.css`).

## typography.tsx — `src/components/typography.tsx`

`Title({ level = 1|2|3|4, as, className })`, `Text({ variant = 'micro'|'caption'|'label'|'body-sm'|'body-md'|'body', as = 'p' })` mapping to `md-typescale-*`. **Currently has zero importers (dead code)** — prefer `md-typescale-*` classes directly, or adopt this instead of raw classes if a task needs typed wrappers.

> [!warning] `cn()` lives duplicated in `Button/buttonStyles.tsx` and `Input/inputStyles.tsx` (`export const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs))`), re-exported by both barrels. There is no `src/lib/cn.ts` yet — use the barrels' export; do not create a third copy. See [[Known Constraints & Tech Debt]] #8.

## Dev showcases (living documentation)

`/dev/buttons` and `/dev/inputs` (`src/app/dev/*`) render full prop matrices with `data-visual` attributes for Playwright. Production-gated. **Read these before styling changes** — they show every variant/tone/size/state.

Related: [[00 Home]] · [[Feature Inventory]] · [[Custom Hooks & Lib]] · [[Typography Scale]]
