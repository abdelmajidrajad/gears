---
title: Spacing Shadows & Motion
tags: [gheras/styling, spacing, motion]
project: gheras-academy
updated: 2026-11-15
sources: ["src/app/globals.css", "src/features/*/animations.css"]
---

# Spacing, Shadows, Radii, Breakpoints & Motion

## Spacing

- **No custom spacing system** beyond Tailwind v4 defaults (0.25rem base). One project token exists: `--spacing-nav: 4rem` → utility `pt-nav` for pages under the fixed navbar.
- `:root { --nav-h: 4rem; }` — raw var used by nav code.
- Anchored sections: `:where(section[id], header[id], div[id]) { scroll-margin-top: 5rem; }`.
- Navbar compact height: `.navbar-compact { height: 64px; }`.
- Reading measure: `.md-reading { max-inline-size: 65ch; }`.

## Shadows (`@theme` — utilities `shadow-elevation-*`)

```css
--shadow-elevation-1: 0 1px 2px rgba(15,23,42,.06), 0 0 1px rgba(15,23,42,.04);
--shadow-elevation-2: 0 2px 4px rgba(15,23,42,.06), 0 6px 14px rgba(15,23,42,.06);
--shadow-elevation-3: 0 4px 8px rgba(15,23,42,.06), 0 16px 32px rgba(15,23,42,.08);
--shadow-elevation-4: 0 8px 16px rgba(15,23,42,.08), 0 24px 48px rgba(15,23,42,.10);
--shadow-card: var(--shadow-elevation-2); /* legacy alias; also .card-shadow class */
```
Plus `.dock-item-active` (indigo-tinted, uses `--color-brand-indigo-rgb`).

## Border radii

> [!info] **No radius tokens exist** (no `--radius-*` in `@theme`). Components use Tailwind default `rounded-*` utilities. If you need a consistent radius scale, that's a new decision — don't invent tokens silently.

## Breakpoints

Tailwind v4 **defaults** (no override in `@theme`): `sm` 40rem/640px · `md` 48rem/768px · `lg` 64rem/1024px · `xl` 80rem/1280px · `2xl` 96rem/1536px. Mobile patterns are handled with default prefixes + `useMediaQuery` ([[Custom Hooks & Lib]]).

## Motion conventions

Keyframes in `globals.css` (all respect `prefers-reduced-motion: reduce` where listed):

| Animation | Timing | Reduced-motion? |
| --- | --- | --- |
| `thumbShimmer` (`.thumbnail-shimmer`) | 1.4s ease-in-out infinite | ✅ disabled |
| `progressAnimation` (`.success-progress-bar`) | 5s linear | — |
| `success-fade-in` (`.animate-success`) | 5s ease-in-out | — |
| `error-fade-in` (`.animate-error`) | 300ms ease-out | — |
| `gradientShift` / `floatShape` (`.float-shape`) | 9s ease-in-out | ✅ disabled |
| `contact-pop` | 400ms `cubic-bezier(0.34, 1.56, 0.64, 1)` | ✅ disabled (+ opacity/transform reset) |
| `contact-shake` | 300ms ease-in-out | ✅ disabled |
| navbar blend opacity | 150ms ease | n/a |

`html { scroll-behavior: smooth }` → `auto` under reduced motion. Feature-level animation CSS: `src/features/landing/animations.css`, `src/features/auth/animations.css` (classes: `.form-fade`, `.otp-shell`, `.otp-box`, `.spinner`, `.country-panel-in`, `.success-progress-bar`, …).

JS animation libraries: **gsap** only in `landing/components/AccordionGallery.tsx`; **ogl** WebGL only in `GradientWaves`. `motion` package is dead ([[Tech Stack]]).

> [!tip] Playwright runs with `reducedMotion: 'reduce'` ([[Testing Setup]]) — anything animation-dependent must still render correctly with animations off. Check `usePrefersReducedMotion` for JS-side gating.

Related: [[00 Home]] · [[Styling System Overview]] · [[Typography Scale]] · [[Testing Setup]]
