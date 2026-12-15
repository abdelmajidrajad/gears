# Phase 4 — UI/UX & Design System (the LOOK)

**Project:** أكاديمية غراس العلم (Gheras Academy) — `gears-new-front-website`
**Upstream:** `phase-1/REQUIREMENTS.md`, `phase-2/USER-STORIES.md`, `phase-3/TECHNICAL-SPEC.md`
**Authority:** this document records the design system **as it is implemented** — the
token layer, the component map, the theming strategy and the adaptation rules that the
code already follows. Where the system does not define something, that is stated as a
gap and carried to `intake/INTAKE-LOG.md`; nothing here is a proposal to redesign
what already works.

**Goal.** Document the visual system **as it is** — the tokens, the theme axes, the
component map, the adaptation rules and the states — so that every surface is built
from the same parts, and so that the gaps are visible rather than implied.

**Outputs — the targeted documents this phase produces:**

| Output | Path | Contents |
|---|---|---|
| The phase document | `plans/phase-4/DESIGN-SYSTEM.md` (this file) | the identity audit, the theming strategy, the token layers, the component map, the platform adaptation rules, the assets and fonts, the accessibility and localisation rules, the surface-state matrix, the design proof |
| Per-unit design files | `plans/requirements/<unit>/DESIGN.md` | each unit's screens, component map, the required logic as interaction, the four error places, persona behaviour, the accessibility checklist, motion, copy and edge cases — **11 files** |
| The design gaps it finds | `plans/intake/INTAKE-LOG.md` | every undefined token family, missing shared component and unapproved state → `INT-012`, `INT-023`, `INT-025` |

**Downstream.** Phase 3 §3.4 states the design contract these files must satisfy;
Phase 5 verifies the design proof — the visual snapshots and the accessibility scans
that do not yet exist.

---

## Purpose

| Question | Answer as built |
|---|---|
| **Which themes does the product support?** | **Two independent axes, four combinations**: `light` / `dark`, and `female` (pink accent) / `male` (green accent). Default = light + female. Both axes persist in `localStorage` and are applied **before first paint** |
| **Which layout direction?** | **RTL only**, hardcoded at `<html lang="ar" dir="rtl">`. There is no LTR support and no direction toggle. The English fields in the data model are never rendered |
| **Dense or compact? Desktop-first or mobile-first?** | **Compact and mobile-first.** The navbar is a fixed 4 rem bar (`.navbar-compact`), the breakpoints are Tailwind's defaults, and there are three dedicated small-screen surfaces (the landing bottom nav, the shop bottom nav, the mobile hamburger panel). The decisions are **not recorded anywhere** → `INT-012` |
| **Which brand or visual identity is approved?** | **There is no brand document.** The identity is expressed as code — the token layer in `src/app/globals.css` — and as the academy's official statements in `src/lib/academy.ts`, both derived from the 33-page profile PDF. `README.md:184-190` documents a **different, stale palette** (navy `#1e3a5f`, teal `#0f766e`, gold `#e09f3e`, emerald `#15825f`) that does not match the code, and `THEME.md` — referenced by `README.md:91,180` — **does not exist** → `INT-012` |
| **How is the page chrome separated from the content?** | A single fixed navbar (`--nav-h: 4rem` / `--spacing-nav: 4rem`) is the only chrome. Pages pad themselves with `pt-nav` or `pt-[var(--nav-h)]`. Content width is `max-w-7xl` on the wide surfaces and `max-w-6xl` / `max-w-xl` on the focused ones (checkout, auth) |

### Scope note — the brand is the code

The template says "the approved brand or visual identity is the source of truth". Here
the **token layer is** the source of truth, and it is traceable:

| Layer | File | Authority |
|---|---|---|
| Colour, elevation, spacing, fonts | `src/app/globals.css` (`@theme`, `@theme inline`, `:root`, `.dark`, `.male`) | The live source of truth |
| Type scale | `src/app/typescale.css` — **generated** | The generated source of truth, with a broken generator → `INT-015` |
| Typefaces | `src/app/fonts.ts` | The live source of truth |
| Official statements | `src/lib/academy.ts`, `src/lib/academySocial.ts` | The single source of truth |
| The academy's *voice* | `docs/content/ghiras-academy-profile-transcription.md` | The written source of truth |
| A visual identity document | — | ❌ **Does not exist** → `INT-012` |

---

## 1. Identity audit — what the system defines, and what it does not

