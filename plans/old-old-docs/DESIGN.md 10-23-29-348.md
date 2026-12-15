# DESIGN — FEAT-08 Institutional & legal content

**Unit:** `FEAT-08` · **Directory:** `plans/requirements/FEAT-08-institutional/`
**Requirements:** `REQ-058`…`061` · **Stories:** `US-P1-028`…`030`
**Design system:** `src/app/globals.css` · `src/app/typescale.css` · `src/components/PageHero`
**Rules applied:** Web Interface Guidelines — content handling (long copy), tables of contents, scroll & anchors, typography (measure, balance), accessibility (headings, landmarks, focus), images, copy, hydration safety.

> Three static pages that publish the academy's official words. The design rule is
> singular: **one statement, one place, rendered identically everywhere** — and copy
> that is comfortable to read.

---

## 1. Screens & layout

### 1.1 `/about-us`

```
┌──────────────────────────────────────────────────────────────┐
│  [PageHero: eyebrow · title · the academy's identity]        │
├──────────────────────────────────────────────────────────────┤
│  THE STORY (the founding narrative)                          │
│  .md-reading — one measure, no more than 65ch                │
├──────────────────────────────────────────────────────────────┤
│  THE SEVEN GOALS (numbered list)                             │
├──────────────────────────────────────────────────────────────┤
│  FEATURES / VALUES (cards)                                   │
├──────────────────────────────────────────────────────────────┤
│  THE SUPERVISOR (portrait + biography)                        │
├──────────────────────────────────────────────────────────────┤
│  [Dock]  ← a landing component reused as a section navigator │
└──────────────────────────────────────────────────────────────┘
```

### 1.2 `/privacy-policy`

```
┌──────────────────────────────────────────────────────────────┐
│  [PageHero: title · the last-updated date]                   │
├────────────────┬─────────────────────────────────────────────┤
│  TABLE OF      │  1. مقدمة                                   │
│  CONTENTS      │     .md-reading — the section body           │
│                │  2. البيانات التي نجمعها                     │
│  · مقدمة       │     ...                                       │
│  · البيانات…   │  3.                                   │
│  · الاستخدام  │     ...                                       │
│  · المشاركة    │                                              │
│  · Cookies     │                                              │
│  · الحقوق      │                                              │
│  ·.contact us  │                                              │
└────────────────┴─────────────────────────────────────────────┘
```

The TOC is a sticky rail above `lg`; below `lg` it collapses to a details/summary
disclosure above the body.

### 1.3 `/supervisor`

```
┌──────────────────────────────────────────────────────────────┐
│  [portrait]   SUPERVISOR NAME                                │
│              General Supervisor — Arabic Academy of…         │
│               ١٤١١هـ — ١٩٩١م                                 │
├──────────────────────────────────────────────────────────────┤
│  BIOGRAPHY  (.md-reading)                                    │
├──────────────────────────────────────────────────────────────┤
│  EDUCATION  |  STUDENTS  |  TEACHERS  |  WORKS               │
└──────────────────────────────────────────────────────────────┘
```

---

## 2. Component map

| Need | Use | Action |
|---|---|---|
| Page header | `components/PageHero` (`eyebrow`, `title`, `stats`, `identityChips`, `showDotGrid`) | ✓ exists — ➕ promote it to the shared layer; three pages use it and it lives in `src/components/` already |
| Section heading | `SectionHeader` (a landing component) | ✓ exists — ➕ the about page imports it across features (`INT-023`) |
| Table of contents | `privacy/components/PolicyToc` | ✓ exists |
| Active-section tracking | `privacy/hooks/useActiveSection` | ✓ exists |
| Portrait | `next/image` over `src/public/supervisor/*.png` | ✓ exists |
| Reading measure | `.md-reading` | ✓ exists |
| Dock (a section navigator) | `landing/components/Dock` | ✓ exists — ➕ a cross-feature import |
| Stat row | `PageHero`'s `stats` | ✓ exists |
| Long-copy layout | `.md-reading` + `break-words` | ✓ exists |
| Privacy page CSS | `privacy/privacy.css` | ⚠️ exists — ➕ feature-local styling outside the token layer (`INT-012`) |

