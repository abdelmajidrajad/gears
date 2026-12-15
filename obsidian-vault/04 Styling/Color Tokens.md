---
title: Color Tokens
tags: [gheras/styling, colors]
project: gheras-academy
updated: 2026-11-15
source: "src/app/globals.css"
---

# Color Tokens (verbatim from `src/app/globals.css`)

## Brand & accents — `@theme` (fixed unless noted)

| Token | Light/default | Dark (`.dark`) | Male (`.male`) | Note |
| --- | --- | --- | --- | --- |
| `--color-brand-primary` | `#6EC1E4` | same | same | brand blue |
| `--color-brand-hover` | `#5BAFDB` | same | same | |
| `--color-brand-indigo` | `#22205F` | same | same | deep indigo |
| `--color-brand-text` | `#176E96` | `#7fcbea` | same | links/icons on light surfaces |
| `--color-accent-green` | `#EC4899` ⚠️ **pink** | same | `#61CE70` | primary accent |
| `--color-accent-green-hover` | `#DB2777` | same | `#61BA4B` | |
| `--color-green-leaf` | `#BE185D` | `#F9A8D4` | `#2F7A35` (`.male.dark`: `#7fd968`) | accent text, WCAG-AA |
| `--color-accent-teal` | `#E11D48` | same | `#0F766E` | text on fixed-white pills (5.5:1) |
| `--color-accent-gold-deep` | `#E09F3E` | same | same | fixed gold pair |
| `--color-accent-gold-bright` | `#F5CB5C` | same | same | |
| `--color-olive` | `#B8BB52` | fixed | fixed | |
| `--color-cream` | `#F4F4E7` | fixed | fixed | |
| `--color-peach` | `#FFBC7D` | fixed | fixed | |

## Semantic neutrals (flip in `.dark`)

| Token | Light | Dark |
| --- | --- | --- |
| `--color-heading-dark` (= ink/foreground) | `#22205F` | `#dce2f1` |
| `--color-ink-hover` | `#2A2970` | `#e6ebfa` |
| `--color-secondary` | `#54595F` | `#b7c1d6` |
| `--color-muted` | `#656D7A` | `#9aa7bd` |
| `--color-surface-page` | `#f7f8f4` | `#09111e` |
| `--color-surface-card` | `#ffffff` | `#111c2e` |
| `--color-surface-card-alt` | `#F6F6F6` | `#0c1626` |
| `--color-surface-subtle` | `#fbfbfc` | `#17253d` |
| `--color-surface-elevated` | `#17253d` | `#1b2c49` |
| `--color-divider` (= border) | `#DFDFDF` | `#2b3b55` |

## Semantic aliases (use these for theme-aware UI)

`--color-foreground` → heading-dark · `--color-background` → surface-page ·
`--color-primary` → brand-primary · `--color-accent` → accent-green ·
`--color-border` → divider.
Utilities: `text-foreground`, `bg-background`, `text-primary`, `text-secondary`, `text-muted`, `bg-accent`, `border-border`.

## Legacy aliases (preserved for compatibility — don't extend)

`--color-brand` = brand-primary · `--color-teal` = accent-green · `--color-teal-deep` / `--color-teal-deepest` = `#22205F` (**fixed**, must not follow dark text flip) · `--color-teal-text` = heading-dark · `--color-teal-primary` = accent-green · `--color-ink` = heading-dark · `--color-secondary-gray` = secondary · `--color-text-muted` = muted · `--color-accent-gold` = `#FFBC7D` · `--color-accent-brick` / `--color-accent-emerald` = `#DB2777` (male `#61BA4B`) · `--color-accent-soft` = `#FFBC7D` · `--color-accent-sage` = `#F9A8D4` (male `#44928a`).

## Rings, RGB triplets, gradient stops — `:root` (flipped per theme)

| Token | Default (female) | Dark | Male |
| --- | --- | --- | --- |
| `--ring-brand` | `rgba(23,110,150,.35)` | `rgba(127,203,234,.4)` | — |
| `--ring-field` | `rgba(34,32,95,.12)` | `rgba(127,203,234,.18)` | — |
| `--color-brand-indigo-rgb` | `34, 32, 95` | — | — |
| `--color-accent-green-rgb` | `236, 72, 153` | — | `97, 206, 112` |
| `--grad-accent` | `#EC4899` | — | `#61CE70` |
| `--grad-accent-hover` | `#DB2777` | — | `#61BA4B` |
| `--grad-accent-soft` | `#F9A8D4` | — | `#44928a` |
| `--grad-accent-deep` | `#BE185D` | — | `#2F7A35` |
| `--grad-accent-bright` | `#F472B6` | — | `#9BD43A` |
| `--grad-rose` | `#E11D48` | — | `#0F766E` |
| `--grad-deep` / `-1` / `-2` / `-3` | `#831843` / `#881337` / `#9F1239` / `#A41743` | — | `#063b39` / `#053934` / `#07443f` / `#0a5249` |
| `--grad-deep-rgb` / `--grad-rose-rgb` | `131,24,67` / `225,29,72` | — | `6,59,57` / `15,118,110` |

## Prebuilt gradient/component classes (globals.css)

`.completed-course-poster`, `.enrolled-course-poster`, `.auth-split-gradient`, `.current-course-thumb-fallback`, `.page-hero-gradient` (hardcoded stops `#1F2366 → #2D3A9E → #1E88C9 → var(--grad-accent) → var(--grad-accent-bright)`), `.metrics-deep-gradient`, `.metrics-bloom`, `.navbar-hero-blend` (+ `.navbar-blend-off`, `--hero-blend-opacity`), `.dock-item-active`, `.card-shadow`, `.field-focus`, `.thumbnail-shimmer`.

> [!example] The stale README palette (`#1e3a5f` navy, `#0f766e` teal, `#e09f3e` gold, `#15825f` emerald) does **not** match the current code. Use only the tables above.

Related: [[00 Home]] · [[Styling System Overview]] · [[Theming Pipeline]] · [[Spacing Shadows & Motion]]
