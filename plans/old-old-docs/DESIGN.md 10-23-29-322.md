# DESIGN — FEAT-03 Learning (course watch & video)

**Unit:** `FEAT-03` · **Directory:** `plans/requirements/FEAT-03-learning/`
**Requirements:** `REQ-014`…`020`, `REQ-074`, `REQ-076` · **Stories:** `US-P1-010`…`012`, `031`, `US-P2-001`, `002`, `016`, `US-X-005`…`007`
**Design system:** `src/app/globals.css` · `src/app/typescale.css` · `src/components/{Button,Input}` · `@vidstack/react`
**Rules applied:** Web Interface Guidelines — media controls and keyboard support, focus states, content handling, performance (virtualisation, lazy images), navigation & state, safe areas, animation, accessibility (captions, announcements), touch & interaction.

> The watch page is the product's reason to exist. Its design has one hard rule:
> **the lesson list must never be the reason a lesson fails to play.**

---

## 1. Screens & layout

### 1.1 `/programs/[programSlug]/[courseSlug]` — the watch page

```
┌──────────────────────────────────────────────┬────────────────┐
│ [← programme title]  course title            │  PLAYLIST      │
│                                              │  ┌──────────┐  │
│         ┌────────────────────────────────┐   │  │ 1 ▸ 12:04│  │
│         │                                │   │  │ 2   08:31│  │
│         │        VIDEO PLAYER            │   │  │ 3 🔒 14:02│  │
│         │                                │   │  │ 4   21:10│  │
│         └────────────────────────────────┘   │  └──────────┘  │
│  ▶ ⏸ ⏮ ⏭  04:12 / 18:30   ⚙ ⛶            │  [vertical|▭]  │
├──────────────────────────────────────────────┤                │
│  lesson title (Ar) · lesson number            │                │
│  lesson description                          │                │
├──────────────────────────────────────────────┴────────────────┤
│  [السابق]                              [التالي]                │
└──────────────────────────────────────────────────────────────┘
```

| Region | Content | Type role | Tokens |
|---|---|---|---|
| Breadcrumb | back to the programme | `md-typescale-body-small` | `text-secondary` |
| Player | the video, the controls | — | `bg-black` (a fixed surface) |
| Player controls | play/pause, seek, time, settings, fullscreen | `md-typescale-label-small` | vidstack defaults |
| Lesson title | the current lesson's title and number | `md-typescale-headline-small` | `text-ink` |
| Lesson description | the lesson's Arabic description | `md-typescale-body-medium` + `.md-reading` | `text-secondary` |
| Playlist | the course's lessons, windowed | `md-typescale-body-medium` | `bg-surface-card`, `border-divider` |
| Prev / next | the previous and next lesson | `md-typescale-label-large` | `border-divider` |

**Responsive.** Above `lg` the playlist is a fixed-width column on the **inline-end** side.
Below `lg` it moves **below** the player and flips to horizontal — the same list, a
different orientation, and the scroll offset is preserved across the flip.

**RTL.** The playlist's vertical↔horizontal flip is the app's one genuinely hard RTL
case: in RTL the scroll axis is inverted, so the offset must be negated on the flip.
That logic already exists in `PlaylistPanel` — any redesign must keep it.

---

## 2. Component map

| Need | Use | Action |
|---|---|---|
| Video player | `VideoPlayer` (`@vidstack/react`) — MP4, HLS, YouTube | ✓ exists |
| Lesson list | `PlaylistPanel` — windowed, two orientations, locked treatment | ✓ exists |
| Lesson thumbnail | `Thumbnail` + `useLessonThumbnail` | ✓ exists — ➕ the poster fallback is a neutral video icon; give it `alt=""` (decorative) |
| Skeleton | `WatchPageSkeleton` | ✓ exists |
| Progress ring / bar | the per-lesson watch progress in the playlist | ✓ exists — ➕ it must expose its value to assistive tech (`aria-label="شاهد 40% من المحاضرة"`) |
| Lock icon + label | the locked treatment | ✓ exists (`مقفلة`) |
| **Registration CTA on a locked lesson** | — | ➕ **does not exist** — this is the required UI for `REQ-074` |
| Enrolment-request CTA | — | ➕ does not exist — `REQ-074` for a signed-in student without enrolment |
| Transcript / captions | — | ➕ **no captions exist** — the guideline requires captions or a transcript for meaningful media |
| Player error surface | — | ➕ **no error state exists** — a failed video load currently shows the vidstack default |

