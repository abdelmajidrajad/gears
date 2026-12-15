# DESIGN — FEAT-01 Landing & marketing surfaces

**Unit:** `FEAT-01` · **Directory:** `plans/requirements/FEAT-01-landing-marketing/`
**Requirements:** `REQ-001`…`008` · **Stories:** `US-P1-001`…`005`, `US-P2-005`, `US-X-001`…`003`
**Design system:** `src/app/globals.css` · `src/app/typescale.css` · `src/components/{Button,Input,PageHero}`
**Rules applied:** Web Interface Guidelines — accessibility, focus states, forms, animation, typography, content handling, navigation & state, touch & interaction, safe areas, theming, locale & i18n, hydration safety, hover states, copy.

> **How to read this.** Section 3 is the **required logic** turned into interaction: every
> story gets a trigger, a state, a UI and a copy. Section 6 marks each rule ✓ (already in
> the code) or ➕ (must be added). Nothing here invents a component that does not exist.

---

## 1. Screens & layout

### 1.1 `/` — the landing page

```
┌──────────────────────────────────────────────────────────────┐
│ [logo + academy name]   [nav: المتجر · جميع البرامج]  ☾ ♀ (◉) │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│                      HERO  (WebGL gradient)                  │
│              headline · sub-copy · [تسجيل الدخول]            │
│                    ◂  slide 1 of 3  ▸                       │
├──────────────────────────────────────────────────────────────┤
│  COMMENDATION PAGER     │      METRICS (5 figures)           │
├─────────────────────────┴────────────────────────────────────┤
│                     VISION (the seven goals)                 │
├──────────────────────────────────────────────────────────────┤
│              RECENTLY ADDED (horizontal rail)                │
│              CONTINUE LEARNING (horizontal rail)             │
├──────────────────────────────────────────────────────────────┤
│                    FOOTER CTA + FOOTER                       │
└──────────────────────────────────────────────────────────────┘
```

| Region | Content | Type role | Tokens |
|---|---|---|---|
| Header | logo, nav links, theme + gender toggles, auth CTAs | `md-typescale-body-medium` | `bg-surface-card/95`, `border-divider`, `shadow-elevation-2` |
| Hero | rotating slides + WebGL background | `md-typescale-display-large` (headline) | transparent → `navbar-hero-blend` |
| Commendation pager | the academy's commendations | `md-typescale-title-medium` | `bg-surface-card` |
| Metrics | 5 figures with animated counters | `md-typescale-headline-medium` | `text-ink`, `text-secondary` |
| Vision | the 7 official goals | `md-typescale-title-large` | `bg-surface-card-alt` |
| Recently added | programme cards | `md-typescale-body-medium` | `border-divider` |
| Continue learning | course cards | `md-typescale-body-medium` | `border-divider` |
| Footer CTA | the closing call to action | `md-typescale-headline-medium` | `bg-accent-green` |
| Footer | 3 page links + 5 social channels | `md-typescale-body-medium` | `bg-surface-elevated` |

**Responsive.** Above `lg` the header is a single row with centred links. Below `lg` the
links collapse into a hamburger panel, the two rails become horizontally scrollable, and
a fixed bottom navigation appears (`MobileBottomNav`). `FloatingNavWheel` is a secondary
jump control that stays out of the way on small screens.

**RTL.** The document is `dir="rtl"`, so the header reads logo-right → links → toggles-left.
Every layout uses logical properties (`ms-`/`me-`, `ps-`/`pe-`, `inset-inline`). Do not
use `left`/`right` in any new rule. The hero blend and the rails scroll horizontally;
in RTL the initial scroll offset is the **negative** end of the axis — the playlist in
FEAT-03 already handles this, and the same rule applies to any new horizontal rail.

---

## 2. Component map

