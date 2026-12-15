# DESIGN — FEAT-02 Programme catalogue & detail

**Unit:** `FEAT-02` · **Directory:** `plans/requirements/FEAT-02-programmes/`
**Requirements:** `REQ-009`…`013` · **Stories:** `US-P1-006`…`009`, `US-X-004`
**Design system:** `src/app/globals.css` · `src/app/typescale.css` · `src/components/{Button,Input,PageHero}`
**Contract:** `plans/phase-3/TECHNICAL-SPEC.md` §3.4 · **Rules applied:** the Web Interface Guidelines — each rule marked ✓ (already in the code) or ➕ (must be added).
**No implemented code changes.**

> The catalogue is the app's densest list surface and the first one a visitor filters.
> The filter state is the design's centre of gravity: **it must be deep-linkable**.

---

## 1. Screens & layout

### 1.1 `/all-programs` — the catalogue

```
┌──────────────────────────────────────────────────────────────┐
│ [PageHero: eyebrow · title · stats chips]                    │
├──────────────────────────────────────────────────────────────┤
│ [search input ▾] [status: الكل | قابل للانتساب | للمتابعة ]  │
│ [sort: الأحدث ▾]                              11 برنامج       │
├──────────────────────────────────────────────────────────────┤
│ ┌───────────┐ ┌───────────┐ ┌───────────┐                     │
│ │  artwork  │ │  artwork  │ │  artwork  │   ← ProgrammeCard │
│ │  title    │ │  title    │ │  title    │                     │
│ │  excerpt  │ │  excerpt  │ │  excerpt  │                     │
│ │  meta: ⭐ │ │  meta: ⭐ │ │  meta: ⭐ │                     │
│ └───────────┘ └───────────┘ └───────────┘                     │
├──────────────────────────────────────────────────────────────┤
│ [السابق]                                  [التالي]           │
└──────────────────────────────────────────────────────────────┘
```

| Region | Content | Type role | Tokens |
|---|---|---|---|
| PageHero | eyebrow, title, stat chips | `md-typescale-headline-large` | `bg-surface-page` |
| Filter bar | search, status chips, sort | `md-typescale-body-medium` | `border-divider`, `bg-surface-card` |
| Result count | "11 برنامج" | `md-typescale-body-small` | `text-secondary` |
| Grid | `ProgramCard` × N | `md-typescale-title-medium` | `bg-surface-card`, `shadow-elevation-1` |
| Pagination | previous / next | `md-typescale-label-medium` | `border-divider` |

### 1.2 `/programs/[programSlug]` — the programme

```
┌──────────────────────────────────────────────────────────────┐
│ [artwork]  programme title (Ar)      [status chip]           │
│            programme title (En)                              │
│            instructor · students · rating · duration          │
├──────────────────────────────────────────────────────────────┤
│ BRIEF                                                          │
├──────────────────────────────────────────────────────────────┤
│ INFO SECTION 1   (specs | list | table | levels | series)    │
│ INFO SECTION 2   ← each is a typed, closed variant           │
├──────────────────────────────────────────────────────────────┤
│ COURSES  ── CourseCard × N (sorted by createdAt)             │
├──────────────────────────────────────────────────────────────┤
│ [معلومات إضافية]  → ProgramInfoDialog                      │
└──────────────────────────────────────────────────────────────┘
```

### 1.3 `/programs` — the 404

`ProgramNotFoundScreen` — a branded panel with a route back to `/all-programs`.

---

## 2. Component map

| Need | Use | Action |
|---|---|---|
| Search field | `Input` with `iconPosition="prefix"` | ✓ exists — ➕ it needs `type="search"`, `name`, `autocomplete="off"` and a visible or `aria-label` |
| Status filter | `FilterBar` chips | ✓ exists |
| Sort control | a `<select>` in `FilterBar` | ✓ exists — ➕ per the guidelines a native `<select>` needs explicit `background-color`/`color` in **both** themes, or a custom control |
| Programme card | `ProgramCard` | ✓ exists |
| Course card | `programs/components/CourseCard` | ✓ exists |
| Loading skeleton | `CourseCardSkeleton`, `ProgramCardSkeleton` | ✓ exists |
| Empty state | `landing/components/EmptyState` | ✓ exists (shared) |
| Info dialog | `ProgramInfoDialog` | ✓ exists — ➕ no shared dialog primitive; it needs `overscroll-behavior: contain`, a focus trap and `Escape` handling |
| 404 | `ProgramNotFoundScreen` | ✓ exists |
| Result count / pagination | — | ➕ **does not exist** — the catalogue shows all 11 with no pagination; if one is added, the count must use `Intl.NumberFormat` |
| Toast / banner | — | ❌ none — do not introduce one here |

