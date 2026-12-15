---
title: Testing Setup
tags: [gheras/tooling, testing]
project: gheras-academy
updated: 2026-11-15
sources: ["vitest.config.ts", "vitest.setup.ts", "playwright.config.ts", "tests/**", "eslint.config.js"]
---

# Testing Setup

## Unit — Vitest + Testing Library + axe

`vitest.config.ts`: `environment: 'jsdom'`, `globals: false` (import `describe/it/expect` from `'vitest'`), `setupFiles: ['./vitest.setup.ts']`, `css: false` (assert class strings, not computed styles), `include: ['tests/unit/**/*.test.{ts,tsx}']`, alias `'@' → repo root`.

`vitest.setup.ts`: registers `@testing-library/jest-dom/vitest` matchers, `cleanup()` afterEach, `matchMedia` polyfill (only if absent).

Existing tests:
- `tests/unit/Button.test.tsx` (304 lines) — 11 describes: variants/tones, `--btn-text-size` default (`calc(var(--md-sys-typescale-label-large-size) - 2px)`), aria-label warning, React 19 ref forwarding, **`'has no axe violations on a representative matrix'`** (axe-core, `region` rule disabled)
- `tests/unit/ButtonLink.test.tsx` — real `<a>` href, disabled semantics, icon-only warning, override props
- **Empty:** `tests/unit/auth/`, `tests/unit/theme/`, `tests/e2e/` — no coverage for auth flow, theme hooks, eshop, programs, profile, landing

No coverage config/provider installed.

## Visual — Playwright (chromium only)

`playwright.config.ts`: `testDir: './tests/visual'`, `fullyParallel: false`, `workers: 1`, `retries: 0`, `reporter: list`, `baseURL: http://localhost:3000`, viewport 1280×720, **`reducedMotion: 'reduce'`**, `screenshot: 'only-on-failure'`, snapshot template `{testDir}/{testFilePath}-snapshots/{arg}-{platform}{ext}`, webServer `npm run dev` (reuseExistingServer, 120s timeout).

`tests/visual/button.spec.ts` — loops `['light','dark']`, sets `localStorage['gheras_theme']` via `addInitScript`, waits `networkidle` + `document.fonts.ready` + `[data-visual="matrix-all"]`, screenshots: `matrix-*`, per-tone sections, `overrides-*`, `icon-only-*`, `links-*`, states (light only).

> [!warning] **No baselines are committed** (`button.spec.ts-snapshots/` is empty) → `npm run test:visual` fails on first run. Generate with `npm run test:visual:update`, then the human commits them with `git add -f tests/` (`tests` is in `.gitignore`). `input.spec.ts` does not exist despite `/dev/inputs` + its snapshot dir existing. `@axe-core/playwright` is installed but unused.

## Lint (`eslint.config.js` — flat config)

`eslint-config-next/core-web-vitals` + `/typescript`; ignores `.next`, `out`, `build`, `next-env.d.ts`, `.kilo/worktrees/**`. Custom rules = two `no-restricted-syntax` bans (both **string-literal only**):

1. `className="... text-[Npx] ..."` → *"Use M3 type roles (md-typescale-*) instead of arbitrary sizes"*
2. inline `style={{ fontSize: … }}` → *"Use CSS custom properties or Tailwind text-* utilities instead of inline fontSize"*

> [!tip] Template-literal classNames escape both bans — still forbidden by convention ([[Rules]]). When adding tests, follow the Button test style: matrix-driven, assert `data-*` attributes and class strings, add an axe pass for new interactive components.

Related: [[00 Home]] · [[Scripts & Commands]] · [[Environment & Config]] · [[Rules]]