| Need | Use | Action |
|---|---|---|
| Primary / secondary action | `Button` (`elevated`/`text` × `primary`/`neutral`/`inverse`) | ✓ exists |
| Pill-shaped nav CTA | `Button` with `rounded-[20em]` (the class is applied by the call site) | ✓ exists — ➕ promote to a `shape="pill"` option so the 10 literal occurrences become one token (`INT-012`) |
| Icon-only toggle (theme, gender, profile) | `Button` icon-only + `aria-label` | ✓ exists |
| Programme card | `landing/components/…` (feature-local) | ✓ exists |
| Course card | `landing/components/CourseCard` | ✓ exists |
| Figures / metrics | `CountUp` + `MetricsSection` | ✓ exists |
| Carousel / pager | `CommendationPager`, `RecentlyAdded`, `ContinueLearning` | ✓ exists |
| Loading state | — | ➕ **no skeleton exists for the landing page** — the landing is static, but the rails fetch nothing today, so none is needed; add one only if a rail becomes data-driven |
| Empty state | `landing/components/EmptyState` | ✓ exists (shared with programs + profile) |
| Toast / banner | — | ❌ **no toast kit exists.** The landing must not introduce one; use the inline surface pattern (Phase 4 §9) |
| Skip link to main content | — | ➕ **missing across the app.** The landing is the page where it matters most |

---

## 3. Interaction & state design — the required logic

| Story | Trigger | State | UI | Copy (Arabic) |
|---|---|---|---|---|
| `US-P1-001` | page render | content | hero headline + vision section | `أكاديميَّة غراس العلم لدراسة العلوم الشَّرعيَّة` |
| `US-P1-002` | metrics in view | count-up | 5 figures | `٢٨٬٠٠٠ طالب` · `٨٠ مصنّف` · `١٨٠٠ محاضرة` · `١٥٠ دولة` · `١٢٨ ألف متابع` |
| `US-P1-003` | page render | content | 7 numbered goals | from the PDF, verbatim |
| `US-P1-004` | session = `guest` | auth CTA | two buttons | `تسجيل الدخول` · `أنشئ حسابًا` |
| `US-P2-005` | session = `authenticated` | auth CTA | one button | `لوحتي` — the registration action is **absent** |
| `US-P1-005` | timer tick | slide index | active slide + indicator | — |
| `US-X-001` | hover / focus / activate | active link | `aria-current="page"` + accent pill | `المتجر` · `جميع البرامج` |
| `US-X-002` | narrow viewport | bottom nav visible | fixed bar, section jumps | — |
| `US-X-003` | page render | decoration | WebGL canvas | — |

**The session delta is the only persona difference in this unit.** It is a two-state
switch in the header — do not add a second layout.

---

## 4. The four error places

| Place | When | What shows | Rule |
|---|---|---|---|
| Field | — | — | **Not used on this page.** The landing has no input. |
| Form | — | — | Not used. |
| Section | a rail fails to load | the rail's own empty/error state | ➕ no section-level error component exists for the landing — reuse `EmptyState` or add a section error variant |
| Page | — | — | The landing cannot 404. |

**Nothing on this page may show a toast** — there is no toast kit, and a toast would be
unreachable for a screen-reader user unless `aria-live` were added.

---

## 5. Persona behaviour

| Story | Guest | Signed-in student | Operator |
|---|---|---|---|
| `US-P1-004` / `US-P2-005` | `تسجيل الدخول` + `أنشئ حسابًا` | `لوحتي` only | n/a — the operator surface is a separate route |
| All other stories | identical | identical | n/a |

**Do not** hide sections per persona. The only difference is the header CTA.

---

## 6. Accessibility checklist