---

## 3. Interaction & state design — the required logic

| Story | Trigger | State | UI | Copy (Arabic) |
|---|---|---|---|---|
| `US-P1-010` | selecting a lesson | `playing` | the player swaps source and begins | the lesson title |
| `US-P2-001` | the same, signed in | `playing` | identical, and the lesson is marked active in the playlist | — |
| `US-P1-011` | page render | `list` | every lesson with its number, title and duration | — |
| `US-P2-002` | the player reports progress | `position` | the resume point is restored; the playlist shows the progress | — |
| `US-P2-016` | the same, on another device | `position` | the same offset, from the server | — (needs FEAT-11) |
| `US-P1-012` | selecting a locked lesson | `blocked` | the lock icon, the label `مقفلة`, `aria-disabled`; the playing lesson **does not change** | `مقفلة` + the existing tooltip |
| `US-P1-031` | selecting a locked lesson, as a guest | `blocked` → CTA | the same lock treatment **plus** a registration call to action | `أنشئ حسابًا` — the destination is `/auth/signup` |
| `US-X-005` | page render | head | the course title and description | `<course> \| <programme> \| أكاديمية غراس العلم` |
| `US-X-006` | the first view of a lesson | thumbnail | the poster is fetched once and cached | — |
| `US-X-007` | scrolling the playlist | window | only the items near the viewport are mounted | — |

**The lock treatment is the required logic of this unit.** Three states, one component:

| Principal | Lesson status | Treatment |
|---|---|---|
| Guest | `locked` | lock + `مقفلة` + **"أنشئ حسابًا"** CTA → `/auth/signup` |
| Signed in, no enrolment | `locked` | lock + `مقفلة` + **"طلب الالتحاق"** CTA → the enrolment request |
| Signed in, enrolled | `locked` | **no lock** — the lesson plays |

Today all three look the same (the lock, with no CTA). `REQ-074` makes the third real
and the second explicit.

---

## 4. The four error places

| Place | When | What shows |
|---|---|---|
| Field | — | not used — no input on this page |
| Form | — | not used |
| Section | the video fails to load | ➕ **missing** — a designed player error with a retry, not the vidstack default |
| Section | a thumbnail fails to load | ✓ the neutral video icon fallback |
| Page | the course slug is unknown | `notFound()` — the segment 404 |
| Page | the programme slug is unknown | `notFound()` |

**The playlist is a section, not the page.** A failure in the playlist must not blank the
player, and vice versa.

---

## 5. Persona behaviour

| Story | Guest | Signed-in student |
|---|---|---|
| `US-P1-010` / `US-P2-001` | plays an `available` lesson | plays an `available` lesson |
| `US-P1-012` / `US-P1-031` | lock + `أنشئ حسابًا` | lock + `طلب الالتحاق` (or nothing, if enrolled) |
| `US-P2-002` | the position is saved **in this browser** | the position is saved **against the account** (`REQ-076`) |
| `US-P2-016` | n/a — no account | the position follows the account across devices |
| All others | identical | identical |

**The only persona difference in the shipped product is the lock treatment's CTA.**
Everything else — including progress persistence — is browser-scoped for both.

---

## 6. Accessibility checklist

