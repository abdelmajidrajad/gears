# DESIGN — FEAT-05 Student profile

**Unit:** `FEAT-05` · **Directory:** `plans/requirements/FEAT-05-profile/`
**Requirements:** `REQ-034`…`042`, `REQ-082` · **Stories:** `US-P2-006`…`012`, `017`…`020`
**Design system:** `src/app/globals.css` · `src/app/typescale.css` · `src/components/{Button,Input,PageHero}`
**Rules applied:** Web Interface Guidelines — tabs (ARIA), forms, navigation & state (URL-driven tabs), content handling, error placement, accessibility, locale & i18n, hydration safety, copy.

> The dashboard is the persona-2 promise: *"Where was I, what did I finish, what do I
> own?"* Its design has one job — **make the student's own record legible at a glance**,
> and make every empty and error state honest.

---

## 1. Screens & layout

### 1.1 `/profile` — the dashboard

```
┌──────────────────────────────────────────────────────────────┐
│ [Avatar]  سارة الفهد                 [تعديل الملف]            │
│           firstname lastname · email · joined date           │
├──────────────────────────────────────────────────────────────┤
│  ┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐                 │
│  │  12    │ │   5   │ │   3   │ │   8   │   ← 4 quick stats│
│  │ملتحق   │ │مكتمل   │ │شهادات  │ │مفضلة   │                 │
│  └────────┘ └────────┘ └────────┘ └────────┘                 │
├──────────────────────────────────────────────────────────────┤
│ [التعلّم] [المفضلة] [الشهادات] [المكتملة] [الطلبات]  ← tabs │
├──────────────────────────────────────────────────────────────┤
│  TAB PANEL                                                    │
│                                                                  │
│  ┌── COURSE I AM IN ────────────────────────────────┐          │
│  │ title · instructor · [███████░░░] 68% · حضور 92% │          │
│  │ الخطوة التالية: …        [متابعة التعلّم]       │          │
│  └──────────────────────────────────────────────────┘          │
│  ┌── ENROLLED ───────────────────────────┐ ┌── COMPLETED ──┐  │
│  │ card · progress · resume              │ │ card · date   │  │
│  └────────────────────────────────────────┘ └───────────────┘  │
└──────────────────────────────────────────────────────────────┘
```

| Region | Content | Type role | Tokens |
|---|---|---|---|
| Identity card | avatar, name, email, joined date | `md-typescale-headline-small` | `bg-surface-card`, `shadow-elevation-1` |
| Quick stats | 4 figures | `md-typescale-headline-medium` | `bg-surface-card-alt` |
| Tab strip | 5 tabs | `md-typescale-label-large` | `border-divider`; the active tab uses `bg-accent-green/15` + `text-accent-green` |
| Current course | progress bar, attendance, next milestone, resume | `md-typescale-title-medium` | `bg-surface-card`, `border-divider` |
| Course lists | enrolled / completed cards | `md-typescale-title-small` | `bg-surface-card` |
| Certificates | a list with preview and download | `md-typescale-body-medium` | `border-divider` |
| Wishlist | removable rows | `md-typescale-body-medium` | `bg-surface-card` |
| Orders | order rows with status | `md-typescale-body-medium` | `border-divider` |
| Edit modal | the profile fields | `md-typescale-body-medium` | `bg-surface-card`, `shadow-elevation-3` |

**Responsive.** Above `lg` the enrolled and completed lists sit side by side. Below `lg`
they stack, and the quick-stat row becomes a 2 × 2 grid. The tab strip scrolls
horizontally below `lg` — with the active tab scrolled into view.

---

## 2. Component map

| Need | Use | Action |
|---|---|---|
| Tab strip | `profile/components/TabNavigation` | ✓ exists — ➕ promote to the shared layer; the app has no other tab strip |
| Identity card | `profile/components/*` | ✓ exists |
| Quick stats | `profile/components/*` | ✓ exists |
| Current course | `CurrentCourseCard` | ✓ exists |
| Enrolled / completed card | `EnrolledCourseCard`, `CompletedCourseCard` | ✓ exists |
| Wishlist row | `WishlistSection` | ✓ exists |
| Orders table/rows | `profile/components/orders/*` | ✓ exists — ➕ it duplicates the e-shop's `OrderTable`; one of them should win (`INT-025`) |
| Certificate preview | `profile/components/*` | ✓ exists |
| Edit modal | `ProfileEditModal` | ✓ exists — ➕ no shared dialog primitive; needs a focus trap, `Escape`, and `overscroll-behavior: contain` |
| Empty state | `landing/components/EmptyState` | ✓ exists (shared) |
| Loading | `ProfileSkeleton` | ✓ exists |
| Error | `ProfileError` with a retry action | ✓ exists |
| **Sign-out control** | — | ➕ **does not exist** — `REQ-032` needs a home; the identity card is the natural place |
| **Export / delete account** | — | ➕ **does not exist** — `REQ-082` needs a settings area, and a destructive confirmation |
| Toast | — | ❌ none — the wishlist rollback reports inline |

