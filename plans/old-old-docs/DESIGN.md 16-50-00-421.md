# DESIGN — FEAT-09 Theming & design system

**Unit:** `FEAT-09` · **Directory:** `plans/requirements/FEAT-09-theming/`
**Requirements:** `REQ-062`…`066` · **Stories:** `US-X-013`
**Design system:** `src/app/globals.css` · `src/app/typescale.css` · `src/app/fonts.ts` · `src/components/`
**Contract:** `plans/phase-3/TECHNICAL-SPEC.md` §3.4 · **Rules applied:** the Web Interface Guidelines — each rule marked ✓ (already in the code) or ➕ (must be added).
**No implemented code changes.**

> This unit **is** the design system. Its design file is the rulebook the other ten
> units implement against.

---

## 1. Surfaces

### 1.1 The theme matrix — four combinations, one token layer

| | **female** (default) | **male** |
|---|---|---|
| **light** | the academy's pink accent on a light surface | the academy's original green accent on a light surface |
| **dark** | the same pink on the dark surface | the same green on the dark surface |

```
        light                          dark
female ┌──────────────┐        female ┌──────────────┐
       │ accent #EC4899│              │ accent #EC4899│
       │ surface #f7f8f4│              │ surface #09111e│
male   └──────────────┘        male   └──────────────┘
         accent #61CE70              accent #61CE70
```

**The switch is at the token level only.** `.dark` and `.male` re-declare custom property
values; no component branches on the theme. That is the rule to preserve.

### 1.2 The showcase pages — `/dev/buttons` and `/dev/inputs`

```
┌──────────────────────────────────────────────────────────────┐
│  [data-visual="matrix-all"]                                  │
│  ┌────────┬────────┬────────┬────────┬────────┐               │
│  │text/pri│text/neu│text/inv│elev/pri│elev/neu│  ← the matrix│
│  ├────────┼────────┼────────┼────────┼────────┤               │
│  │  sm    │  md    │  lg    │  sm    │  md    │  ← sizes     │
│  ├────────┼────────┼────────┼────────┼────────┤               │
│  │ icon start │ icon end │ icon only │ disabled │  ← states  │
│  ├────────┼────────┼────────┼────────┼────────┤               │
│  │ overrides: textSize · textColor · bgColor · iconSize       │
│  └────────┴────────┴────────┴────────┴────────┘               │
└──────────────────────────────────────────────────────────────┘
```

Each cell carries `data-visual="<matrix-id>"` so the Playwright snapshot can target it
individually. The showcase is a **design artifact**, not a product page.

---

## 2. Component map

| Need | Use | Action |
|---|---|---|
| Theme + gender toggle | `features/theme/{ThemeToggle,GenderModeToggle}.tsx` | ✓ exists — ➕ promote to the shared layer; both are used on every route |
| Pre-paint theme script | `features/theme/ThemeScript.tsx` | ✓ exists — ➕ it must be whitelisted by the CSP (`REQ-079`) |
| The shared kit | `src/components/{Button,Input,PageHero}` | ✓ exists |
| A toast / banner | — | ❌ **no toast kit** — the system has no notification component at all (`INT-023`) |
| A skeleton set | 6, all feature-local | ✓ exists — ➕ no shared skeleton grammar |
| A dialog primitive | 3, all feature-local | ✓ exists — ➕ no shared primitive |
| A select primitive | 1, feature-local (`CountrySelect`) | ✓ exists — ➕ promote it |
| Radius tokens | — | ➕ **none exist** — `rounded-[20em]` is a literal in ~10 files |
| Spacing tokens | — | ➕ only `--spacing-nav` |
| Motion tokens | — | ➕ none — durations are literals |

---

## 3. The rules — what every surface may and may not do

### 3.1 Colour

| Rule | Token | Never |
|---|---|---|
| Page background | `bg-surface-page` | a hex |
| Card / panel | `bg-surface-card` | `bg-white` |
| Primary text | `text-ink` | `text-black` |
| Secondary text | `text-secondary` | `text-gray-500` |
| Muted text | `text-muted` | `text-gray-400` |
| Borders | `border-divider` | `border-gray-200` |
| Accent (the CTA) | `bg-accent-green` + `text-brand-indigo` | a pink literal |
| Accent text on a light surface | `text-accent-green` + `dark:text-green-leaf` | one of the pair alone |
| Focus ring | `focus-visible:ring-[var(--ring-brand)]` | `outline: none` without it |

