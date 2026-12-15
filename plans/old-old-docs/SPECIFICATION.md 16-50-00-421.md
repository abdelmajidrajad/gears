# SPEC-09 — FEAT-09 Theming & design system

**Purpose.** Give the site its visual identity, two theme axes, and a token layer that
nothing may bypass.
**Layer:** `FE` (frontend, as built) · **Requirements:** `REQ-062`…`066` · **Stories:** `US-X-013`
**Derived from:** `plans/phase-3/TECHNICAL-SPEC.md` §3.4–§3.5 · `plans/phase-4/DESIGN-SYSTEM.md` · `plans/phase-1/REQUIREMENTS.md` §9
**No implemented code changes.**

## 1. Entry points & access

| Address | Persona access | Rendering | Notes |
|---|---|---|---|
| `/dev/buttons` | Public in dev; `notFound()` in production | `'use client'` | the `Button` prop matrix — the Playwright target |
| `/dev/inputs` | Public in dev; `notFound()` in production | `'use client'` | the `Input` prop matrix — **no visual spec exists for it** |

Everything else in the product consumes this unit's output without routing to it.

## 2. Data & domain model

| Thing | Source | Notes |
|---|---|---|
| Colour, elevation, spacing | `src/app/globals.css` | `@theme` — 44 `--color-*` tokens, 5 elevations, 1 spacing token; `@theme inline` — 3 font aliases; `:root` — 12 `--grad-*` stops, 2 focus rings, 2 RGB triplets; `.dark` — 13 flips; `.male` — 8 accent flips + gradients; `.male.dark` — 1 further flip |
| Type scale | `src/app/typescale.css` | **65** `--md-sys-typescale-*` tokens (60 role tokens + 5 font aliases) and **15** `@utility md-typescale-*` classes — M3 **+6 px** on every size and line-height |
| Typefaces | `src/app/fonts.ts` | Tajawal 400/500/700/800 (used); `IBM_Plex_Sans_Arabic` (**loaded, never applied**) |
| Theme state | `src/features/theme/useThemeMode.ts` | `theme ∈ {light, dark}`, key `gheras_theme` |
| Gender state | `src/features/theme/useGenderMode.ts` | `gender ∈ {female, male}`, key `gheras_gender` |
| Legacy theme store | `src/features/theme/useTheme.ts` | a **second** store over the same key, without same-tab observation → `INT-025` |

## 3. Server contracts

**None** — but `ThemeScript` is a **server-rendered inline script** in `<head>`, which is
how the theme is applied *before first paint*. It must be whitelisted by the CSP
(`REQ-079`).

## 4. Session & access

**None.** The theme is a device preference, not user data.

## 5. Integration contracts

**None.** No SDK, no network call, no font CDN beyond `next/font/google` (self-hosted
at build time by Next).

## 6. State model

| State | Where | Shape |
|---|---|---|
| Theme + gender | `useThemeMode` / `useGenderMode` | `useSyncExternalStore` over **three** sources: a `MutationObserver` on `<html>`'s class attribute, the `storage` event, and `onStorageWrite` for same-tab writes. `useThemeMode` additionally follows `prefers-color-scheme` while there is no stored override |
| Pre-paint application | `ThemeScript` | an inline script that reads `localStorage` and `prefers-color-scheme` and sets the classes before React hydrates — **no flash of the wrong theme** |
| Native chrome | `globals.css` | `color-scheme: light` / `dark` on `:root` / `.dark` |

**Four combinations** exist: light/dark × female/male.

## 7. Content & copy sources

| What | Source | Rule |
|---|---|---|
| Every colour, elevation and spacing value | `src/app/globals.css` | Components consume **semantic utilities** only (`text-ink`, `bg-surface-card`, `text-secondary`, `text-muted`, `border-divider`, `bg-accent-green`, `text-green-leaf`, `shadow-elevation-2`) |
| Every text size | `src/app/typescale.css` | the 15 `md-typescale-*` roles. ESLint rejects `text-[Npx]` and inline `fontSize` |
| Arabic typography | `globals.css` | `:lang(ar)` nullifies letter-spacing · `font-synthesis: none` · `tracking-*` emits `letter-spacing: normal` globally · `h1`–`h6 { text-wrap: balance }` · `.md-reading { max-inline-size: 65ch }` |

## 8. Gaps & conflicts

| Gap | Impact | Intake |
|---|---|---|
| **No radius tokens and no spacing scale** — only `--spacing-nav`; radii are Tailwind defaults | The signature pill (`rounded-[20em]`) is a literal in ~10 files | `INT-012` |
| **The type-scale generator and the committed file disagree** | `verify:typescale` **fails** and `gen:typescale` would **destroy** the `@utility` layer | `INT-015` / `REQ-066` |
| `useTheme` duplicates `useThemeMode` over one key | A same-tab write through one store does not notify the other — a latent desync | `INT-025` |
| The theme rule is enforced by convention, not by lint | A component could branch on `.dark` and nothing would stop it | `INT-023` |
| `IBM_Plex_Sans_Arabic` is downloaded and never applied | A wasted download on every page | `INT-027` |
| No motion tokens, no iconography token | Durations and icon sizes are literals | `INT-012` |
| Safe-area insets appear once | The mobile shop nav only | `INT-012` |
| `<meta name="theme-color">` is missing | The browser chrome does not follow the theme | `INT-012` |