---

## 3. Interaction & state design — the required logic

| Story | Trigger | State | UI | Copy (Arabic) |
|---|---|---|---|---|
| `US-P2-006` | page render | content | the identity card + 4 statistics | `ملتحق` · `مكتمل` · `شهادات` · `مفضلة` |
| `US-P2-007` | page render | content | the current course with progress, attendance and the next milestone | `الخطوة التالية: …` · `متابعة التعلّم` |
| `US-P2-008` | page render | content | the enrolled list with progress; the completed list with dates | — |
| `US-P2-009` | choosing a certificate | `preview` | the preview opens and the download follows | `فتح` · `تحميل` |
| `US-P2-010` | removing a wishlist item | `optimistic` | the row disappears **immediately**; if the write fails it **returns** and the failure is reported | `تعذّر الحفظ. تم استرجاع العنصر.` |
| `US-P2-011` | the orders tab | content | the orders with number, date, total and status | `قيد المعالجة` · `تم الشحن` · `تم التسليم` |
| `US-P2-012` | activating a tab | `tab` | the panel swaps; the URL gains `?tab=` | — |
| `US-P2-012` | loading / failure | `loading` / `error` | the skeleton, then the error with a retry | `تعذّر تحميل البيانات` · `إعادة المحاولة` |
| `US-P2-017` | a signed-in user opens the page | `content` | **their** record, not the sample | — |
| `US-P2-018` | saving an edit | `saving` → `saved` | the modal closes and the new value shows | `تم الحفظ` |
| `US-P2-019` | a reload | `content` | the orders survive | — |
| `US-P2-020` | export / delete | `confirm` | a destructive confirmation before the delete | `هل تريد حذف حسابك؟` · `تصدير بياناتي` |

**The tab is the state.** It already lives in `?tab=` — that is the right pattern and it
must stay. The active tab must also be **scrolled into view** on a narrow screen.

**The wishlist removal is the required logic of this unit**: it is optimistic with a
rollback, and the failure must be reported **inline** — the item returns to the list
and a message appears next to it. There is no toast kit.

---

## 4. The four error places

| Place | When | What shows |
|---|---|---|
| Field | the edit modal's fields | the field message from the profile schema (➕ the profile has **no** zod schema today — one is needed) |
| Form | the whole data load fails | `ProfileError` with a retry — this is a **section**, not a form |
| Section | one section fails (e.g. the orders) | ➕ **only the page-level error exists today**; per-section errors would be better |
| Page | an unknown `?tab=` | the default tab — **not** an error |
| Page | a guest opens `/profile` | ➕ **today: the mock student renders**. Planned: a sign-in prompt (`REQ-042`, `INT-006`) |

**The rule to preserve:** a failure in one section must not blank the others.

---

## 5. Persona behaviour

| Story | Guest | Signed-in student | Operator |
|---|---|---|---|
| `US-P2-006`…`US-P2-012` | ➕ **sees the mock student today**; planned: a sign-in prompt | sees **their** record | n/a |
| `US-P2-017` | n/a | sees their own record | n/a |
| `US-P2-018` | n/a | their edits persist | n/a |
| `US-P2-019` | n/a | their orders follow them | n/a |
| `US-P2-020` | n/a | export and delete | n/a |

**Today the page has no persona distinction at all.** The plan's `REQ-042` creates one.

---

## 6. Accessibility checklist

