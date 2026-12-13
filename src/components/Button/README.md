# Button / ButtonLink

A single, first-party React primitive that consolidates every button across the app
into one stable, extensible API.

## TL;DR

```tsx
import { Button, ButtonLink } from '@/src/components/Button'
import { ArrowLeft } from 'lucide-react'

// 1. Elevated + icon (default size, default tone)
<Button icon={ArrowLeft} onClick={...}>Continue</Button>

// 2. Text-only
<Button variant="text">Forgot password?</Button>

// 3. Text + icon (start)
<Button variant="text" icon={ArrowLeft} iconPosition="start">Back</Button>

// 4. Elevated, no icon
<Button variant="elevated">Submit</Button>

// Same API as <a> for navigation
<ButtonLink href="/profile" tone="neutral" icon={ArrowLeft}>My profile</ButtonLink>
```

## API

| Prop            | Type                                         | Default      | Notes                                                                                  |
|-----------------|----------------------------------------------|--------------|----------------------------------------------------------------------------------------|
| `variant`       | `'text' \| 'elevated'`                       | `'elevated'` | Shape/elevation. `text` = no fill, no shadow.                                          |
| `tone`          | `'primary' \| 'neutral' \| 'inverse'`        | `'primary'`  | Color preset. `inverse` is fixed (used on dark media) and does NOT flip in `.dark`.    |
| `size`          | `'sm' \| 'md' \| 'lg'`                       | `'md'`       | 40/44/48 px touch targets. Icon size auto-coupled.                                     |
| `icon`          | `React.ComponentType<{ size?; className? }>` | —            | Lucide-style icon.                                                                     |
| `iconPosition`  | `'start' \| 'end'`                           | `'end'`      | Logical position. Auto-RTL via flex direction.                                         |
| `iconSize`      | `number \| string`                           | derived      | Override derived icon size (px).                                                       |
| `textSize`      | `string` (CSS size or `var(--…)`)            | derived      | Sets `--btn-text-size` (lint-safe). Defaults to the M3 typescale size for the `size`.   |
| `textColor`     | `string`                                     | tone         | Inline `color`. Always wins.                                                           |
| `bgColor`       | `string`                                     | tone         | Inline `backgroundColor`. Always wins.                                                 |
| `fullWidth`     | `boolean`                                    | `false`      | `w-full`; label truncates.                                                             |
| `disabled`      | `boolean`                                    | `false`      | Button: native `disabled`. ButtonLink: `aria-disabled`, `tabIndex=-1`, click blocked.  |
| `className`     | `string`                                     | —            | Appended; conflicts resolved with `tailwind-merge` (e.g. `className="rounded-md"`).   |
| `children`      | `React.ReactNode`                            | —            | Omit + set `icon` ⇒ icon-only (provide `aria-label`).                                  |
| `…rest`         | native button / anchor attrs                 | —            | `Button` → `<button>`. `ButtonLink` → `next/link`.                                    |

## Tones

| tone       | elevated (default)                                              | text                                        |
|------------|-----------------------------------------------------------------|---------------------------------------------|
| `primary`  | `bg-accent-green text-brand-indigo` (login submit, OfferCard)   | `text-green-leaf hover:bg-accent-green/10`  |
| `neutral`  | `bg-surface-card border-divider` (show-all toggles)             | `text-ink hover:text-ink-hover`             |
| `inverse`  | `bg-white/10 border-white/30` (Hero, on-dark navbar)            | `text-white/85 hover:bg-white/10`           |

## Overrides (token-aligned examples)

```tsx
// Hero white CTA — use the project's accent-teal token, not a raw hex
<Button
  bgColor="#ffffff"
  textColor="var(--color-accent-teal)"
  icon={ArrowLeft}
>
  Show all
</Button>

// Match an existing typescale role across button sizes
<Button textSize="var(--md-sys-typescale-body-large-size)">Token text</Button>

// Custom icon size
<Button icon={ArrowLeft} iconSize={28}>Big icon</Button>

// Square radius (overrides default pill) — twMerge handles the conflict
<Button className="rounded-md">Square</Button>
```

## Icon-only

```tsx
<Button icon={Heart} aria-label="Like" />
```

Dev-time `console.warn` is emitted if `aria-label` is missing on an icon-only button/link.

## Disabled

- `Button`: native `disabled` attribute.
- `ButtonLink`: `aria-disabled="true"`, `tabIndex={-1}`, `onClick` calls `preventDefault()`,
  same visual classes (`disabled:opacity-60` etc.).

## Migration

The component is **purely additive** — existing call sites are untouched. Adopt
incrementally by swapping in `<Button>` / `<ButtonLink>` for individual buttons.

## Accessibility

- Semantic `<button>` / `<a href>`; no div-buttons.
- `aria-hidden` on decorative icons; `aria-label` enforced for icon-only.
- Focus-visible ring uses `--ring-brand` (≥3:1 against background tokens).
- Touch targets: 40/44/48 px by size.
- All token pairings are WCAG-AA compliant (see globals.css annotations).

## Testing

- Unit: `npm run test` (Vitest + React Testing Library, 60+ cases).
- Visual: `npm run test:visual` (Playwright element screenshots, light + dark,
  baseline at `tests/visual/button.spec.ts-snapshots/`). Update baselines:
  `npm run test:visual:update`.