---

## 3. Interaction & state design — the required logic

| Story | Trigger | State | UI | Copy (Arabic) |
|---|---|---|---|---|
| `US-P1-006` | page render | list | 11 `ProgramCard`s in a grid | — |
| `US-P1-007` | typing in the search field | `query` | the grid narrows to matches; the count updates | `11 برنامج` |
| `US-P1-007` | picking a status chip | `status` | the grid narrows to that status | `قابل للانتساب` · `للمتابعة` · `قريبًا` |
| `US-P1-007` | picking a sort | `sort` | the grid reorders | `الأحدث` · `الأكثر مشاركة` · `الأعلى تقييمًا` |
| `US-P1-008` | page render | content | brief + the typed info sections + the course cards | — |
| `US-P1-009` | unknown slug | 404 | `ProgramNotFoundScreen` | `البرنامج غير موجود` |
| `US-X-004` | page render | head | the document title and description | `غراس الشرعي \| أكاديمية غراس العلم` |

**The filter state is the required logic of this unit.** It is currently component
state. The guideline is explicit: *"URL reflects state — filters, tabs, pagination,
expanded panels in query params"* and *"deep-link all stateful UI"*.

| State | In the URL? | Action |
|---|---|---|
| Search query | ➕ should be `?q=` | ➕ sync to the URL with `router.replace` — the profile page already does this for `?tab=`, so it matches the codebase's own pattern |
| Status filter | ➕ should be `?status=` | ➕ |
| Sort | ➕ should be `?sort=` | ➕ |
| Info dialog open/closed | ➕ should be `?info=` | ➕ — an open dialog is a shareable state |

**Rule:** the URL is the source of truth; the component state is derived from it on
first render, and every change writes back with `router.replace` (not `push`, so the
back button does not walk through filter states).

---

## 4. The four error places

| Place | When | What shows |
|---|---|---|
| Field | the search field is cleared/invalid | ➕ **no search validation today** — the field filters, it does not validate. Do not invent an error here |
| Form | — | not used — the filter bar has no submit |
| Section | the grid fails to load | ➕ **no section error state exists** — the grid renders `EmptyState` for "no matches", which is a *different* case and must not be used for a failure |
| Page | unknown slug | `ProgramNotFoundScreen` with a real 404 status |

**Empty vs. error.** "No programme matches your filter" and "the catalogue could not be
loaded" must look different. Today there is only the first.

---

## 5. Persona behaviour

| Story | Guest | Signed-in student |
|---|---|---|
| `US-P1-006`, `US-P1-007` | identical | identical |
| `US-P1-008` | identical | identical |
| `US-P1-009` | identical | identical |
| `US-X-004` | identical | identical |

**No persona difference in this unit.** Do not add one — an access state on a
programme card would contradict `DEC-008` (every lesson is public).

---

## 6. Accessibility checklist