### 1.1 Colour

**44 `--color-*` tokens** plus **12 `--grad-*` gradient stops** govern colour — 56 of the
**70** custom properties declared in `globals.css` (the rest are 5 elevations, 2 focus
rings, 2 spacing, 3 font aliases and 2 scale multipliers).

| Group | Tokens | Notes |
|---|---|---|
| **Brand (fixed in both themes)** | `--color-brand-primary #6EC1E4` · `--color-brand-hover #5BAFDB` · `--color-brand-indigo #22205F` · `--color-brand-text #176E96` | The primary blue comes from the academy's own branding |
| **Accent (fixed in both themes)** | `--color-accent-green #EC4899` · `--color-accent-green-hover #DB2777` · `--color-green-leaf #BE185D` · `--color-accent-teal #E11D48` | Pink is the default accent; `.male` flips it to green |
| **Semantic neutrals (flip under `.dark`)** | `--color-heading-dark` · `--color-ink-hover` · `--color-secondary` · `--color-muted` | `#22205F` → `#dce2f1` in dark |
| **Highlights (fixed)** | `--color-olive #B8BB52` · `--color-cream #F4F4E7` · `--color-peach #FFBC7D` · `--color-accent-gold-deep #E09F3E` · `--color-accent-gold-bright #F5CB5C` | The gold pair is fixed for gradient text and fixed-dark panels |
| **Surfaces (flip under `.dark`)** | `--color-surface-page` · `--color-surface-card` · `--color-surface-card-alt` · `--color-surface-subtle` · `--color-surface-elevated` · `--color-divider` | 6 tokens, all flipped |
| **RGB triplets** | `--color-brand-indigo-rgb` · `--color-accent-green-rgb` | For `rgba()` / `color-mix()` without arbitrary hex parsing |
| **Semantic aliases** | `--color-foreground` → `--color-heading-dark` · `--color-background` → `--color-surface-page` · `--color-primary` · `--color-accent` · `--color-border` | The aliases components actually consume |
| **Legacy aliases (preserved)** | `--color-brand` · `--color-teal` · `--color-teal-deep` · `--color-teal-text` · `--color-teal-primary` · `--color-teal-deepest` · `--color-ink` · `--color-secondary-gray` · `--color-text-muted` · `--color-accent-gold` · `--color-accent-brick` · `--color-accent-soft` · `--color-accent-emerald` · `--color-accent-sage` | 14 tokens kept for backward compatibility. **Several map to the same value under different names** — the "pink is also teal" naming is confusing but consistent |
| **Gradient stops (`:root`, flipped by `.male`)** | `--grad-accent` · `--grad-accent-hover` · `--grad-accent-soft` · `--grad-accent-deep` · `--grad-accent-bright` · `--grad-rose` · `--grad-deep` · `--grad-deep-1/2/3` | Plus 3 RGB-triplet variants (`--grad-deep-rgb`, `--grad-rose-rgb`, `--color-*-rgb`) for `rgba()` / `color-mix()` |
| **Focus rings** | `--ring-brand` · `--ring-field` | Both flip under `.dark` |

### 1.2 Typography

| Element | As built |
|---|---|
| Typeface | **Tajawal** (400 / 500 / 700 / 800), `arabic` + `latin` subsets, `--font-tajawal`, `display: swap` |
| Second typeface | **IBM Plex Sans Arabic** (400 / 500 / 600 / 700) is loaded by `fonts.ts` into `--font-ibm-plex-arabic` and **never applied** — a wasted download on every page → `INT-027` |
| Font roles | `--font-brand` and `--font-plain` both alias `--font-tajawal` — the project is single-script, so brand and plain are the same family |
| Scale | **M3, +6 px on every size and line-height.** `display-large` = `3.9375rem` (M3: 57 px → 63 px); `body-large` = `1.375rem` (M3: 16 px → 22 px) |
| Token count | **65 `--md-sys-typescale-*` tokens** — 60 role tokens (15 roles × size / line-height / weight / tracking) plus 5 `--*-font` role aliases |
| Utility classes | **15 `@utility md-typescale-*` classes** — `display-{large,medium,small}`, `headline-{…}`, `title-{…}`, `body-{…}`, `label-{…}` |
| Scales | Two multipliers exist: `--md-typescale-lh-scale` and `--md-typescale-tracking-scale`, both defaulting to 1 — a lever for a future density pass |
| Arabic rules | `:lang(ar)` nullifies letter-spacing · `font-synthesis: none` · `tracking-*` utilities emit `letter-spacing: normal` globally · `h1`–`h6 { text-wrap: balance }` · `.md-reading { max-inline-size: 65ch }` |
| Generator | `scripts/generate-typescale.mjs` → `src/app/typescale.css`, checked by `npm run verify:typescale`. **The generator emits `.md-typescale-*` while the committed file uses `@utility md-typescale-*`** — the check fails and the generator would destroy the utility layer → `INT-015` |

