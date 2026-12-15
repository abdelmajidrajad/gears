# SPEC-09 — FEAT-09 Theming & design system

**Purpose.** Give the site its visual identity, two theme axes, and a token layer that
nothing may bypass.
**Layer:** `FE` (frontend, as built) · **Requirements:** `REQ-062`…`066` · **Stories:** `US-X-013`

## 1. Entry points & access

| Address | Persona access | Rendering | Notes |
|---|---|---|---|
| `/dev/buttons` | Public in dev; `notFound()` in production | `'use client'` | The `Button` prop matrix — the Playwright target |
| `/dev/inputs` | Public in dev; `notFound()` in production | `'use client'` | The `Input` prop matrix — **no visual spec exists for it** |

Everything else in the product consumes this unit's output without routing to it.

## 2. Data & domain model

| Thing | Source | Notes |
|---|---|---|
| Colour, elevation, spacing | `src/app/globals.css` | `@theme` — 44 `--color-*` tokens, 5 elevations, 1 spacing token; `@theme inline` — 3 font aliases; `:root` — 12 `--grad-*` stops, 2 focus rings, 2 RGB triplets; `.dark` — 13 flips; `.male` — 8 accent flips + gradients; `.male.dark` — 1 further flip |
| Type scale | `src/app/typescale.css` | **65** `--md-sys-typescale-*` tokens (60 role tokens + 5 font aliases) and **15** `@utility md-typescale-*` classes — M3 **+6 px** on every size and line-height |
| Typefaces | `src/app/fonts.ts` | Tajawal 400/500/700/800 (used); `IBM_Plex_Sans_Arabic` (**loaded, never applied** — `INT-027`) |
| Theme state | `src/features/theme/useThemeMode.ts` | `theme ∈ {light, dark}`, key `gheras_theme` |
| Gender state | `src/features/theme/useGenderMode.ts` | `gender ∈ {female, male}`, key `gheras_gender` |
| Legacy theme store | `src/features/theme/useTheme.ts` | A **second** store over the same key, without same-tab observation (`INT-025`) |

## 3. Server contracts

**None** — but `ThemeScript` is a **server-rendered inline script** in `<head>`, which is
how the theme is applied *before first paint*.

## 4. Session & entitlement

**None.**

## 5. Integration contracts

**None.** No SDK, no network call, no font CDN beyond `next/font/google` (self-hosted at
build time by Next).

## 6. State model

| State | Where | Shape |
|---|---|---|
| Theme + gender | `useThemeMode` / `useGenderMode` | `useSyncExternalStore` over **three** sources: a `MutationObserver` on `<html>`'s class attribute, the `storage` event, and `onStorageWrite` for same-tab writes. `useThemeMode` additionally follows `prefers-color-scheme` while there is no stored override |
| Pre-paint application | `ThemeScript` | an inline script that reads `localStorage` and `prefers-color-scheme` and sets the classes before React hydrates — **no flash of the wrong theme** |
| Native chrome | `globals.css` | `color-scheme: light` / `dark` on `:root` / `.dark` — scrollbars and form controls follow the theme |

**Four combinations** exist: light/dark × female/male.

## 7. Content & copy sources

| What | Source | Rule |
|---|---|---|
| Every colour, elevation and spacing value | `src/app/globals.css` | Components consume **semantic utilities** only (`text-ink`, `bg-surface-card`, `bg-accent-green`, `text-green-leaf`, `border-divider`, `shadow-elevation-2`) |
| Every text size | `src/app/typescale.css` | The 15 `md-typescale-*` roles. ESLint rejects `className="… text-[Npx] …"` and inline `style={{ fontSize }}` |
| Arabic typography | `globals.css` | `:lang(ar)` nullifies letter-spacing · `font-synthesis: none` · `tracking-*` emits `letter-spacing: normal` globally · `h1`–`h6 { text-wrap: balance }` · `.md-reading { max-inline-size: 65ch }` |

## 8. Gaps & conflicts

| Gap | Impact | Intake |
|---|---|---|
| **The type-scale generator and the committed file disagree** | The generator emits `.md-typescale-*`; the file uses Tailwind v4 `@utility md-typescale-*`. `verify:typescale` **fails**, and `gen:typescale` would **destroy** the utility layer | `INT-015` / `REQ-066` |
| **No radius tokens** | The signature pill shape (`rounded-[20em]`) is a literal in ~10 files | `INT-012` |
| **No spacing scale** | Every gap is a Tailwind literal; no rhythm is enforceable | `INT-012` |
| No motion tokens and no iconography token | Durations and icon sizes are literals | `INT-012` |
| `useTheme` duplicates `useThemeMode` over one key | A same-tab write through one store does not notify the other — a latent desync | `INT-025` |
| The theme rule is enforced by convention, not by lint | A component could branch on `.dark` and nothing would stop it | `INT-023` |
| `IBM_Plex_Sans_Arabic` is downloaded and never applied | A wasted download on every page | `INT-027` |
| The visual suite is **red** and covers one component | `test:visual` fails (no committed baselines); no product surface is snapshotted | `INT-014` |

## Cross-feature links

| Direction | What |
|---|---|
| **Consumed by every unit** | The token layer, the type roles and both theme axes |
| Feeds `FEAT-02` | The showcase pages are the only automated visual surface |
| Pairs with `FEAT-10` | Both enforce "one source of truth" — one for copy, one for visual tokens |
| Will consume `FEAT-11` | Security headers and CSP will constrain inline scripts — the `ThemeScript` must be whitelisted (`REQ-079`) |