| Rule | Status | Note |
|---|---|---|
| Tabs use the ARIA tab pattern | ✓ | `role="tab"` / `role="tabpanel"` + `aria-labelledby` |
| Arrow-key navigation between tabs | ➕ | **missing** — the tablist should support Arrow/Home/End |
| The active tab is exposed | ✓ | `aria-selected` — verify |
| The tab strip scrolls on narrow screens | ✓ | ➕ the active tab must be scrolled into view |
| URL reflects state | ✓ | `?tab=` ✓ — ➕ but the **wishlist removal** and the **edit modal** are not in the URL (the modal arguably should be) |
| Focus visible | ✓ | the tab buttons use the shared ring |
| The focus is not hidden by a sticky element | ➕ | the tab strip is sticky on desktop — verify a focused tab is not covered |
| Async updates announced | ✓ | the tab panel swap needs `aria-live="polite"`; the retry result needs `role="status"` |
| Errors have a fix | ✓ | `إعادة المحاولة` is the action |
| Destructive actions need confirmation | ➕ | **the account delete has no confirmation** — `REQ-082` needs one, plus an undo window where feasible |
| Form controls labelled | ➕ | the edit modal's fields need labels |
| `autocomplete` on the edit fields | ➕ | the name and e-mail fields need `autocomplete="name"` / `"email"` |
| Decorative icons `aria-hidden="true"` | ✓ | lucide icons in cards |
| Progress bars exposed | ➕ | a progress bar needs `role="progressbar"` + `aria-valuenow/min/max`, or a textual percentage — **the 68 % must not be a bare coloured bar** |
| Ratings / statistics announced | ➕ | `12` alone is meaningless — `aria-label="12 برنامجًا"` |
| Numbers: `tabular-nums` | ✓ | `relativeTime.ts` uses `ar-EG-u-nu-latn` |
| Numbers via `Intl.*` | ✓ | `ar-EG-u-nu-latn` — ➕ confirm `Intl.NumberFormat` is used for the counts too |
| Long course titles | ➕ | `line-clamp-2` + `min-w-0` |
| Empty states | ✓ | `EmptyState` for the wishlist and the completed list — ➕ **the enrolled list has no empty state today** |
| Headings hierarchical | ➕ | one `<h1>` per page |
| Focus the first error | ➕ | in the edit modal |
| Copy: active voice, specific labels | ➕ | `متابعة التعلّم` ✓ is specific; `تم الحفظ` ✓ |
| Touch targets | ➕ | the wishlist remove button must clear 44 px |
| `touch-action: manipulation` | ➕ | not set in the app |
| Safe areas | ➕ | the sticky tab strip needs a bottom inset on mobile |
| Reduced motion | ✓ | the skeleton and the progress bar |
| Locale: `translate="no"` | ➕ | the academy name |
| Hydration safety | ✓ | the client page hydrates inside `<Suspense>` |

---

## 7. Motion & theming

| Element | Motion | Reduced-motion |
|---|---|---|
| Tab panel swap | `opacity` / `transform` | ➕ verify it stops |
| Wishlist item removal | the row collapses | ➕ must stop |
| Progress bar fill | `transform: scaleX` | stops |
| Skeleton shimmer | `background-position` | ➕ verify it stops — ➕ **a shimmering skeleton under reduced motion should be a static block** |
| Modal open | `opacity` + `transform` | stops |

**Theming.** Cards use `bg-surface-card` + `border-divider` + `shadow-elevation-1`; the
progress bar uses `bg-accent-green` (with `dark:text-green-leaf` for any text on it);
the active tab uses the accent pair. The profile uses `ar-EG-u-nu-latn` — **Western
digits inside an RTL layout**, which needs `dir="ltr"` on the numeric spans so the digits
do not reorder.

---

## 8. Copy & content

- All profile copy is centralised in `src/features/profile/labels.ts` — **keep it that
  way**; new strings go there, not inline (`INT-025`).
- The tab labels: `التعلّم` · `المفضلة` · `الشهادات` · `المكتملة` · `الطلبات`.
- The status vocabulary: `قيد المعالجة` · `تم الشحن` · `تم التسليم`.
- The empty states need their own copy — "لا توجد برامج في المفضلة" with a **next step**
  ("تصفح البرامج"), not just "لا يوجد".
- Numbers use Western digits by design (`ar-EG-u-nu-latn`) — ➕ this must be a conscious,
  documented choice, because the rest of the site prints Arabic-Indic numerals in the
  academy's own statistics.

---

## 9. Edge cases & failure modes

| Case | Design |
|---|---|
| A student with no enrolled courses | `EmptyState` with a link to the catalogue |
| A student with no certificates | `EmptyState` — ➕ it exists today? verify |
| A student whose current course is absent (`no-current` variant) | the current-course card is omitted entirely — the layout must not leave a hole |
| A field is missing (`missing-fields` variant) | ➕ render `—`, never `undefined` or an empty string |
| The wishlist write fails | the item returns and the failure is reported inline |
| The orders list is empty | `EmptyState` with a link to the shop |
| The profile load fails | `ProfileError` with a retry; the retry counter increments |
| A very long course title | `line-clamp-2` |
| An order has 12 items | the order row must truncate the item list with a "and N more" |
| A certificate file is missing | the download action is disabled with an explanation |
| The user opens `?tab=orders` directly | the orders tab renders — the tab is addressable |

---

## 10. Open design questions

| # | Question | Blocked by |
|---|---|---|
| 1 | Should a guest see the dashboard at all — a sign-in prompt, or a demo? | `INT-006` |
| 2 | Where does the sign-out control go? The identity card or a header menu? | `REQ-032`, `INT-006` |
| 3 | Where do export and delete live — a settings tab, or a menu on the identity card? | `REQ-082`, `INT-029` |
| 4 | Should the orders panel reuse the e-shop's order table instead of duplicating it? | `INT-025` |
| 5 | Western or Arabic-Indic digits on the dashboard, given the landing page prints Arabic-Indic? | `INT-012` |
| 6 | Do the demo switches (`?variant=`, `?mockFail=1`) stay in a production route? | `INT-029` |