### 1.3 Spacing — **not defined**

There is **one** custom spacing token, `--spacing-nav: 4rem`. Everything else is
Tailwind's default scale used literally in class names (`px-4`, `gap-3`, `py-10`,
`mt-6`, …). There is **no spacing scale of the academy's own**, and no documented
rhythm → `INT-012`.

### 1.4 Radii — **not defined**

**There are no radius tokens.** Radii are Tailwind defaults written literally:
`rounded-2xl` (cards and panels), `rounded-xl` (inputs), `rounded-[20em]` (the pill
shape used by the header buttons and the profile button), `rounded-full` (the logo,
the theme toggle, avatars), `rounded-md` (the mobile menu items), `rounded-lg`
(borders). The **pill** (`rounded-[20em]`) is the signature shape — it is the academy's
recognisable form — and it is not a token → `INT-012`.

### 1.5 Icons

**lucide-react 1.38.0**, imported per component as named icons. lucide no longer ships
brand icons, so the footer's social marks are **hand-inlined brand SVGs**
(`landing/components/Footer.tsx:9`). Icons are sized per component; the `Button` derives
its icon size from its size prop (16 / 18 / 20) and bumps it optically for icon-only
buttons (20 / 20 / 22). There is **no iconography token** → `INT-012`.

### 1.6 Elevation

Four M3-style soft, diffuse levels, each layering an ambient shadow with a tighter key
shadow over a slate-900 base:

| Token | Value |
|---|---|
| `--shadow-elevation-1` | `0 1px 2px rgba(15,23,42,.06), 0 0 1px rgba(15,23,42,.04)` |
| `--shadow-elevation-2` | `0 2px 4px rgba(15,23,42,.06), 0 6px 14px rgba(15,23,42,.06)` |
| `--shadow-elevation-3` | `0 4px 8px rgba(15,23,42,.06), 0 16px 32px rgba(15,23,42,.08)` |
| `--shadow-elevation-4` | `0 8px 16px rgba(15,23,42,.08), 0 24px 48px rgba(15,23,42,.10)` |
| `--shadow-card` | legacy alias → `--shadow-elevation-2` |

### 1.7 Motion

| Layer | As built |
|---|---|
| CSS keyframes | `src/app/globals.css` (4 `prefers-reduced-motion: reduce` blocks), `features/landing/animations.css`, `features/auth/animations.css` |
| `motion` 13.5.1 | `SlideBar`, `PlaylistPanel` (the orientation flip), `WatchPage`, `Dock` |
| `gsap` 3.15.0 | `AccordionGallery` only |
| `ogl` 1.0.11 | `GradientWaves` only — a WebGL shader on the hero |
| Reduced motion | Honoured in CSS **and** via `usePrefersReducedMotion`. Playwright runs the whole suite with `reducedMotion: 'reduce'` |
| Motion tokens | ❌ No duration or easing tokens — durations are literal (`duration-300`, `duration-500`) |

### 1.8 Asset formats

PNG (programme artwork, supervisor portraits, landing imagery — several with **Arabic
filenames**), SVG (3 programme logos), WebP, one PDF
(`public/profile/sample-certificate.pdf`), and `src/app/favicon.ico`.

### 1.9 What the system does **not** define

| Missing | Consequence | Intake |
|---|---|---|
| Radius tokens | The signature pill shape is a literal `rounded-[20em]` in ~10 places | `INT-012` |
| A spacing scale | Every gap is a Tailwind literal; no rhythm is enforceable | `INT-012` |
| Motion tokens | Durations and easings are literals | `INT-012` |
| An iconography token | Icon sizing is per component | `INT-012` |
| LTR behaviour | The layout is RTL-only; there is no mirrored layout to define | out of scope (`INT-013`) |
| Offline states | No offline pattern anywhere | `INT-023` |
| Permission / notification prompts | No toast, no banner kit | `INT-023` |
| A shared empty/error kit | Each feature invents its own (`EmptyState` is shared; error and skeleton components are per feature) | `INT-023` |
| Transaction states | The checkout has a success screen and a validation path, but no failure state | `INT-007` |
| A visual identity document | The identity is code-only; `README.md` describes a different palette | `INT-012` |