| Rule | Status | Note |
|---|---|---|
| Media controls need keyboard support | ✓ | vidstack's controls are focusable and keyboard-operable |
| Meaningful media needs captions / a transcript | ➕ | **no captions exist** for 51 lessons — the largest a11y gap in the product |
| Decorative media hidden from assistive tech | ✓ | the poster is decorative; the title carries the meaning |
| The player must not be the only way to reach a lesson | ✓ | the playlist is a list of buttons, not a scrub bar |
| `aria-disabled` on the locked lesson | ✓ | plus `aria-describedby` pointing at the lock message |
| Focus visible | ✓ | `focus-visible:ring-2 focus-visible:ring-[var(--ring-brand)]` |
| Sticky/overlay must not cover the focused element | ➕ | the playlist is sticky on desktop — verify the focused item is not hidden behind it |
| Async updates need `aria-live="polite"` | ➕ | **the lesson change is not announced** — add a polite live region that reports "playing lesson N: title" |
| Heading order | ➕ | the lesson title should be the page's `<h1>` |
| Long titles | ➕ | lesson titles are long — `truncate` + `min-w-0` |
| Numbers: `tabular-nums` | ➕ | the durations and the progress percentage must not jitter |
| Numbers via `Intl.NumberFormat` | ➕ | durations use `formatDuration` (a hand-rolled `h:mm:ss`) — ➕ use `Intl.DurationFormat` where available |
| Virtualise lists > 50 items | ✓ | the playlist windows at 1 viewport + 5 |
| No layout reads in render | ✓ | the window is computed from the item count, not measured |
| Lazy images | ✓ | the thumbnails are fetched on demand and cached |
| `loading="lazy"` below the fold | ✓ | via `next/image` defaults |
| Touch targets | ➕ | the playlist rows must clear 44 px |
| `touch-action: manipulation` | ➕ | not set in the app |
| Safe areas | ➕ | the player sits under the fixed navbar — the bottom nav's safe-area inset must be honoured on mobile |
| `prefers-reduced-motion` | ✓ | honoured in CSS; ➕ the playlist flip animation must stop |
| Animate `transform`/`opacity` only | ✓ | the flip uses transform |
| URL reflects state | ➕ | **the active lesson is not in the URL** — a shared link always opens the first lesson. ➕ sync the lesson id to `?lesson=` |
| Destructive actions | n/a | none |
| Locale: `translate="no"` | ➕ | the programme and course titles |
| Hydration safety | ✓ | the client page hydrates inside `<Suspense>` |

---

## 7. Motion & theming

| Element | Motion | Reduced-motion |
|---|---|---|
| Playlist orientation flip | `transform` + a mirrored scroll offset | ➕ must stop |
| Playlist item hover | `background-color` | stops |
| Player transitions | vidstack defaults | ✓ vidstack respects the media query |
| Progress ring | `transform` | stops |
| `motion` (`MotionConfig`) | wraps the page's transitions | ✓ |

**Theming.** The player is a fixed dark surface regardless of theme — its chrome must
use fixed-contrast tokens, not `text-ink`, which flips in dark mode. The playlist uses
`bg-surface-card` + `border-divider` and must be legible in both themes.

---

## 8. Copy & content

- Lesson titles and descriptions come from `programs/data/lessons.ts`.
- The locked label is **`مقفلة`**, plus the existing tooltip in `programs/labels.ts`.
- The previous/next actions are `السابق` / `التالي`.
- The registration CTA on a locked lesson is `أنشئ حسابًا` — the same string the header
  uses, so the vocabulary stays consistent (`US-P1-004`).
- The enrolment request CTA is new copy and must be approved by the content owner
  (`INT-002`).

---

## 9. Edge cases & failure modes

| Case | Design |
|---|---|
| The video source 404s | ➕ a designed player error with a retry |
| The HLS stream stalls | ➕ the player's own buffering state; never a blank page |
| YouTube is blocked | ➕ the lesson still plays from the fallback source, or shows the error |
| A lesson has no duration in the data | `formatDuration` must render `0:00`, not `NaN` |
| The playlist is longer than the viewport | ✓ windowed, with the scroll offset preserved |
| The lesson list is empty | ➕ an `EmptyState` — a course with no lessons must not render an empty column |
| The user scrolls the list while the orientation flips | ✓ the mirrored offset is handled |
| Progress writes fail (storage disabled) | the lesson still plays; the position is lost silently — ➕ surface it once, not per tick |
| A very long lesson title | `truncate` + `min-w-0` + `title` attribute |

---

## 10. Open design questions

| # | Question | Blocked by |
|---|---|---|
| 1 | Where does the registration CTA sit — inside the locked row, or as a panel that opens when the row is selected? | `INT-002` |
| 2 | Should the active lesson live in the URL (`?lesson=`)? | a decision, not a blocker |
| 3 | What is the player error design, and does it need a support contact? | `INT-012` |
| 4 | Do the 51 lessons get captions or transcripts, and who authors them? | `INT-003`, `INT-019` |
| 5 | Does the enrolment request go to the academy, and through which channel? | `INT-002`, `INT-029` |
| 6 | Should the playlist be collapsible on mobile, and is the state in the URL? | `INT-012` |