---

## 3. Interaction & state design — the required logic

| Story | Trigger | State | UI | Copy (Arabic) |
|---|---|---|---|---|
| `US-P1-028` | page render | content | the story + the 7 goals + the features + the supervisor section | from the PDF, verbatim |
| `US-P1-029` | page render | `static` | the policy body + the TOC | the 9 section headings |
| `US-P1-029` | clicking a TOC entry | `active` | the page scrolls to the section and the entry is marked active | — |
| `US-P1-029` | scrolling the body | `active` | the TOC tracks the section in view | — |
| `US-P1-030` | page render | content | the portrait, the name, the dates, the biography, the teachers | `١٤١١هـ — ١٩٩١م` |

**The required logic is consistency, not interaction.** These pages have almost no
state. What they must guarantee:

1. **The seven goals are the same words as the landing page's** (`US-P1-003`) — one
   source, two renderings.
2. **The supervisor's biography is the same words** as the landing page's identity chip
   (`src/lib/academy.ts`).
3. **The TOC and the body read the same section list**, so they cannot drift.

**The TOC's active tracking is the only real interaction.** It must be accurate, and it
must not fight the user's scroll — a scroll-spy that snaps the page is worse than none.

---

## 4. The four error places

| Place | When | What shows |
|---|---|---|
| Field | — | not used — no inputs on these pages |
| Form | — | not used |
| Section | — | not used — there is nothing to fail |
| Page | an unknown address | the segment 404 |

**These three pages have no error surface at all** — which is correct, and worth
stating so nobody adds one. The one exception is the privacy policy's **contact address**
being wrong (`INT-028`), which is a content bug, not a UI state.

---

## 5. Persona behaviour

| Story | Guest | Signed-in student |
|---|---|---|
| `US-P1-028` | identical | identical |
| `US-P1-029` | identical | identical |
| `US-P1-030` | identical | identical |
| `US-X-013` (the shared statement rule) | identical | identical |

**No persona difference** — the academy's official statements are the same for everyone.

---

## 6. Accessibility checklist

| Rule | Status | Note |
|---|---|---|
| Headings hierarchical `<h1>`–`<h6>` | ➕ | **verify** — three long pages with many sections are exactly where heading order breaks |
| One `<h1>` per page | ➕ | the `PageHero` title must be the `<h1>` |
| Landmarks | ➕ | `<main>`, `<nav>` for the TOC and the dock, `<article>` for the policy |
| A skip link to the main content | ➕ | **missing across the app** — ➕ most needed on the privacy page, which is a long document |
| `scroll-margin-top` on anchors | ✓ | 5rem — the fixed navbar is 4rem, so a section heading lands correctly |
| `scroll-behavior: smooth` | ✓ | ➕ **must be disabled under `prefers-reduced-motion`** — verify |
| The TOC is a `<nav>` with a label | ➕ | `aria-label="محتويات السياسة"` |
| The active TOC entry is exposed | ➕ | `aria-current="true"` |
| The TOC is keyboard-scrollable | ➕ | a sticky rail of 9 entries — ➕ it must scroll without trapping the keyboard |
| The TOC's disclosure (mobile) is a `<button>` + `aria-expanded` | ➕ | a details/summary is acceptable, but the expanded state must be announced |
| Text measure | ✓ | `.md-reading { max-inline-size: 65ch }` |
| `text-wrap: balance` on headings | ✓ | |
| Long content handling | ✓ | ➕ the biography and the policy paragraphs need `break-words` for pasted URLs |
| Images need `alt` | ➕ | the supervisor's portrait needs a meaningful alt; the decorative images need `alt=""` |
| Images need explicit dimensions | ✓ | `next/image` |
| Below-fold images `loading="lazy"` | ✓ | |
| Decorative images | ✓ | `alt=""` on the decorative ones |
| Focus visible | ✓ | the TOC entries and the dock items |
| Skip the dock on mobile | ➕ | the dock is a landing component — ➕ it must not appear on these pages on small screens |
| Copy: consistent terminology | ✓ | ➕ the seven goals must match the landing page exactly |
| Numerals preserved from the source | ✓ | `١٤١١هـ — ١٩٩١م` — ➕ it must **not** be converted to Western digits |
| Locale: `translate="no"` | ➕ | the supervisor's name and the academy's name |
| Hydration safety | ✓ | the pages are client components; ➕ the dates must not be computed at render time |
| Reduced motion | ⚠️ | the smooth scroll must stop under the media query |
| Touch targets | ➕ | the TOC entries |
| `touch-action: manipulation` | ➕ | not set in the app |
| Safe areas | ➕ | the sticky TOC needs a top offset equal to the navbar |

