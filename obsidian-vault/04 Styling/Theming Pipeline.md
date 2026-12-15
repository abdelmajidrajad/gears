---
title: Theming Pipeline
tags: [gheras/styling, theming, dark-mode]
project: gheras-academy
updated: 2026-11-15
sources: ["src/features/theme/**", "src/app/layout.tsx", "src/app/globals.css"]
---

# Theming Pipeline (Dark mode + Gender palettes)

Two independent axes, both class-driven on `<html>`:
- **Theme:** `.dark` (light is default) — key `gheras_theme`
- **Gender palette:** `.male` (pink female default) — key `gheras_gender`

## 1. Pre-paint script (FOUC prevention)

`src/features/theme/ThemeScript.tsx` — inline `<script>` in `<head>` of the root layout (verbatim):

```js
(function(){try{var t=localStorage.getItem("gheras_theme");var d=t?t==="dark":window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches;document.documentElement.classList.toggle("dark",d);}catch(e){}})();
(function(){try{if(localStorage.getItem("gheras_gender")==="male"){document.documentElement.classList.add("male");}}catch(e){}})();
```

Root layout uses `suppressHydrationWarning` on `<html>` because these classes change SSR output.

## 2. Tailwind wiring

`globals.css`: `@custom-variant dark (&:where(.dark, .dark *));` → all `dark:` utilities key off the class, not media. Token value flips per [[Color Tokens]].

## 3. Reactive hooks

- `useThemeMode()` → `{ dark, setDark }` — `useSyncExternalStore` over: `MutationObserver` on `<html>` class changes + `matchMedia('(prefers-color-scheme: dark)')` + `onStorageWrite` (same-tab) + storage events. Exports `getSnapshot`/`getServerSnapshot`.
- `useGenderMode()` → `{ gender, setGender, toggleGender }` — same observer pattern, key `gheras_gender`.
- `useTheme()` → `{ dark, toggle, setDark, followSystem }` — **older duplicate** of the same store (no same-tab observation). Prefer `useThemeMode`. ([[Known Constraints & Tech Debt]] #9)

## 4. UI toggles

`ThemeToggle.tsx`, `GenderModeToggle.tsx` (exported via the only feature barrel: `@/src/features/theme`).

## What flips vs what doesn't

| Axis | Flips | Stays fixed |
| --- | --- | --- |
| `.dark` | surfaces, text neutrals, rings, `brand-text`/`green-leaf` text colors, `color-scheme` (native scrollbars/controls) | brand-primary/hover/indigo, olive/cream/peach, gold pair |
| `.male` | accent-green pair → green, green-leaf, accent-teal/brick/emerald/sage, all `--grad-*` stops, rgb triplets | brand blues, neutrals, surfaces |
| `.male.dark` | `--color-green-leaf: #7fd968` (lighter for dark surfaces) | — |

`.dark .navbar-hero-blend` suppresses the gradient/blur overlay entirely (hero is already dark).

## Component rules

- Components **never** hardcode theme values — consume semantic utilities (`bg-surface-page`, `text-ink`, `bg-accent-green`, …) so both flips work automatically.
- Any new accent color must exist as a token with all 4 combos defined (light/dark × female/male).
- Verify visually in all 4 combos — `/dev/buttons` + Playwright spec do exactly this via `localStorage['gheras_theme']` init scripts ([[Testing Setup]]).

Related: [[00 Home]] · [[Color Tokens]] · [[State Management]] · [[Testing Setup]]