| Rule | Status | Note |
|---|---|---|
| Form controls need a label or `aria-label` | ➕ | the search field and the sort control must be labelled |
| `autocomplete` + a meaningful `name` | ➕ | `autocomplete="off"` on the search field; `name="q"` |
| Correct `type` / `inputmode` | ➕ | `type="search"`; the sort is a `<select>` |
| Never block paste | ✓ | nothing prevents paste today — ➕ keep it that way |
| Labels clickable | ➕ | the search label must wrap or use `htmlFor` |
| Native `<select>` in dark mode | ➕ | explicit `background-color` and `color` — Windows dark mode otherwise renders them white-on-white |
| Focus visible | ✓ | `focus-visible:ring-2 focus-visible:ring-[var(--ring-brand)]` |
| Dialog: focus trap, `Escape`, `overscroll-behavior: contain` | ➕ | `ProgramInfoDialog` has no shared primitive |
| Decorative icons `aria-hidden="true"` | ✓ | `Button` does it |
| Images need `alt` | ✓ | each programme has an `imageAlt` string in the data — ➕ confirm it is passed to the `<Image>` |
| Images need explicit dimensions | ✓ | `next/image` with a sized parent |
| Below-fold images `loading="lazy"` | ✓ | `next/image` defaults to lazy; ➕ the above-fold card images may need `priority` |
| Long text handling | ➕ | programme descriptions are long — `line-clamp-3` on the card, `break-words` on the detail |
| Flex children need `min-w-0` | ➕ | any card with a truncating title needs it |
| Numbers: `tabular-nums` | ➕ | **rating, student count and duration are numeric columns** — they must not jitter when the value changes |
| Numbers use `Intl.NumberFormat` | ➕ | `studentsCount` (1240) and the result count must be formatted, not string-concatenated |
| `alt` for the rating | ➕ | a star icon next to "4.8" needs `aria-label="التقييم 4.8 من 5"` |
| Headings hierarchical | ➕ | the detail page has a title — verify one `<h1>` per page |
| `scroll-margin-top` on anchors | ✓ | 5rem is the existing convention |
| Virtualise lists > 50 items | ✓ | 11 programmes — ➕ **25 courses** is below the threshold, but the course list should still be windowed if it grows |
| URL reflects state | ➕ | the filter state — see §3 |
| The filter controls are labelled | ➕ | the sidebar's sections need headings and labels |
| `aria-live` for the result count | ➕ | the count changes as filters change — it must be announced politely |
| Hover state | ✓ | cards use `hover:` variants |
| Touch targets | ➕ | the status chips must clear 44 px |
| `touch-action: manipulation` | ➕ | not set in the app |
| Destructive actions | n/a | no destructive action in this unit |
| Empty states | ✓ | the empty cart has one; ➕ the grid needs one for "no product matches" |
| Copy: specific labels | ✓ | `متابعة` ✗ is the anti-pattern |
| Error messages include a fix | ✓ | `الرجاء كتابة رسالتك` ✓ |
| Locale: `translate="no"` on brand names | ➕ | the programme titles |
| Hydration safety | ✓ | the grid is client-rendered inside `<Suspense>` |

---

## 7. Motion & theming

| Element | Motion | Reduced-motion |
|---|---|---|
| Card hover | `transform`/`shadow` | stops |
| Filter chips | `background-color` | stops |
| Dialog open | `opacity` + `transform` | ➕ must stop — verify the dialog's transition |

**Theming.** Cards use `bg-surface-card` + `border-divider` + `shadow-elevation-1`; the
active filter chip uses `bg-accent-green/20` + `text-accent-green` (light) /
`dark:text-green-leaf`. Both accent tokens flip in dark — use the pair, never one alone.

---

## 8. Copy & content

- Programme titles: Arabic and English both exist in the data; **the Arabic renders**
  and the English does not (`INT-013`).
- The status chip wording: `قابل للانتساب` · `للمتابعة` · `قريبًا`.
- The sort labels: `الأحدث` · `الأكثر مشاركة` · `الأعلى تقييمًا`.
- The result count uses numerals: `11 برنامج` — Arabic plural rules apply
  (`11 برنامجًا` for 3–10). ➕ use `Intl.PluralRules` for the count.
- The 404 copy comes from `ProgramNotFoundScreen`.
- Descriptions come from `programs/data/programs.ts` — never re-worded in a component.

---

## 9. Edge cases & failure modes

| Case | Design |
|---|---|
| A search that matches nothing | `EmptyState` — "لا توجد برامج مطابقة" + a "clear the filter" action |
| A programme with a very long description | `line-clamp-3` on the card; the full text on the detail page |
| A programme with no artwork | the gradient placeholder (`thumb: [c1, c2]`) — never a broken image |
| A programme with 0 students / 0 rating | hide the meta row rather than rendering "0" |
| A slug that resolves to a course but not a programme | `notFound()` |
| The `enrollmentUrl` pointing at a route that does not exist | ➕ **the CTA must not link to it** — point to the in-app course list instead, or omit the CTA |
| Two URL shapes for the same programme (`/programs/1/…` and `/programs/gheras-sharia/…`) | ➕ pick one canonical form and redirect the other (`INT-011`) |

---

## 10. Open design questions

| # | Question | Blocked by |
|---|---|---|
| 1 | Should the filter state live in the URL? (The guideline says yes; the profile's `?tab=` already does.) | — a decision, not a blocker |
| 2 | Which info-section variants need a mobile layout of their own — a `table` with 5 columns cannot fit a 360 px screen | `INT-012` |
| 3 | Should the `table` variant become a definition list on small screens? | `INT-012` |
| 4 | Is a `series` section a list of linked programmes? If so it needs the "related" card, which does not exist yet | `INT-020` |
| 5 | Should the catalogue paginate, or stay a single grid of 11? | `INT-020` — it depends on whether the catalogue grows |