---

## 7. Motion & theming

| Element | Motion | Reduced-motion |
|---|---|---|
| Page scroll to a section | `scroll-behavior: smooth` | ➕ **must stop** |
| TOC active marker | `background-color` / `border` | stops |
| Dock hover | `transform` + `scale` | stops |
| Section reveal (if any) | `opacity` + `transform` | ➕ verify it stops |

**Theming.** Body copy uses `text-ink` on `bg-surface-page`; secondary copy uses
`text-secondary`; the policy's section headings use `text-ink` with `border-divider`
rules. The privacy page's own CSS must be folded into the token layer (`INT-012`).

---

## 8. Copy & content

- The academy's name, identity, tagline, mission and vision: **`src/lib/academy.ts`** —
  the only source.
- The supervisor's name, dates and summary: **`src/lib/academy.ts`**.
- The seven goals: **one source**, rendered on `/` and `/about-us`. Today they are
  written twice (`INT-025`).
- The privacy policy: `src/features/privacy/data/privacyPolicy.ts` — 9 sections, one
  structure, one source for both the body and the TOC.
- The footer links (`/about-us`, `/contact-us`, `/privacy-policy`): `landing/data/footer.ts`.
- **Numerals follow the source**: Arabic-Indic where the PDF prints them
  (`١٤١١هـ — ١٩٩١م`), Western where it does. The dashboard's `ar-EG-u-nu-latn` choice is
  a *different* surface and does not apply here.
- ➕ The privacy policy must name **one** contact address (`INT-028`).

---

## 9. Edge cases & failure modes

| Case | Design |
|---|---|
| A very long policy paragraph | `.md-reading` measure + `break-words` |
| A pasted URL in the biography | `break-words` — no horizontal scrollbar |
| A section heading is longer than the TOC rail | `truncate` on the TOC entry + the full text as its `title` |
| The user scrolls fast past the TOC | the active marker must lag gracefully, not flicker |
| The user clicks a TOC entry for the section already in view | the scroll is a no-op, and the entry is already marked |
| The navbar is fixed and an anchor is targeted | `scroll-margin-top: 5rem` handles it |
| The viewport is short (a laptop in landscape) | the sticky TOC must not eat the whole height — ➕ cap its height and scroll it |
| The page is printed | ➕ **no print stylesheet** — the privacy policy and the certificate are exactly the pages people print |
| An image fails to load | `next/image` renders a broken placeholder — ➕ the supervisor's portrait needs a fallback |

---

## 10. Open design questions

| # | Question | Blocked by |
|---|---|---|
| 1 | Should the seven goals move into `src/lib/academy.ts` so both pages share one source? | `INT-025` |
| 2 | Should the privacy page get a print stylesheet? | `INT-012` |
| 3 | Should the dock appear on these pages at all, or only on the landing page? | `INT-023` |
| 4 | Is the TOC a rail or a disclosure on mobile? | `INT-012` |
| 5 | Which contact address does the policy publish? | `INT-028` |
| 6 | Should the policy's "last updated" date exist, and who maintains it? | `INT-012` |