---

## 2. Audience & goal alignment

| | Persona 1 — زائر | Persona 2 — مسجّل الدخول |
|---|---|---|
| **Shares** | The same surfaces, the same components, the same tokens | The same |
| **Differs by** | The header CTA (`تسجيل الدخول` + `أنشئ حسابًا`) | The header CTA (`لوحتي`) |
| **Density** | Identical | Identical |
| **Surface needs** | Enough to understand the offer and start | Enough to resume |

**There is no density difference.** The design system therefore serves one layout with
one variable — the session flag — and the system is correct for that. The design-system
gap that follows is not a density gap; it is that the profile surface is a **generic
layout of a mock student** rather than a personalised one → `INT-006`.

---

## 3. Theming strategy

**As built, and it matches the template's target exactly:**

> *The token system defines colour roles, type scale, component variants and themes.
> The theme set is fixed here and enforced by a token-level switch, not per-component
> conditionals.*

| Rule | Implementation | Holds? |
|---|---|---|
| One token layer | `src/app/globals.css` — `@theme` (colour, elevation, spacing), `@theme inline` (fonts), `:root` (rings, gradients, triplets) | ✅ |
| Theme switching is a **token-level switch** | `.dark` and `.male` re-declare **token values**; no component branches on the theme | ✅ |
| Components consume semantic utilities | `text-ink`, `bg-surface-page`, `bg-surface-card`, `text-secondary`, `text-muted`, `border-divider`, `bg-accent-green`, `text-green-leaf`, `shadow-elevation-2` | ✅ |
| The theme is fixed | Exactly 4 combinations: light/dark × female/male | ✅ |
| No flash of the wrong theme | `ThemeScript` — a pre-paint inline script in `<head>` reads `localStorage` and `prefers-color-scheme` and sets the classes before React hydrates | ✅ |
| The choice persists | `gheras_theme` / `gheras_gender` in `localStorage` | ✅ |
| The choice is reactive | `useSyncExternalStore` over a `MutationObserver` on `<html>`'s class + the `storage` event + `onStorageWrite` for same-tab writes | ✅ |
| Dark mode reaches native chrome | `color-scheme: light` / `dark` on `:root` / `.dark` | ✅ |
| **The rule is enforced by a lint rule** | — | ❌ By convention only (`obsidian-vault/06 Agent/Rules.md` R3). A component could branch on `.dark` and nothing would stop it → `INT-023` |

**The `.male` axis is unusual and worth recording.** It is not a theme; it is a
**brand palette** — the academy's original green accent, restored. `.male` overrides 8
accent tokens plus the gradient stops and the RGB triplets; `.male.dark` adds one
further flip (`--color-green-leaf: #7fd968`) so the green stays legible on dark.
The implementation is token-level, exactly like the theme axis, which is why it works.

**One defect in this layer:** `useTheme` (`src/features/theme/useTheme.ts`) is a **second
store over the same `gheras_theme` key**. It does not subscribe to `onStorageWrite`, so
a same-tab write through it does not notify a `useThemeMode` subscriber → `INT-025`.

---

## 4. Design tokens

> *Single source of truth for colour, typography scale, spacing, radii, elevation,
> iconography and motion. No hardcoded style values in components. The type scale is
> generated and diff-checked in CI.*

| Domain | Single source | Coverage | Verdict |
|---|---|---|---|
| Colour | `src/app/globals.css` | 81 tokens, 3 layers, 2 flip axes | ✅ |
| Typography scale | `src/app/typescale.css` (generated) | 65 tokens, 15 utilities | ✅ — **except** the generator is broken (`INT-015`) |
| Spacing | — | 1 token (`--spacing-nav`) | ❌ `INT-012` |
| Radii | — | 0 tokens | ❌ `INT-012` |
| Elevation | `src/app/globals.css` | 4 levels + 1 alias | ✅ |
| Iconography | — | 0 tokens | ❌ `INT-012` |
| Motion | — | 0 tokens | ❌ `INT-012` |

### 4.1 "No hardcoded style values in components" — how far it actually goes