**Fixed-contrast exceptions.** The hero and the player sit on fixed dark surfaces. Their
foregrounds use the **fixed** tokens (`--color-accent-teal` on white, 5.5:1), never
`text-ink`, which flips.

### 3.2 Type

| Role | Utility | Used for |
|---|---|---|
| Display | `md-typescale-display-large` | the hero headline only |
| Headline | `md-typescale-headline-{large,medium,small}` | page and section titles |
| Title | `md-typescale-title-{large,medium,small}` | card titles |
| Body | `md-typescale-body-{large,medium,small}` | paragraphs and UI text |
| Label | `md-typescale-label-{large,medium,small}` | buttons, chips, metadata |

**Never** `text-[Npx]`, never inline `fontSize`, never a raw `text-sm`. The ESLint bans
enforce the first two; ➕ the third is **not** banned and is the most likely way the rule
erodes.

### 3.3 Shape

| Radius | Where | Status |
|---|---|---|
| `rounded-[20em]` | pills — nav CTAs, the profile button | the academy's signature shape; ➕ make it a token |
| `rounded-2xl` | cards, panels | Tailwind default |
| `rounded-xl` | inputs | Tailwind default |
| `rounded-full` | avatars, the logo, the icon toggles | Tailwind default |
| `rounded-md` | list items, the mobile menu | Tailwind default |

### 3.4 Elevation

`shadow-elevation-1` (a card at rest) → `-2` (the navbar, a raised panel) → `-3` (the
drawer) → `-4` (a modal). `shadow-card` is the legacy alias for `-2` — ➕ do not use it in
new code.

### 3.5 Motion

| Property | Rule |
|---|---|
| Duration | `duration-300` for colour/opacity, `duration-500` for transforms |
| Easing | Tailwind's default; ➕ no custom easing token exists |
| Properties | `transform` and `opacity` only — never `transition: all` |
| Reduced motion | every animation has a `prefers-reduced-motion: reduce` block; ➕ the WebGL hero and the hero timer must stop too |
| Autoplay | any loop over 5 s needs a pause control — ➕ the hero slides and the `ogl` loop have none |

---

## 4. The four error places — the system-level grammar

The system defines **one** error placement grammar, which every unit implements:

| Place | Pattern | Rules |
|---|---|---|
| **Field** | message under the field; `aria-invalid` + `aria-describedby` | appears only after the field is touched; **never** replaces a form error |
| **Form** | summary above the fields; `role="alert"` | **focus moves to the first error** (➕ missing app-wide) |
| **Section** | the section's content is replaced by an error panel with a retry | a failure in one section must not blank the others |
| **Page** | the branded not-found screen | two exist — the programme and product 404s |
| **Route boundary** | `error.tsx` / `global-error.tsx` | ❌ **neither exists** → `REQ-086` |

**The shared status vocabulary.** Today the app has **eight** unrelated ones
(`AuthState`, `FetchStatus`, `LoadStatus`, `SubmitState`, `RegisterResult`,
`LessonStatus`, `CourseStatus`, `OrderStatus`). The target is one model —
`idle → loading → success → empty → error → offline` for content, `idle → busy → failed`
for actions — with a **typed server error** that maps one-to-one onto the four places
(`validation` · `authorisation` · `notFound` · `rateLimited` · `provider` · `unknown`) →
`INT-023`.

**Empty is not an error.** "No programme matches" and "the catalogue could not load" must
not look the same — and neither is the same as a network failure, which needs its own
message.

---

## 5. Persona behaviour

**None.** The design system is persona-blind by construction — the same tokens, the same
roles, the same states for a guest and a signed-in student. The only per-persona
difference in the whole product is the header CTA (`FEAT-01`).

---

## 6. Accessibility checklist — the system-level rules

