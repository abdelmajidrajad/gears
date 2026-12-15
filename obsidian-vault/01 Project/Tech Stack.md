---
title: Tech Stack
tags: [gheras/project, stack]
project: gheras-academy
updated: 2026-11-15
source: package.json
---

# Tech Stack (exact, from `package.json`)

## Dependencies

| Package | Version | Actually used? | Where |
| --- | --- | --- | --- |
| `next` | **16.3.3** (pinned) | ✅ core | everywhere |
| `react` / `react-dom` | `^19.2.8` | ✅ core | everywhere (React 19 ref-as-prop used in Button tests) |
| `@tanstack/react-query` | `^5.104.1` | ✅ 2 files only | `src/features/programs/components/ThumbnailProvider.tsx`, `hooks/useLessonThumbnail.ts` |
| `@vidstack/react` + `vidstack` | `^1.15.6` | ✅ 1 file | `src/features/programs/components/VideoPlayer.tsx` |
| `aioli-design` | `^0.7.0` | ❌ **dead** — zero imports in `src/` | only in `.kilocode/mcp.json` |
| `clsx` | `^2.1.1` | ✅ 2 files | `Button/buttonStyles.tsx`, `Input/inputStyles.tsx` |
| `gsap` | `^3.15.0` | ✅ 1 file | `src/features/landing/components/AccordionGallery.tsx` |
| `lucide-react` | `^1.33.0` | ✅ ~60 files | icons everywhere + `type LucideIcon` props |
| `motion` | `^13.5.1` | ❌ **dead** — zero imports (no framer-motion either) | — |
| `ogl` | `^1.0.11` | ✅ 1 file | `src/features/landing/components/GradientWaves/GradientWaves.tsx` (WebGL) |
| `tailwind-merge` | `^2.6.0` | ✅ 2 files | inside the duplicated `cn()` |

## Dev dependencies

`@tailwindcss/postcss` `^4.3.3` · `tailwindcss` `^4.3.3` · `typescript` `^5` ·
`eslint` `^9` + `eslint-config-next` `16.3.3` · `vitest` `^2.1.8` ·
`@vitejs/plugin-react` `^4.3.4` · `jsdom` `^26.0.0` ·
`@testing-library/react` `^16.1.0` / `jest-dom` `^6.6.3` / `user-event` `^14.5.2` ·
`@playwright/test` `^1.50.0` · `axe-core` `^4.10.2` · `@axe-core/playwright` `^4.13.0` (**installed, never imported**) · `@types/node` `^24.13.3`, `@types/react` `^19.2.17`, `@types/react-dom` `^19.2.3`

## ⚠️ Phantom dependency: zod

> [!danger] `zod` is imported by `src/features/auth/schema/index.ts:1` and
> `src/features/contact/schema/index.ts:1` but is **NOT declared in `package.json`**.
> It resolves only transitively via dead `aioli-design` (`zod@^4.3.6`). Removing
> `aioli-design` without adding `zod` explicitly will break the build.

## Fonts

`src/app/fonts.ts` — `next/font/google`:
- **Tajawal** (400/500/700/800, arabic+latin, `display: swap`) → `--font-tajawal` — the only font actually consumed
- **IBM Plex Sans Arabic** (400/500/600/700) → `--font-ibm-plex-arabic` — **loaded but never wired** (dead download)

> [!tip] Versions in `README.md` (zod 4.5.4, lucide 1.38.0, TS 5.9.3) are stale. The lockfile + `package.json` above are the source of truth.

Related: [[00 Home]] · [[Project Overview]] · [[Known Constraints & Tech Debt]] · [[Typography Scale]]