| Rule | Enforced by | Status |
|---|---|---|
| No `className` containing `text-[Npx]` | ESLint `no-restricted-syntax` | ✅ Enforced |
| No inline `style={{ fontSize }}` | ESLint `no-restricted-syntax` | ✅ Enforced |
| No hardcoded colour hex in a component | — | ❌ **Not enforced.** The rule is in the agent ruleset only |
| No hardcoded radius in a component | — | ❌ Not enforced; `rounded-[20em]` appears literally in ~10 files |
| No `font-size` outside the type roles | the two ESLint bans | ✅ Enforced |

### 4.2 The type scale is generated — but the backbone is broken

```
scripts/generate-typescale.mjs   →   src/app/typescale.css   →   npm run verify:typescale
```

The generator emits plain class selectors (`.md-typescale-display-large { … }`); the
committed file uses Tailwind v4's `@utility md-typescale-display-large { … }`. The two
are not the same, so:

- `npm run verify:typescale` **fails** today.
- `npm run gen:typescale` would **overwrite** the committed file and strip the
  `@utility` layer, breaking every type-role class in the app.

The script is therefore **not** a safe backbone in its current state → `INT-015`.

---

## 5. Component mapping

### 5.1 The shared component layer — `src/components/`

| Template's list | Built? | Where |
|---|---|---|
| Buttons | ✅ | `Button/Button.tsx` — `variant: text \| elevated`, `tone: primary \| neutral \| inverse`, `size: sm \| md \| lg`, `icon`, `iconPosition`, `iconSize`, `textSize`, `textColor`, `bgColor`, `fullWidth`; emits `data-variant/data-tone/data-size`; warns in the console when an icon-only button has no `aria-label` |
| Button links | ✅ | `Button/ButtonLink.tsx` — `next/link`; `aria-disabled` + `tabIndex={-1}` + `preventDefault` when disabled |
| Inputs | ✅ | `Input/Input.tsx` — `variant: text \| elevated`, `size`, `iconPosition: prefix \| suffix`, `trailing`, `hasError`, string-based `onChange`, `inputRef`, `aria-label`, `aria-describedby` |
| Selects | ❌ | `CountrySelect` is **feature-local** (`features/auth/components/`) — an RTL-aware combobox with 44 countries and full keyboard support. It should be shared |
| Dialogs | ⚠️ | 3 exist, all **feature-local**: `ProgramInfoDialog`, `ProfileEditModal`, `TrackingModal`. No shared dialog primitive |
| Drawers | ⚠️ | 1 exists, **feature-local**: `CartDrawer`. No shared drawer primitive |
| Lists | ❌ | Feature-local: `FilterSidebar`, `MobileShopNav`, `ProgramCard`, `ProductCard`, `ChannelCard`, `ContactBentoGrid` |
| Cards | ⚠️ | Feature-local, ~8 variants, none shared |
| App bars | ⚠️ | The navbar is feature-local (`features/landing/components/NavBar.tsx`) but used by **every** route — functionally the app bar, structurally in the wrong layer |
| Navigation | ✅ | `NavBar` (header) + `MobileBottomNav` + `MobileShopNav` + `Dock` + `FloatingNavWheel`. **Secondary navigation** = the mobile bottom nav and the floating wheel, both landing-scoped |
| Tabs | ⚠️ | `TabNavigation` is **feature-local** (`features/profile/components/`) |
| Toasts / banners | ❌ | **None.** The contact form deliberately uses an inline summary instead of a toast |
| Skeletons | ⚠️ | 5, all feature-local: `ProfileSkeleton`, `AllProgramsLoadingSkeleton`, `WatchPageSkeleton`, `CourseCardSkeleton`, `ProgramCardSkeleton` — plus one shared `SkeletonGrid` |
| Media | ⚠️ | Feature-local: `VideoPlayer` (vidstack), `Thumbnail` |
| Playback component | ✅ | `VideoPlayer` — MP4 / HLS / YouTube |

### 5.2 Components needing a custom solution