| Group | Rules |
|---|---|
| Accessibility | Icon-only buttons need `aria-label` · form controls need a label · decorative icons `aria-hidden="true"` · async updates need `aria-live="polite"` · semantic HTML before ARIA · one `<h1>` per page · a skip link · `scroll-margin-top` on anchors |
| Focus | Visible focus everywhere · `:focus-visible` over `:focus` · never `outline-none` without a replacement · a sticky header must not cover the focused element |
| Forms | `autocomplete` + a meaningful `name` · the correct `type`/`inputMode` · never block paste · clickable labels · focus the first error on submit · the submit stays enabled until the request starts · placeholders end with `…` and show the pattern |
| Animation | Honour `prefers-reduced-motion` · animate `transform`/`opacity` only · never `transition: all` · interruptible |
| Typography | `…` not `...` · `text-wrap: balance` on headings · `tabular-nums` for number columns · a reading measure |
| Content | Long text must truncate or clamp · flex children need `min-w-0` · empty states must be handled · user content is short, average **and** very long |
| Images | `alt` (or `alt=""` when decorative) · explicit dimensions · `loading="lazy"` below the fold · `priority` above it |
| Performance | Virtualise lists over 50 items · no layout reads during render · lazy-load below-the-fold media |
| Navigation & state | The URL reflects state — filters, tabs, pagination · deep-link every stateful surface · destructive actions need a confirmation or an undo |
| Touch | `touch-action: manipulation` · intentional `-webkit-tap-highlight-color` · `overscroll-behavior: contain` in overlays · drag gestures need a tap/keyboard equivalent |
| Safe areas | Full-bleed layouts use `env(safe-area-inset-*)` |
| Theming | `color-scheme` follows the theme · `<meta name="theme-color">` matches the surface |
| Locale | `Intl.DateTimeFormat` / `Intl.NumberFormat` / `Intl.PluralRules`, never hardcoded formats · brand names get `translate="no"` |
| Hydration | `value` needs `onChange` · guard date rendering · `suppressHydrationWarning` only where truly needed |
| Hover | Every button and link has a hover state that is more prominent than its rest state |

**The app's current conformance:** the rules already met are marked ✓ in each unit's §6;
the ones that are not are the **additive design work** this phase has produced. The
largest gaps are shared and belong to this unit: a skip link, a toast/banner kit (or a
rule that there is none), one skeleton grammar, one dialog primitive, and the
radius/spacing/motion token families.

---

## 7. Motion & theming

The theme axes are the movement; see §3.5 for the motion rules. One rule is worth
repeating:

> **A theme switch must never repaint a flash of the wrong theme.** The pre-paint
> script (`ThemeScript.tsx`) exists for exactly this, and it must keep working after the
> CSP is introduced (`REQ-079`).

---

## 8. Copy & content

- The type roles are **Arabic-first**: `md-typescale-label-medium` is the button label
  size, not a Western 13 px.
- Numerals: the academy's own statistics keep the PDF's numerals; the dashboard uses
  `ar-EG-u-nu-latn` — ➕ the two must not mix inside one view.
- Loading strings end with `…`: `جارٍ المصادقة…`.
- Placeholders end with `…` and show the pattern.

---

## 9. Edge cases & failure modes

| Case | Design |
|---|---|
| `localStorage` is unavailable | the theme falls back to `prefers-color-scheme`; the toggle is inert for the session |
| The OS theme changes mid-session | `useThemeMode` follows it **only** while there is no stored override |
| A component hardcodes a colour | it breaks in one of the four combinations — the design system has no guard against this |
| The CSP is introduced | the inline `ThemeScript` breaks the no-flash behaviour unless it is whitelisted |
| The type scale is regenerated | ➕ the current generator would destroy the `@utility` layer — the whole type system would break at once (`INT-015`) |
| A radius literal is copied | ➕ the shape drifts from the signature pill |

---

## 10. Open design questions

| # | Question | Blocked by |
|---|---|---|
| 1 | Do the radius, spacing, motion and iconography token families get added? | `INT-012` |
| 2 | Is `rounded-[20em]` promoted to a named token (e.g. `--radius-pill`)? | `INT-012` |
| 3 | Should the icon toggles grow to 44 px, and should that be a token? | `INT-012` |
| 4 | Is there one skeleton grammar and one dialog primitive, or are they per feature? | `INT-023` |
| 5 | Does the design system gain a toast/banner component, or is inline-only the rule? | `INT-023` |
| 6 | What is the `<meta name="theme-color">` value per theme combination? | `INT-012` |
