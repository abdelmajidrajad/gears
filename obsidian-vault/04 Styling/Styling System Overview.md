---
title: Styling System Overview
tags: [gheras/styling, system]
project: gheras-academy
updated: 2026-11-15
sources: ["src/app/globals.css", "postcss.config.mjs"]
---

# Styling System Overview

**Tailwind CSS v4**, CSS-first. There is **no `tailwind.config.ts`** — all design
tokens live in `@theme` blocks inside `src/app/globals.css` (487 lines).

## Composition chain (`globals.css`)

```css
@import "../../node_modules/tailwindcss";
@import "./typescale.css";                       /* generated M3 scale → [[Typography Scale]] */
@import "../features/landing/animations.css";
@custom-variant dark (&:where(.dark, .dark *));  /* class-based dark mode */
@theme { /* colors, shadows, spacing-nav */ }
@theme inline { /* typefaces */ }
:root { /* nav-h, rings, gradient stops */ }
.dark  { /* semantic flips */ }
.male  { /* gender palette flips */ }
/* component classes: gradients, navbar blend, animations */
```

`postcss.config.mjs` = `@tailwindcss/postcss` only.

## Token namespaces

| Namespace | Declared in | Example | Consumed as |
| --- | --- | --- | --- |
| `--color-*` | `@theme` | `--color-brand-primary: #6EC1E4` | utilities `bg-brand-primary`, `text-ink`, `bg-accent-green`… |
| `--shadow-*` | `@theme` | `--shadow-elevation-2` | `shadow-elevation-2` |
| `--spacing-nav` | `@theme` | `4rem` | `pt-nav` |
| `--font-*` | `@theme inline` | `--font-sans` | `font-sans` |
| `--md-sys-typescale-*` | `typescale.css` `:root` | `--md-sys-typescale-body-large-size` | `md-typescale-*` utilities + CSS |
| `--grad-*`, `--ring-*`, `--nav-h` | `:root` | `--grad-accent: #EC4899` | raw `var()` in gradients/rings |

Full inventories: [[Color Tokens]] · [[Typography Scale]] · [[Spacing Shadows & Motion]].

## Hard rules

- Never hardcode hex values in components — consume tokens (the pink/green gender flip only works through tokens).
- Never write `text-[Npx]` class literals or inline `fontSize` — **ESLint bans both** (see [[Testing Setup]]).
- Never edit `src/app/typescale.css` by hand; never run `gen:typescale` as-is (destructive) — see [[Typography Scale]].
- Every color-sensitive UI must be checked in **4 combos**: light/dark × female/male. `.dark .male` has one extra flip (`--color-green-leaf: #7fd968`).

> [!danger] Naming trap: `--color-accent-green` is **PINK** (`#EC4899`) in the default (female) theme; it becomes green (`#61CE70`) only under `.male`. Likewise `--color-teal*` aliases point at indigo/pink, not teal. Trust [[Color Tokens]], not names.

Related: [[00 Home]] · [[Color Tokens]] · [[Typography Scale]] · [[Theming Pipeline]]