| Component | Why | Where |
|---|---|---|
| `CountrySelect` | An RTL-aware combobox over 44 countries with Arrow / Enter / Space / Escape / Tab support and a flag CDN | `features/auth/components/CountrySelect.tsx` |
| `VideoPlayer` | Three source types, thumbnail capture, and a progress-report contract | `features/programs/components/VideoPlayer.tsx` |
| `PlaylistPanel` | Windowed rendering and a vertical↔horizontal flip that preserves the scroll offset | `features/programs/components/PlaylistPanel.tsx` |
| `GradientWaves` | A WebGL shader background | `features/landing/components/GradientWaves/` |
| `AccordionGallery` | A gsap-driven accordion over programme content | `features/landing/components/AccordionGallery.tsx` |
| `CountdownTimer` | A component living in `hooks/` — `useCountDown.tsx` | `features/landing/hooks/useCountDown.tsx` |
| `Dock` | A macOS-style magnifier dock | `features/landing/components/Dock/Dock.tsx` |

### 5.3 Unreachable components

Nine landing components and three landing data modules exist, type-check, lint, and are
**never rendered**: `CategoriesSection`, `CategoryCard`, `OffersSection`, `OfferCard`,
`MostEnrolled`, `Testimonials`, `OptionWheel`, `glassSurface`, `BorderGlow`, and
`landing/data/{categories,offers,Testimonials}.ts`.

They are **not** part of the shared component layer and **not** part of the visual
system — they are candidates for deletion → `INT-022`.

---

## 6. Platform adaptation rules

| Rule | As built | Verdict |
|---|---|---|
| **Breakpoint behaviour** | Tailwind v4 defaults — `sm 40rem` · `md 48rem` · `lg 64rem` · `xl 80rem` · `2xl 96rem`. Below `lg` the navbar becomes a hamburger panel; the landing and shop gain fixed bottom navigations | ✅ |
| **Layout-direction mirroring** | Logical properties throughout (`ms-`/`me-`/`ps-`/`pe-`/`start`/`end`/`inset-inline`). `PlaylistPanel` explicitly handles the **negative RTL `scrollLeft`** when the list flips orientation | ✅ |
| **Safe-area handling** | **One** instance: `pb-[env(safe-area-inset-bottom)]` on the mobile shop nav. The landing bottom nav and the fixed navbar have **none** | ⚠️ `INT-012` |
| **Sticky navigation** | The navbar is `position: fixed` with `--nav-h: 4rem`; pages offset with `pt-nav` / `pt-[var(--nav-h)]`. The hero blend fades the navbar out over 800 px of scroll | ✅ |
| **Keyboard handling and focus order** | `focus-visible:ring-2 focus-visible:ring-[var(--ring-brand)]` on the navbar links and the buttons. `CountrySelect` implements the full combobox pattern. The OTP input auto-advances and accepts paste. `Button` is `type="button"` by default (not `submit`) | ✅ |
| **File-picker flows** | None exist | n/a |
| **Share flows** | None exist — no Web Share API usage | n/a |
| **Redirect-and-return flows for external providers** | None — there is no external auth provider | n/a → `INT-005` |
| **Scroll and anchor behaviour** | `scroll-behavior: smooth`; `scroll-margin-top: 5rem` on `section[id]` so the fixed navbar does not cover an anchored heading; the privacy page's TOC tracks the active section with `useActiveSection` | ✅ |
| **Minimum viewport** | Undefined — the layouts degrade to one column from 0 px | ⚠️ `INT-018` |
| **Non-WebGL fallback** | **Undefined.** The hero's WebGL background has no documented fallback | ⚠️ `INT-018` |

---

## 7. Assets and fonts

| Item | As built | Verdict |
|---|---|---|
| **Typefaces** | Tajawal 400/500/700/800 (used) · IBM Plex Sans Arabic 400/500/600/700 (**loaded, never applied**) | ⚠️ `INT-027` |
| Font loading | `next/font/google`, `display: swap`, `subsets: arabic, latin` | ✅ |
| **Imagery** | 11 programme images in `src/public/programs/` (PNG + SVG, mixed formats) · 3 supervisor portraits · 5 landing images, several with **Arabic filenames** · `gheras-logo.png` · `favicon.ico` | ✅ assets exist; ⚠️ **mixed formats and no size policy** → `INT-012` |
| **Image delivery** | `next/image` everywhere, with `flagcdn.com` and `i.ytimg.com` allowlisted in `images.remotePatterns` | ✅ |
| **Licence check** | No record — the academy's own imagery has no stated licence, and the PDF's images were transcribed into the site | ⚠️ `INT-019` |
| **Format / size parity** | No policy. The programme artwork mixes PNG and SVG for equivalent roles | ⚠️ `INT-012` |
| **Asset budget** | No budget | ❌ `INT-012` |
| **PDF** | `public/profile/sample-certificate.pdf` | ✅ |