## 9. Diagrams — UML class diagram

The design system's model is small and **token-level**: two axes, one token layer, one
type scale. The class diagram is the contract every other unit implements against.

```mermaid
classDiagram
    class ThemeMode {
        <<enumeration>>
        light
        dark
    }

    class GenderMode {
        <<enumeration>>
        female
        male
    }

    class ThemeState {
        +ThemeMode theme
        +GenderMode gender
        +boolean dark
        +boolean male
    }

    class ThemeScript {
        +apply() void
        +read() ThemeState
    }

    class ThemeStore {
        +getTheme() ThemeMode
        +setTheme(mode) void
        +subscribe(listener) void
    }

    class GenderStore {
        +getGender() GenderMode
        +setGender(mode) void
        +subscribe(listener) void
    }

    class TokenLayer {
        +string surfacePage
        +string surfaceCard
        +string ink
        +string secondary
        +string muted
        +string divider
        +string accentGreen
        +string greenLeaf
        +string brandIndigo
        +string ringBrand
        +string elevation1
        +string elevation4
    }

    class TypeRole {
        <<enumeration>>
        displayLarge
        headlineMedium
        titleMedium
        bodyLarge
        bodyMedium
        labelMedium
    }

    class TypeScale {
        +TypeRole role
        +string size
        +string lineHeight
        +string weight
        +string tracking
    }

    class Showcase {
        +ThemeState state
        +render() JSX
    }

    ThemeState --> ThemeMode
    ThemeState --> GenderMode
    ThemeScript ..> ThemeStore : reads
    ThemeScript ..> GenderStore : reads
    ThemeScript ..> ThemeState : applies
    ThemeStore --> ThemeMode
    GenderStore --> GenderMode
    Showcase --> ThemeState
    Showcase ..> TokenLayer : consumes
    Showcase ..> TypeScale : consumes
    TypeScale --> TypeRole
```

## 10. Diagrams — sequence diagram

The **no-flash** sequence — the reason the theme is a pre-paint script and not a React
effect.

```mermaid
sequenceDiagram
    actor Visitor
    participant Browser
    participant Script as ThemeScript (inline, in <head>)
    participant Store as localStorage
    participant Css as :root / .dark / .male
    participant App as React app

    Visitor->>Browser: GET /
    Browser->>Script: run before first paint
    Script->>Store: read gheras_theme, gheras_gender
    Store-->>Script: dark | light, female | male
    alt no stored theme
        Script->>Script: matchMedia('(prefers-color-scheme: dark)')
    end
    Script->>Css: add .dark and/or .male to <html>
    Note over Script,Css: the correct theme is painted first — no flash
    Browser->>App: hydrate
    App->>Store: useThemeMode() → subscribe
    Store-->>App: theme
    App-->>Visitor: the themed page

    Visitor->>App: toggle the theme
    App->>Store: setTheme('dark')
    Store->>Store: write localStorage + notify every subscriber (onStorageWrite)
    Store-->>App: the new value
    App->>Css: the class flips → the tokens re-resolve
```

**The duplicate store.** `useTheme.ts` is a **second** `ThemeStore` over the same
`gheras_theme` key, and it does **not** subscribe to same-tab writes — so a write
through one store does not notify the other (`INT-025`). The class diagram shows the
intended single store.

## 11. Diagrams — Postgres ERD

**This feature owns no table, and must not.** A theme is a **device preference**, not
user data: it stays in `localStorage` and is **not** migrated
(`plans/phase-3/DATABASE-DESIGN.md` §5).

```mermaid
erDiagram
    FEAT_09_PREF {
        text gheras_theme "localStorage only — light | dark"
        text gheras_gender "localStorage only — female | male"
    }
    FEAT_09_PREF }o..|| users : "not a user attribute (no FK)"
```

**If a theme ever became account-scoped**, it would be a seventh table — and it should
not be: two people on the same browser can legitimately want different themes, and the
device is the right owner.
Full schema: `../../phase-3/DATABASE-DESIGN.md` §2, §5.

## Cross-feature links

| Direction | What |
|---|---|
| **Consumed by every unit** | The token layer, the type roles and both theme axes |
| Feeds `FEAT-02` | The showcase pages are the only automated visual surface |
| Pairs with `FEAT-10` | Both enforce "one source, no literals" — one for copy, one for visual tokens |
| Will consume `FEAT-11` | The CSP must whitelist the inline `ThemeScript` (`REQ-079`) |
| Owns no table | confirmed in `plans/phase-3/DATABASE-DESIGN.md` §4–§5 |