| Rule | Status | Note |
|---|---|---|
| Icon-only buttons need `aria-label` | ✓ | `Button` **warns in the console** without one; `ThemeToggle` and `GenderModeToggle` are labelled |
| Decorative icons need `aria-hidden="true"` | ✓ | `Button` sets it on the icon element |
| Visible focus: `:focus-visible` | ✓ | `focus-visible:ring-2 focus-visible:ring-[var(--ring-brand)]` on the nav links and buttons |
| Never `outline-none` without a replacement | ✓ | the focus ring *is* the replacement |
| Sticky header must not cover the focused element | ✓ | `--nav-h: 4rem` + `pt-nav`; ➕ **add `scroll-margin-top` to any new anchor target** (5rem is the existing convention) |
| Headings hierarchical `<h1>`–`<h6>` | ➕ | **add a skip link** and verify the landing's heading order — the hero headline is the only `<h1>` |
| `text-wrap: balance` on headings | ✓ | `h1`–`h6 { text-wrap: balance }` in `globals.css` |
| Reading copy measure | ✓ | `.md-reading { max-inline-size: 65ch }` |
| Long text handling | ➕ | **any new card must `truncate` or `line-clamp`** and its flex child needs `min-w-0` — the programme titles are long |
| `alt` on images | ✓ | the logo uses `alt=""` (decorative — the academy name is adjacent text) |
| Reduced motion | ✓ | `prefers-reduced-motion: reduce` honoured; the WebGL hero **must stop** under it — ➕ verify the `ogl` loop actually halts |
| Animate `transform`/`opacity` only | ✓ | the hero blend writes `--hero-blend-opacity` |
| No `transition: all` | ✓ | explicit `transition-colors duration-300` |
| Autoplay motion > 5 s needs a control | ➕ | **the hero rotates on a timer with no pause control** — add one, or stop it under reduced motion |
| URL reflects state | ✓ | the section state is in `LANDING_SECTIONS` and the bottom nav scrolls |
| `<a>`/`<Link>` for navigation | ✓ | `NavTab` uses `next/link` |
| Hover state on interactive elements | ✓ | `hover:text-white` / `hover:bg-accent-green-hover` |
| Touch targets | ➕ | the icon toggles are `h-9 w-9` (36 px) — **below the 44 px guideline**; raise to 44 px |
| `touch-action: manipulation` | ➕ | not set anywhere in the app |
| Safe areas | ⚠️ | only the shop nav has a bottom inset — the landing's fixed bottom nav has **none** |
| `color-scheme` follows the theme | ✓ | `:root { color-scheme: light }`, `.dark { color-scheme: dark }` |
| `<meta name="theme-color">` | ➕ | **missing** — should follow the surface token |
| Numbers use `Intl.NumberFormat` | ✓ | the metrics use the counters; ➕ confirm `toWesternDigits` is applied where the PDF prints Arabic-Indic numerals |
| Brand names not auto-translated | ➕ | add `translate="no"` to the academy name and the programme titles |
| Hydration safety | ✓ | `suppressHydrationWarning` only on `<html>`, where the theme script writes the class |

---

## 7. Motion & theming

| Element | Motion | Reduced-motion behaviour |
|---|---|---|
| Hero blend | opacity via a CSS variable, written by a passive scroll listener | stops (CSS) |
| Hero slides | interval | ➕ must stop and expose a pause control |
| WebGL gradient | `ogl` shader | ➕ must stop the render loop |
| Commendation pager / rails | transform | stops (CSS) |
| Counters | count-up | ➕ must land on the final value immediately |

**Theming.** Every colour comes from a token. The hero is the one surface with a fixed
background, so its foreground must use the fixed-contrast tokens
(`--color-accent-teal` on white, 5.5:1) rather than `text-ink`, which flips.

---

## 8. Copy & content

- The academy's name, identity, tagline, mission and vision come **only** from
  `src/lib/academy.ts`.
- The 5 statistics and the 7 goals are PDF-traced; the goals must be **identical** to
  `/about-us` (`US-P1-028`).
- Loadings use `…` not `...`; the auth button's spinner reads `جارٍ المصادقة…`.
- Headings are Title Case in English, but the site is Arabic — keep the approved Arabic
  strings verbatim and do not "improve" the wording.

---

## 9. Edge cases & failure modes

| Case | Design |
|---|---|
| No session / storage disabled | The page renders fully; the header shows the guest state (`useAuthState` returns `guest`) |
| A rail has no records | `EmptyState` — never a blank area |
| A very long programme title | `line-clamp-2` + `min-w-0` on the flex child |
| A very long academy mission | `.md-reading` measure + `break-words` |
| WebGL unavailable | ➕ **no fallback is defined** — the hero must degrade to the static gradient (`INT-018`) |
| Narrow viewport + bottom nav overlaps content | the page needs bottom padding equal to the nav height |

---

## 10. Open design questions

| # | Question | Blocked by |
|---|---|---|
| 1 | Should the hero slides have a pause control, or stop entirely under reduced motion? | `INT-012`, `INT-018` |
| 2 | Should the icon toggles grow from 36 px to 44 px? | `INT-012` |
| 3 | Where does the skip link live — a shared component, or per page? | `INT-023` |
| 4 | Should the unreachable landing sections (`CategoriesSection`, `OffersSection`, `MostEnrolled`, `Testimonials`) be mounted, or deleted? The design for three of them already exists in the codebase | `INT-022` |
| 5 | What is the `<meta name="theme-color">` value per theme? | `INT-012` |