---

## 8. Accessibility and localisation

### 8.1 Accessibility

| Rule | As built |
|---|---|
| **Contrast** | Token pairs are annotated WCAG-AA in the `globals.css` comments; `--color-brand-text #176E96` on white is documented at **5.5:1**; `--color-accent-teal #E11D48` on white at **5.5:1** |
| **Target sizes** | `min-h-10` / `min-h-11` / `min-h-12` on the buttons (40 / 44 / 48 px) |
| **Screen-reader labels** | The icon-only `Button` requires `aria-label` and **warns in the console** without it; the OTP boxes are labelled "الرقم N"; the password toggle is labelled; the panels use `role="tabpanel"` + `aria-labelledby`; the contact error banner is `role="alert"`; the contact success panel is `role="status"` with `aria-live="polite"` |
| **Layout-direction correctness** | Logical properties; the mirrored playlist scroll is handled explicitly; the `dir="rtl"` is on the root element only |
| **Typography for the script** | Letter-spacing nullified for `:lang(ar)`; `font-synthesis: none`; `text-wrap: balance` on headings; `max-inline-size: 65ch` on reading copy; `display: swap` |
| **Reduced motion** | Honoured in CSS and in `usePrefersReducedMotion`; the test suite runs with `reducedMotion: 'reduce'` |
| **Keyboard** | The country combobox, the OTP input, the tabs and the focus-visible rings are all implemented |
| **The declared standard** | ❌ **None.** WCAG 2.1 AA is this plan's proposal → `INT-018` |
| **Automated coverage** | ⚠️ One axe-core pass, on the `Button` component matrix, with the `region` rule disabled. `@axe-core/playwright` is installed and **never imported** — **no page is scanned** → `INT-009` |

### 8.2 Localisation

| Rule | As built |
|---|---|
| **String externalisation** | ⚠️ **Partial.** `profile/labels.ts` and `programs/labels.ts` centralise their copy. Landing, contact, auth and eshop keep theirs inline — including the auth and contact validation messages, which live in the zod schema files → `INT-025` |
| **Terminology consistency** | Maintained by convention in the vault's rules, not by a tool |
| **Mixed-direction artefacts** | The Arabic strings contain Latin numerals and Latin technical tokens; `toWesternDigits` / `stripToNational` / `onlyDigits` (`src/utils/digits.ts`) normalise them at the boundary, and the profile formats with `ar-EG-u-nu-latn` |
| **Second language** | ❌ Not supported, and the data model carries unused `*En` fields → `INT-013` |

---

## 9. Surface states and error placement

> *For every entry point: what triggers the state → which UI shows. Record the four
> error places per entry point. Record the loading look per type. Decide the network
> check once. Decide the empty case. Decide the gated case for every authenticated-only
> surface.*

### 9.1 The four error places, as built

| Place | Pattern | Where it is used |
|---|---|---|
| **1 — Field** | A message directly under the field, driven by the schema | The auth forms, the checkout delivery form, the contact form |
| **2 — Form** | A summary above the fields, `role="alert"` | The contact form's blocked submit; the login form's `authError.server` |
| **3 — Section** | The section replaces its content with an error panel and a retry action | The profile's five tabs (`ProfileError`) |
| **4 — Page** | The branded not-found screen | `ProgramNotFoundScreen` (the `/programs` segment), the product 404 |
| **— Route boundary** | — | ❌ **No `error.tsx` anywhere.** An uncaught render error falls through to Next's default error screen → `INT-009` |

### 9.2 The state matrix, as built

| Entry point | Loading | Empty | Error | Offline | Gated |
|---|---|---|---|---|---|
| `/` | — (static) | — | — | ❌ | ❌ |
| `/about-us` | — | — | — | ❌ | ❌ |
| `/all-programs` | `AllProgramsLoadingSkeleton` | `EmptyState` | ❌ | ❌ | ❌ |
| `/programs/[slug]` | — | — | `notFound()` | ❌ | ❌ |
| `/programs/[p]/[c]` | `WatchPageSkeleton` | — | ❌ | ❌ | ❌ **no gated surface — `DEC-008`** |
| `/auth/*` | button spinner ("جارٍ المصادقة…") | — | field + form | ❌ | ❌ |
| `/shop` | — | `EmptyState` | ❌ | ❌ | ❌ |
| `/shop/product/[id]` | — | — | `notFound()` | ❌ | ❌ |
| `/shop/checkout` | — | the empty-cart screen | field only | ❌ | ❌ |
| `/profile` | `ProfileSkeleton` | `EmptyState` per section | `ProfileError` + retry | ❌ | ❌ |
| `/contact-us` | button spinner | — | field + form | ❌ | ❌ |
| `/privacy-policy` | — | — | — | ❌ | ❌ |
| `/supervisor` | — | — | — | ❌ | ❌ |

