---
title: Skills
tags: [gheras/agent, skills]
project: gheras-academy
updated: 2026-11-15
sources: ["repo-wide", ".kilo/skills/**", ".kilo/rules/git-readonly.md"]
---

# 🎓 Skills — competencies required on this project

What an agent must understand to operate correctly here. Repo-installed skill packs: `.kilo/skills/nextjs-material-3-typography/`, `.kilo/skills/vercel-react-best-practices/` (76 rules), `.kilo/rules/git-readonly.md`. (`.kilo/skills/app-styling-theming-skill/SKILL.md` is an unexecuted plan, not a skill.)

## S1 · Next.js 16 App Router
- Server vs client components: route shells stay server; feature pages are `'use client'`. Only async server pages: programs×2, product.
- Next 16: `params`/`searchParams` are **Promises** (`await params`); `useSearchParams` needs `<Suspense>`; React 19 ref-as-prop is used in tests.
- `next/image` + `remotePatterns` (flagcdn, ytimg); `next/font/google` via `src/app/fonts.ts`; `next/link` in `ButtonLink`.
- Static-first: don't add `cookies()`/headers to the root layout without intent ([[Architecture Decisions]] #2).

## S2 · Tailwind CSS v4 (CSS-first)
- Config lives in `@theme` inside `globals.css`; **no `tailwind.config.ts`**. Custom variant: `@custom-variant dark`.
- Utilities derive from tokens (`bg-surface-page`, `text-ink`, `shadow-elevation-2`, `pt-nav`).
- `@utility` layer semantics (why `typescale.css` uses it).

## S3 · M3 typography system
- Use `md-typescale-<role>-<size>` classes; never arbitrary font sizes ([[Typography Scale]]).
- Arabic tracking is zeroed by design; `tracking-*` is neutralized — never reintroduce letter-spacing.

## S4 · RTL / Arabic-first UI
- `<html lang="ar" dir="rtl">` is hardcoded; logical CSS properties (`ms-/me-/ps-/pe-`, `start/end`) over left/right. Icons positioned `start`/`end`, inputs `prefix`/`suffix`. `Field.tsx`/`ContactFormField.tsx` use per-field `dir`.
- Arabic-Indic digits normalize via `@/src/utils/digits`; Intl locales used: `ar-EG-u-nu-latn`, `ar-u-nu-latn`, `en-US` (prices).

## S5 · Token-driven theming
- 4-combo awareness: light/dark × female/male ([[Theming Pipeline]]). New colors = new tokens with all combos. Pre-paint script + `suppressHydrationWarning` contract.

## S6 · Mock-backend data patterns
- Lookups in `data/lookup.ts` (server-safe), services in `services/` (async seam), localStorage persistence with hydration guards ([[Data Flow & Fetching]], [[State Management]]).
- React Query only where a cache genuinely helps (thumbnail pattern: `staleTime: Infinity`).

## S7 · Testing & verification
- Vitest + RTL: explicit imports (`globals: false`), class-string assertions (`css: false`), axe pass for interactive components ([[Testing Setup]]).
- Playwright visual: chromium-only, `reducedMotion: reduce`, `data-visual` hooks on showcase pages, theme via `addInitScript`.
- Always run: `lint → typecheck → test → build`.

## S8 · Feature-based architecture
- New pages = thin server shell in `src/app` + feature page under `src/features/<name>/pages/`; reuse `data/`, `types/`, `labels.ts` layout ([[Folder Conventions]]).

## S9 · Repo-specific workflows
- Git read-only compliance (hand commands to human) — `.kilo/rules/git-readonly.md`.
- `.gitignore` traps (`docs`, `tests`) — force-add needed, human executes.
- Type scale changes only via generator (after fixing `@utility` mismatch).

## S10 · Performance & motion discipline
- Heavy libs confined: gsap (1 file), ogl (1 file), vidstack (1 file) — don't spread them.
- Respect `prefers-reduced-motion` for any new animation (CSS media + `usePrefersReducedMotion`).
- `font-synthesis: none` — don't rely on faux bold for missing Tajawal weights (400/500/700/800 only).

Related: [[00 Home]] · [[Helpers]] · [[Rules]] · [[Typography Scale]]