### 9.3 The decisions the template requires, and their state

| Decision | State |
|---|---|
| The **network check** — one mechanism for "are we online?" | ❌ **Not implemented.** No connectivity service, no offline message → `INT-023` |
| The **empty case** per entry point | ⚠️ One shared `EmptyState` component, used by the catalogue, the wishlist, the enrolled/completed lists and the offers/categories sections. Not applied to the shop's search results, the product reviews or the certificate list → `INT-023` |
| The **gated case** for every authenticated-only surface | ✅ **Settled by `DEC-008`** — there is **no gated surface**. The lock treatment, the lock icon, the `مقفلة` label and the `aria-disabled` state are removed from the playlist. The only authentication-dependent surfaces are the sign-in screens and the operator's order list |
| The **loading look per type** | ⚠️ Six different skeletons, no shared skeleton grammar → `INT-023` |

---

## 10. Design proof

> *3–4 representative surfaces built with the theme, plus one error/empty state and one> loading/error/empty variant. Reviewed in every theme and every layout direction.
> Extended: automated accessibility checks plus visual snapshots with pinned fonts.*

| Proof surface | Built? | Theme coverage | Snapshot coverage | A11y scan |
|---|---|---|---|---|
| A **listing** surface — `/all-programs` | ✅ | All 4 combinations | ❌ none | ❌ none |
| A **detail** surface — `/programs/[slug]` | ✅ | All 4 combinations | ❌ none | ❌ none |
| The **sign-in form** — `/auth/login` | ✅ | All 4 combinations | ❌ none | ❌ none |
| A **personal-account** surface — `/profile` | ✅ | All 4 combinations | ❌ none | ❌ none |
| A **gated** state | ✅ **None — `DEC-008`** | — | ❌ none | ❌ none |
| A **loading / error / empty** variant | ✅ (`ProfileSkeleton`, `ProfileError`, `EmptyState`) | — | ❌ none | ❌ none |
| **Every layout direction** | ❌ RTL only — there is no LTR to review | — | — | — |

**The only visual snapshot in the repository covers `/dev/buttons`** — a component
matrix, not a product surface. 12 assertions across 2 themes at 1280 × 720 with
`reducedMotion: 'reduce'` and `document.fonts.ready` awaited. **The baselines are not
committed**, so `npm run test:visual` fails today → `INT-014`.

---

## Exit criteria

| Criterion | State |
|---|---|
| Every entry point in the inventory has a complete state × error-place × persona row | ⚠️ **13 of 21** have a row; the 8 static routes have none because they have no states. The vocabulary is not shared → `INT-023` |
| The theme set is fixed and enforced by a token-level switch | ✅ **2 axes, 4 combinations, token-level only** |
| The type scale is generated and diff-checked | ⚠️ Generated ✅; the check **fails** → `INT-015` |
| The token layer covers colour, type, spacing, radii, elevation, iconography and motion | ⚠️ Colour ✅ · type ✅ · elevation ✅ · **spacing, radii, iconography, motion ❌** → `INT-012` |
| Every shared component is in the shared layer | ⚠️ 2 of 17 in the shared layer (`Button`, `Input`); the navbar, the select, the dialog, the drawer, the tabs and the skeletons are feature-local |
| The proof surfaces are reviewed in every theme and direction | ⚠️ The surfaces exist and render in all 4 themes; **no snapshot and no scan** exists for any of them, and LTR does not exist to review |
| A visual identity document exists | ❌ **Does not exist**; `README.md` describes a different palette → `INT-012` |

**Phase 4 is complete as a record of the system that is built.** The system itself is
**strong** — a real token layer, two working theme axes, a generated type scale, a
consistent RTL discipline, and good component-level accessibility. The gaps are the
missing token families (radius, spacing, motion, iconography), the missing identity
document, the broken generator, and the absence of any visual or accessibility
evidence for the product surfaces.
