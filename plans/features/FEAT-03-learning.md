# Development Plan — Gheras Academy · FEAT-03 Learning (course watch & video) (Next.js 16 App Router)

> **Scope.** `FEAT-03` only: the course watch route and the learning behaviour on it. Template: `docs/development-plan-template.md`, headings and order unchanged.
> **Inputs.** INVENTORY = `.kilo/plans/1796217979258-feature-inventory.md` §3. PLANS = `plans/old-old-docs/`, current generation.
> **As-built rule.** Mounted → `Implemented`. Built but not mounted, or not implemented → `Draft` + an `INT-xxx`. `Verified` only with test evidence. Code decides as-is, PLANS decides approved intent, INVENTORY decides scope; every disagreement becomes an `INT-xxx`.

| Alias | File |
|---|---|
| PH1 / PH2 / PH3 / PH4 / PH5 / LOG | `plans/old-old-docs/`: `REQUIREMENTS.md 16-50-00-381.md` · `USER-STORIES.md 16-50-00-386.md` · `TECHNICAL-SPEC.md` · `DESIGN-SYSTEM.md 16-50-00-388.md` · `VERIFICATION-REPORT.md` · `INTAKE-LOG.md` |
| F-REQ / F-SPEC / F-US | `plans/old-old-docs/{REQUIREMENTS,SPECIFICATION,USER-STORIES}.md 16-50-00-402.md` |
| F-DESIGN | `plans/old-old-docs/DESIGN.md 16-50-00-398.md` |

**Interpretation / assumptions (confirm before execution):** The watch page is built and mounted. It carries one approved decision that is **not** implemented — `DEC-008` retired the lesson lock, and the lock is still in the code. This document states what the page does, what was approved, and where they disagree; none of the disagreements is decided here.

**Guardrails (non-negotiable, apply to every phase)**
- Product guardrails unchanged — PH1 L69–97.
- The lesson list must never be the reason a lesson fails to play (F-DESIGN L9–10).
- Every lesson is public by decision (`DEC-008`); no access rule may be reintroduced.
- A lesson must never fail to play — a release blocker (PH1 L814–816).
- React Query stays feature-local; no root provider may be added (PH2 L973–974).

**ID conventions** — PH1 L101–113. Next free when written: `INT-041`. This document raises `INT-041`…`INT-044` and no `REQ`, `US`, `FEAT`, `SPEC` or `DEC`.

---

### Phase 1 — Requirements Analysis & Specifications (the WHAT & WHY) → `phase-1/REQUIREMENTS.md`

Owning documents: PH1 and F-REQ.

*Analysis*

**1. Project overview.** The watch page plays a course's lessons (MP4, HLS or YouTube), lists them with progress, remembers where the learner stopped, and — once the backend exists — will store that position against the account.
- **Success criterion:** `REQ-014`…`REQ-020` pass for both personas on the support matrix; `REQ-076` once the backend is built. None is shown to pass today (PH5 L64).
- **Out of scope:** any access rule or enrolment record (`DEC-008`); a backend inside this app (`DEC-007`, `DEC-010`); a second language (`INT-013`).

**2. Starting point — the product as built** (PH1 L161–325)

*Entry-point inventory* (PH1 L167–198; F-REQ L13–15). No new entry point requested.

| # | Address | Purpose | Persona access | Data dependency | Rendering |
|---|---|---|---|---|---|
| 5 | `/programs/[programSlug]/[courseSlug]` | Course watch page | Public, identical for every persona | `programs/data/{courses,lessons}.ts`; progress `gheras:watch:<lessonId>` | async server → `<Suspense>` → `WatchPage` (client) |

*Feature inventory* — INVENTORY §3 rows with as-built status.

| INV | Capability | Status | Trace | Key file |
|---|---|---|---|---|
| 3.1 | Course watch page | Implemented | `REQ-014` · `US-P1-010`, `US-P2-001` | `pages/WatchPage.tsx` |
| 3.2 | Vidstack video player | Implemented | `REQ-014` | `components/VideoPlayer.tsx` |
| 3.3 | YouTube click-to-play facade | Implemented | none — `INT-044` | `components/VideoPlayer.tsx` |
| 3.4 | YouTube poster fallback chain | Implemented | none — `INT-044` | `components/VideoPlayer.tsx` |
| 3.5 | Playback keyboard shortcuts | Implemented | none — `INT-044` | `components/VideoPlayer.tsx` |
| 3.6 | Player error boundary | Implemented | none — `INT-044` | `components/VideoPlayer.tsx` L50 |
| 3.7 | Curriculum playlist | Implemented | `REQ-015` · `US-P1-011` | `components/PlaylistPanel.tsx` |
| 3.8 | Playlist virtualization | Implemented | `REQ-020` · `US-X-007` | `components/PlaylistPanel.tsx` |
| 3.9 | Playlist orientation flip | Implemented | none — `INT-044` | `components/PlaylistPanel.tsx`, `pages/WatchPage.tsx` |
| 3.10 | Active lesson auto-scroll | Implemented | none — `INT-044` | `components/PlaylistPanel.tsx` |
| 3.11 | Auto-generated lesson thumbnails | Implemented | `REQ-018` · `US-X-006` | `lib/thumbnails.ts` |
| 3.12 | Two-tier thumbnail cache | Implemented | `REQ-018` | `lib/thumbnails.ts` |
| 3.13 | Thumbnail query cache | Implemented | `REQ-018` | `components/ThumbnailProvider.tsx`, `hooks/useLessonThumbnail.ts` |
| 3.14 | Lesson progress tracking | Implemented | `REQ-016` · `US-P2-002` | `hooks/useLessonProgress.ts` L5–7, L79 |
| 3.15 | Progress indicators in the playlist | Implemented | `REQ-015` (partly) | `components/PlaylistPanel.tsx` |
| 3.16 | Resume from last position | Implemented | `REQ-016` | `pages/WatchPage.tsx`, `hooks/useLessonProgress.ts` |
| 3.17 | Locked-lesson gating | Implemented — **contrary to `DEC-008`**; `REQ-017` is **Draft** | `REQ-017` · `US-P1-012` → `INT-041` | `data/lookup.ts` L44–49, `data/lessons.ts` (8 lessons), `pages/WatchPage.tsx` L110–121, L232–241 |
| 3.18 | Auto-advance to next lesson | Implemented | none — `INT-044` | `pages/WatchPage.tsx` L174–178 |
| 3.19 | Previous / next lesson navigation | Implemented | none — `INT-044` | `pages/WatchPage.tsx` L128–132 |
| 3.20 | Expandable player layout | Implemented | none — `INT-044` | `pages/WatchPage.tsx` L220–230 |
| 3.21 | Lesson deep linking (`?lesson=`) | Implemented — **PLANS says it is absent** | none in a story — `INT-042`, `INT-044` | `pages/WatchPage.tsx` L112–150 |
| 3.22 | Accurate player-reported durations | Implemented | none — `INT-044` | `pages/WatchPage.tsx` L154–172 |
| 3.23 | No-lessons watch state | Implemented | none — `INT-044` | `pages/WatchPage.tsx` |
| 3.24 | Watch-page skeleton | Implemented | none — `INT-044` | `components/WatchPageSkeleton.tsx` |

*Data & content inventory.* Content read: `Lesson` (51 records; 35 MP4, 9 HLS, 7 YouTube sources), `Course`, `Program` (F-SPEC L22–25). Browser state: a watch position per lesson in `localStorage` under `gheras:watch:<lessonId>` (`{ currentTime, duration, watched }`, throttled 1500 ms, "watched" at 90 %) and the layout choice under `gheras:watch:mode` (`useLessonProgress.ts` L5–7; `WatchPage.tsx` L38–39). Thumbnails in the Cache API bucket `gheras:thumbs:v1`. Planned server table: `lesson_progress` — `(user_id, lesson_id)` → position, duration, watched, upserted, never appended (F-REQ L35–37).

*Content readiness* (PH1 L278–291): the 51 lessons ⚠️ ready but untraced (`INT-020`); the video sources ⚠️ hosted outside the repository (`INT-003`). No captions or transcript exists for any lesson (F-SPEC L102).

*Planning inputs* — PH1 L293–306.

**3. Audience & goal analysis — personas** (PH1 L329–376)

| | **Persona 1** (`US-P1-xxx`) — زائر | **Persona 2** (`US-P2-xxx`) — مسجّل الدخول |
|---|---|---|
| Primary goal here | Sample the academy's teaching | Study, and resume where I stopped |
| Capabilities | Play any lesson, use the playlist, resume in **this browser** | **Identical today** — the same browser-scoped resume; account-scoped progress is planned (`REQ-076`) |
| Key question | "Can I follow the whole course without hitting a wall?" | "Where did I stop?" |

**Persona rules:** one persona tag per story; nothing is gated (`DEC-008`). As built, the only intended persona difference — where progress is stored — does not exist yet: the store is browser-scoped for everyone (PH2 L969–971). Persona 3: no role.

**4. Support matrix** — by reference: PH1 L380–403. Delta: media playback is exercised on desktop Chromium only; other browsers are `Needs confirmation` (`INT-018`).

**5. Constraints** — by reference: PH1 L407–429. Delta: `params` and `searchParams` are Promises; `useSearchParams` sits inside `<Suspense>` (`src/app/programs/[programSlug]/[courseSlug]/page.tsx`).

**6. Integration path classification** (PH1 L433–465)

| Capability | Path | Provider | Support-matrix coverage | Notes |
|---|---|---|---|---|
| Media hosting / delivery | embedded player + external origins | MP4/HLS origins in `programs/data/lessons.ts`; YouTube for 7 lessons | — | ownership, cost and DRM undecided → `INT-003` |
| Thumbnails | external asset | `i.ytimg.com` | — | hot-linked; falls back to a neutral icon |
| Account-scoped progress | external API — **planned** | `gears-academy-api` | — | `REQ-076`; nothing exists today → `INT-008` |

**7. Scope baseline** — by reference: PH1 L469–482. Feature slice: "the learning surface — a lesson must never fail to play".

**8. Change-control note** — by reference: PH1 L486–498. Requests are in the intake table below.

*Specifications*

**9. Requirement catalogue (`REQ-xxx`)** — verbatim from PH1 L542–550 and F-REQ L24–31.

| ID | Statement | Layer | Pri | Personas | Story | PLANS status | As-built status |
|---|---|---|---|---|---|---|---|
| REQ-014 | A course watch page plays the lesson's video from its MP4, HLS or YouTube source | FE | P0 | P1, P2 | US-P1-010, US-P2-001 | Approved | Implemented |
| REQ-015 | The watch page lists the course's lessons with title, duration, thumbnail and watch progress | FE | P0 | P1, P2 | US-P1-011 | Approved | Implemented |
| REQ-016 | The watch position of a lesson is persisted in the browser and restored on return | FE | P0 | P1, P2 | US-P2-002 | Approved | Implemented |
| REQ-017 | Every lesson in the catalogue is playable; the playlist shows no lock state | FE + `DEC-008` | P0 | P1, P2 | US-P1-012 | Approved | **Draft** — 8 lessons are locked and the lock treatment is rendered (`INT-041`) |
| REQ-018 | A lesson thumbnail is captured once and cached for reuse | FE | P2 | P1, P2 | US-X-006 | Approved | Implemented |
| REQ-019 | Course watch pages publish per-course title and description metadata | FE | P1 | P1, P2 | US-X-005 | Approved | Implemented |
| REQ-020 | The lesson list renders only the items near the viewport | FE | P2 | P1, P2 | US-X-007 | Approved | Implemented |
| REQ-076 | Watch progress is stored **server-side against the account** and restored on any device the student signs in from | **BE** | P0 | P2 | US-P2-016 | Planned | **Draft** — nothing built (`INT-008`) |

*Glossary* (PH1 L679–699): **Lesson / محاضرة** (51). **Watch position** — the last playback offset of a lesson. **Locked lesson** — retired by `DEC-008`; **still present in the code** (`types/index.ts` L139). **`ijaza` / إجازة**.

**10. Access & entitlement model** (PH1 L703–763)

| # | Capability | Persona 1 | Persona 2 | Gate |
|---|---|---|---|---|
| 1 | Play a lesson | Full | Full | Public |
| 2 | Play a lesson marked `locked` in the data | **Blocked, as built** — contrary to `DEC-008` | **Blocked, as built** | `REQ-017` not implemented (`INT-041`) |
| 3 | Watch progress | Full, per browser | Full, per browser | Public — no cross-device continuity (`INT-008`) |
| 4 | Account-scoped progress | Not available | Not available | planned — `REQ-076` |

**11. Non-functional requirements** — targets by reference PH1 L767–861. Feature state:
- **Accessibility:** no captions or transcript for 51 lessons — the largest gap in the product (F-DESIGN L130) → `INT-043`; the lesson change is not announced; durations are hand-formatted. No scan exists → `INT-009`.
- **Performance:** the playlist is windowed; thumbnails are fetched once and cached; a skeleton covers the wait (PH1 L794–796). No numeric budget (`INT-018`).
- **Discoverability & content:** per-course title and description ✅; two URL shapes, no canonical (`INT-038`).
- **Release blockers:** a lesson that fails to play.
- **Security & privacy:** the only outbound request is the thumbnail capture; no personal data (PH1 L402).
- **Content governance:** lesson titles and descriptions from `programs/data/lessons.ts`; labels from `programs/labels.ts`.

**12. Traceability rules** — PH1 L865–876. Here: 7 FE `REQ` + 1 BE `REQ` → 9 `US` → `FEAT-03` → `SPEC-03` → tests (all 🔧).

**Exit criteria:**

| Criterion | State |
|---|---|
| Every requirement ID'd, prioritised, planned or deferred | ✅ 8 of 8; `REQ-017` is approved but not built as approved (`INT-041`) |
| Personas and access model defined | ✅ decided (`DEC-008`); the code does not yet match it |
| Support matrix and non-functional targets approved | ❌ Unmet — `INT-018` |
| Integration classification complete, no unresolved `none` on a business-critical integration | ⚠️ media delivery classified; ownership open (`INT-003`) |
| Scope baseline signed | ❌ Unmet — `INT-016`, `INT-017`, `INT-024` |

---

### Phase 2 — User Stories & Feature Requirements (the WHAT) → `phase-2/USER-STORIES.md`

#### 2.1 Canonical story format (every story, no exceptions)
By reference: PH2 L33–78.

#### 2.2 Story catalogue (baseline — extended only through approved intake)
Nine stories, verbatim from F-US.

**Persona 1 — `US-P1-xxx`**

| ID | Story | Acceptance (Given / When / Then) | Pri | Links | Test | As-built |
|---|---|---|---|---|---|---|
| US-P1-010 | As a visitor, I want to watch a lesson, so that I can sample the academy's teaching. | G: I open a lesson of a course / W: the player has loaded / T: the video plays from its configured source and the lesson title is shown | P0 | REQ-014 · FEAT-03 | 🔧 e2e watch | Implemented — `components/VideoPlayer.tsx` |
| US-P1-011 | As a visitor, I want to see the lesson list of the course I am watching, so that I know what else is available. | G: on a course watch page / W: the playlist has rendered / T: every lesson of that course is listed with its number, title and duration, and the active lesson is marked | P0 | REQ-015 · FEAT-03 | 🔧 playlistPanel | Implemented — `components/PlaylistPanel.tsx` |
| US-P1-012 | As a visitor, I want every lesson in the course to be playable, so that I can follow the whole course without hitting a wall. | G: a lesson in the course / W: it appears in the playlist / T: it is selectable and the player loads it; and no lesson is marked unavailable | P0 | REQ-017 · FEAT-03 | 🔧 playlistPanel | **Draft** — 8 lessons carry `status: 'locked'`, are excluded by `getPlayableLessons` (`WatchPage.tsx` L110–121) and show a lock badge and a notice (`PlaylistPanel.tsx` L203; `WatchPage.tsx` L232–241) → `INT-041` |

**Persona 2 — `US-P2-xxx`**

| ID | Story | Acceptance (Given / When / Then) | Pri | Links | Test | As-built |
|---|---|---|---|---|---|---|
| US-P2-001 | As a signed-in student, I want to consume a lesson, so that I can study. | G: a session exists and I open a lesson / W: the player has loaded / T: the video plays and the lesson is marked as the active one in the playlist | P0 | REQ-014 · FEAT-03 | 🔧 e2e watch | Implemented |
| US-P2-002 | As a signed-in student, I want my place in a lesson remembered, so that I can resume where I stopped. | G: I watched part of a lesson / W: I reload the page and reopen that lesson / T: playback resumes at the offset I left off at | P0 | REQ-016 · FEAT-03 | 🔧 useLessonProgress | Implemented — and it holds for a **guest too**: `useLessonProgress.ts` has no session check (L5–7, L79) |
| US-P2-016 | As a signed-in student, I want my progress to follow me to another device, so that my place is where I am, not where my browser is. | G: I watched half a lesson on one device / W: I sign in on another device and open that lesson / T: playback resumes at the same offset | P0 | REQ-076 · FEAT-03, FEAT-05, FEAT-11 | 🔧 e2e progressCrossDevice | **Draft** — needs the backend (`INT-008`) |

**Cross-persona — `US-X-xxx`**

| ID | Story | Acceptance (Given / When / Then) | Pri | Links | Test | As-built |
|---|---|---|---|---|---|---|
| US-X-005 | As a user, I want a course page to describe itself in the browser tab and in a shared link, so that it is identifiable when shared. | G: I open /programs/gheras-sharia/usul-al-fiqh / W: the document head is read / T: the title is "<course> \| <programme> \| أكاديمية غراس العلم" and the description is the course's Arabic description; same for both personas | P1 | REQ-019 · FEAT-03 | 🔧 seo metadata | Implemented — `generateMetadata` on the course route |
| US-X-006 | As a user, I want a lesson image to load once, so that moving through the playlist stays quick. | G: a lesson image has been retrieved once / W: I return to that lesson / T: the image is served from the cache and is not retrieved again | P2 | REQ-018 · FEAT-03 | 🔧 useLessonThumbnail | Implemented — `lib/thumbnails.ts` |
| US-X-007 | As a user, I want a long lesson list to stay responsive, so that scrolling does not stutter. | G: a course with many lessons / W: I scroll the playlist / T: only the lessons near the viewport are mounted, and the scroll position is preserved when the list flips between its vertical and horizontal layouts | P2 | REQ-020 · FEAT-03 | 🔧 playlistPanel | Implemented — `components/PlaylistPanel.tsx` |

#### 2.3 Per-feature specification
- **Purpose.** Play a lesson and let the learner move through the course (PH2 L940).
- **Related stories.** `US-P1-010`…`012`, `US-P2-001`…`002`, `US-X-005`…`007` (and `US-P2-016`, planned).
- **Business rules and validations.** A lesson's source is exactly one of `mp4 | hls | youtube`; the watch position is throttled to 1500 ms and stored **per lesson** under `gheras:watch:<lessonId>`; the playlist mounts one viewport plus an overscan of 5 and keeps the mirrored scroll offset across the flip (PH2 L944–952). The rule "every lesson is playable" is approved (`DEC-008`) and **not** implemented — `INT-041`.
- **Application flows.** *Main:* open the course → `WatchPage` mounts the thumbnail provider, player and playlist → the player reports its real duration → the playlist shows it. *Alternate:* select another lesson → the player swaps source → the stored position is restored. *Exception:* thumbnail retrieval fails → neutral icon; the lesson still plays (PH2 L954–961). As built, a further exception exists: selecting a locked lesson shows a timed notice (`WatchPage.tsx` L232–241).
- **Interfaces and dependencies.** Entry point `/programs/[programSlug]/[courseSlug]`; data `programs/data/*`; the video origin and `i.ytimg.com` are outside the repository. *Behaviour per persona:* identical; both get browser-scoped persistence (PH2 L969–971).
- **Non-functional notes.** React Query scoped to this feature (`staleTime: Infinity`, `retry: false`).
- **Open questions.** `INT-003`, `INT-008`, and `INT-041`…`INT-044` raised here.

#### 2.4 Feature index and sizing
`FEAT-03` — 1 entry point · 2 personas (1 delta) · 1 integration bucket (media) · 8 stories · size **L** (PH2 L1320).

#### 2.5 Traceability matrix and coverage

| REQ | Story | FEAT | SPEC | Entry point | Test |
|---|---|---|---|---|---|
| REQ-014 | US-P1-010, US-P2-001 | FEAT-03 | SPEC-03 | `/programs/[p]/[c]` | 🔧 e2e watch |
| REQ-015 | US-P1-011 | FEAT-03 | SPEC-03 | `/programs/[p]/[c]` | 🔧 playlistPanel |
| REQ-016 | US-P2-002 | FEAT-03 | SPEC-03 | `/programs/[p]/[c]` | 🔧 useLessonProgress |
| REQ-017 | US-P1-012 | FEAT-03 | SPEC-03 | `/programs/[p]/[c]` | 🔧 playlistPanel |
| REQ-018 | US-X-006 | FEAT-03 | SPEC-03 | `/programs/[p]/[c]` | 🔧 useLessonThumbnail |
| REQ-019 | US-X-005 | FEAT-03 | SPEC-03 | `/programs/[p]/[c]` | 🔧 seo metadata |
| REQ-020 | US-X-007 | FEAT-03 | SPEC-03 | `/programs/[p]/[c]` | 🔧 playlistPanel |
| REQ-076 | US-P2-016 | FEAT-03, FEAT-05, FEAT-11 | SPEC-03, SPEC-11 | `/programs/[p]/[c]` | 🔧 e2e progressCrossDevice |

Rows verbatim from PH2 L1355–1361 and L1407. Coverage: the entry point has ≥1 story (PH2 L1461); no orphan story.

**Output rules:** IDs consistent; facts separated from assumptions; unknowns carry an `INT-xxx`.

**Exit criteria:**

| Criterion | State |
|---|---|
| Every `REQ-xxx` maps to ≥1 story | ✅ |
| Every entry point covered | ✅ |
| Every story has ≥1 acceptance criterion and ≥1 test link | ✅ on paper; **no test written** (`INT-009`, `INT-014`) |
| Every persona's behaviour stated for every capability | ⚠️ stated; capabilities without a story → `INT-044` |
| All ambiguities listed as `INT-xxx` | ✅ |
| No orphan stories in either direction | ✅ |

---

### Phase 3 — Technical Specification (the HOW we will build) → `phase-3/TECHNICAL-SPEC.md`

#### 3.1 Stack, dependencies & licensing
By reference: PH3 L38–115. Feature delta:

| Capability | Used here | Note |
|---|---|---|
| Media playback | `@vidstack/react` 1.15.6 (MPL-2.0) | mandated; `vidstack` is also declared and never imported → `INT-016` |
| Server-state | TanStack Query 5.104.1, feature-local provider | only this feature mounts a provider (PH3 L50) |
| Animation | `motion` (`PlaylistPanel`, `WatchPage`) | `DEC-003` |

Selection process and fallback rule: N/A for the player (mandated). For media hosting — a capability outside the mandated stack — no provider is selected: `Needs confirmation` → `INT-003`.

#### 3.2 Architecture & codebase design
By reference: PH3 L188–548 and the data design PH3 L883–963. Feature delta, as built:
- **Execution model.** An async server route resolves the course and pre-renders; playback, progress and the playlist are client-side by necessity.
- **Domain logic.** `programs/data/lookup.ts` — pure lookups and duration helpers.
- **State adapters.** `useLessonProgress` (position, throttle, watched flag), `useLessonThumbnail` (query cache), `ThumbnailProvider`.
- **Contracts.** The one outbound request in the codebase is the thumbnail capture (`lib/thumbnails.ts`).
- **Planned server layer** — `GET` / `PUT /api/progress/:lessonId` on the Spring Boot API; table `lesson_progress`, composite key `(user_id, lesson_id)`, upsert (F-SPEC L39–49, L243–246) → **Draft** (`INT-008`).
- **Diagrams.** By reference: F-SPEC L104–241 (UML, sequence, ERD).

#### 3.3 Per-feature technical specification (SPEC-03 — PH3 L601–613, F-SPEC)

1. **Entry points & access.** One public route; no guard; identical for every persona. F-SPEC L16–18 says the lock is "all gone" — it is not (`INT-041`).
2. **Data & domain model.** `Lesson` **does** carry `status` and `LessonStatus` is `'available' | 'locked'` (`programs/types/index.ts` L139), contrary to F-SPEC L24 and L81–82.
3. **Server contracts.** None as built; two planned progress endpoints — Draft.
4. **Session & entitlement model.** No access rule (`DEC-008`); the page does not read the session. Enforcement point: none, by decision.
5. **Integration contracts.** Thumbnail capture → Cache API; video sources external (`INT-003`); progress write throttled at 1500 ms.
6. **State model per entry point.** Loading = `WatchPageSkeleton`; error ❌ for the page (the player has its own boundary, `VideoPlayer.tsx` L50); offline ❌; gated ❌ by decision (PH4 L384).
7. **Content & copy sources.** `programs/data/lessons.ts`, `programs/labels.ts`, `programs/data/{courses,programs}.ts`.
8. **Gaps and conflicts.** Progress is browser-scoped → `INT-008`. Lock treatment still in the code → `DEC-008`, raised as `INT-041`. Video hosting unowned → `INT-003`. No captions → `INT-043` (F-SPEC L102 cites `INT-009` and `INT-019`, which do not cover it). Active lesson **is** in the URL — F-DESIGN L150 and L202 say otherwise → `INT-042`. Capabilities without a story → `INT-044`.

**Output rules:** every statement traces to a story, requirement or decision; gaps routed, never filled.

**Exit criteria:**

| Criterion | State |
|---|---|
| Every `FEAT-xxx` has a `SPEC-xxx` section | ✅ SPEC-03 |
| Entity and entry-point inventories reconcile with Phase 1 | ❌ Unmet — F-SPEC describes `Lesson` without `status`; the code has it (`INT-041`) |
| Every gated capability has a server-side enforcement point | ✅ N/A — nothing gated by decision; the code's residual lock is a deviation (`INT-041`) |
| Stack, licences and version pins recorded and compliance-checked | ✅ by reference; `INT-016`, `INT-019` open |
| Zero unexplained gaps | ❌ Unmet — four gaps carried as `INT-041`…`INT-044` |

---

## Decision Intake & Routing (cross-cutting, applies from Phase 2 onward) → `intake/INTAKE-LOG.md`

- **Principles.** LOG L23–31. **Intake form:** LOG L50–68.
- **Question trees by request type.** LOG L85–98, project letters (LOG L33–46); the template's trees differ — `INT-033`.
- **Routing destinations.** LOG L33–46. **Governance rules.** Freeze gates LOG L72–81 (none closed); one line per decision; the Phase 5 orphan check. **Wiring into the other phases.** LOG L208–216.
- Design-review additions (➕) in F-DESIGN are backlog candidates under `INT-012`, `INT-018` and `INT-023`, except where a row below says otherwise.

**Intake table for FEAT-03.** Existing items: IDs, types, destinations and statuses are carried from LOG L127–157; request texts are condensed — the log's wording governs. New items take the next free numbers.

| INT | Origin | Type | Request | Affects | Destination | Status |
|---|---|---|---|---|---|---|
| INT-003 | existing | C | Decide who hosts the lesson video | 51 external sources; hot-linked thumbnails | Phase 1 §6 | Open |
| INT-005 | existing | C | Choose the remaining providers: database host, e-mail provider, session lifetime | account-scoped progress | Phase 1 §6 + Phase 3 §3.1.6 | Open — approach decided |
| INT-008 | existing | C | Decide whether progress and collections are account-scoped | `REQ-016`, `REQ-076`, `US-P2-016` | Phase 1 §10 + Phase 3 §3.2.5 | Open |
| INT-009 | existing | E | Decide the verification gates for analytics, error monitoring and accessibility scanning | no scan for the watch page | Phase 5 | Open |
| INT-016 | existing | F | Clean the dependency manifest | `vidstack` declared, never imported | Phase 3 §3.1 | Open |
| INT-018 | existing | E | Fix the support matrix and the numeric accessibility and performance targets | media playback on one browser | Phase 1 §4 | Open |
| INT-020 | existing | G | Trace or retire the untraced catalogue content | the 51 lessons' course structure | Phase 1 §2.4 | Open |
| INT-038 | raised in `FEAT-02` | C | One canonical address per page | two URL shapes for one course | Phase 3 — homed in `FEAT-11` | Open |
| INT-041 | **new** | B | Conform the playlist to `DEC-008` and correct the plan. The lock is still in the code: `LessonStatus`, 8 lessons with `status: 'locked'`, `isLessonPlayable` / `getPlayableLessons`, the lock badge, the `aria-disabled` treatment and the timed notice. F-SPEC L16–18, L24, L37 and L81–82 and F-DESIGN L65 and L85–89 describe the removal as done; PH5 L95 marks `REQ-017` implemented. | `REQ-017`, `US-P1-012`, INVENTORY 3.17 | Phase 2 — conformance to a recorded decision | Open — recommended default: remove the lock treatment and the `locked` data; the decision is already `DEC-008` |
| INT-042 | **new** | C | Correct the plan: the active lesson is already in the URL. F-DESIGN L150 and design question 1 (L202) say a shared link always opens the first lesson. | DESIGN-03 §6 and §10; INVENTORY 3.21 | Phase 4 — document conformance, no product change | Open — recommended default: record `?lesson=` as built; close the question |
| INT-043 | **new** | A | Decide captions or a transcript for the 51 lessons, and who authors them. No lesson has either. F-SPEC L102 routes this to `INT-009` / `INT-019`, which do not cover it. | `REQ-014`; PH1 §11.1 | Phase 1 §9 + Phase 2 — gap-fill; content owner | Open — recommended default: a text transcript per lesson, before any accessibility conformance is claimed |
| INT-044 | **new** | A | Confirm, or retire, watch-page capabilities that no approved requirement or story describes: YouTube facade and poster fallbacks, keyboard shortcuts, player error boundary, orientation flip, active-lesson auto-scroll, auto-advance, previous / next, expandable layout, player-reported durations, no-lessons state, watch skeleton. | INVENTORY 3.3–3.6, 3.9, 3.10, 3.18–3.24 | Phase 1 §9 + Phase 2 — gap-fill | Open — recommended default: keep as built; add stories at the next free IDs |

**Exit criteria:** every request has exactly one destination ✅; zero unclassified ✅; freeze respected ✅; approved scope changes reflected in Phase 1 — N/A, nothing approved.

---

### Phase 4 — UI/UX & Design System → `phase-4/DESIGN-SYSTEM.md`

Tokens, theme set and component map are product-wide (PH4). Feature delta only.

1. **Identity audit** — PH4 L55–159. Delta: the player is a fixed dark surface; its chrome must use fixed-contrast tokens, not `text-ink` (F-DESIGN L167–169).
2. **Audience & goal alignment** — PH4 L161–175. Delta: one system; the watch page is the product's working surface.
3. **Theming strategy** — PH4 L177–207. Delta: the player does not follow the theme axes; the playlist does.
4. **Design tokens** — PH4 L209–251. Delta: none specific.
5. **Component mapping** — PH4 L253–297. Delta (F-DESIGN L56–67): `VideoPlayer`, `PlaylistPanel`, `Thumbnail`, `WatchPageSkeleton`; no captions component; no shared dialog. The lock icon and label are still rendered (`PlaylistPanel.tsx` L203) although F-DESIGN L65 says they must be deleted → `INT-041`.
6. **Platform adaptation rules** — PH4 L299–315. Delta (F-DESIGN L46–52): above `lg` the playlist is a column on the inline-end side; below it a horizontal strip with the mirrored scroll offset preserved.
7. **Assets & fonts** — PH4 L317–330. Delta: lesson posters are generated or fetched, not shipped.
8. **Accessibility & localisation** — PH4 L332–357. Delta (F-DESIGN L125–153, none verified by a scan): no captions or transcript (`INT-043`); lesson change not announced; lesson title should be the `<h1>`; durations hand-formatted; playlist rows below 44 px.
9. **Surface states and how errors are shown** — PH4 L359–402. Row at PH4 L384: loading `WatchPageSkeleton`; error ❌; offline ❌; gated ❌ (`DEC-008`). A failed video load shows the player's default, not a designed retry (F-DESIGN L93–105).
10. **Design proof** — PH4 L405–424. Not one of the four proof surfaces; no snapshot, no scan → `INT-009`, `INT-014`.

**Exit criteria:**

| Criterion | State |
|---|---|
| Token layer implemented | ✅ (`INT-012`) |
| Proof surfaces correct in every theme and direction | N/A — not a proof surface |
| Tokens and component map approved | ❌ Unmet — `INT-012` |
| Every entry point has a state × error-place × persona row, every gap marked | ✅ row exists; the player error design is undecided (`INT-012`) |
| The shared state components are built | ❌ Unmet — `INT-023` |

---

### Phase 5 — Verification & Acceptance → `phase-5/VERIFICATION-REPORT.md`

- **Sources of truth.** PH5 L39–52; F-REQ, F-SPEC, F-US, F-DESIGN; the implementation; the backend does not exist.
- **Conformance matrix** (PH5 L92–98 and L166, with this pass's corrections):

| REQ | Story | Verdict | Evidence | Gap |
|---|---|---|---|---|
| REQ-014 | US-P1-010, US-P2-001 | 🟡 Implemented, unverified | `components/VideoPlayer.tsx` | no test; no captions (`INT-043`) |
| REQ-015 | US-P1-011 | 🟡 Implemented, unverified | `components/PlaylistPanel.tsx` | no test |
| REQ-016 | US-P2-002 | 🟡 Implemented, unverified | `hooks/useLessonProgress.ts` | no test |
| REQ-017 | US-P1-012 | 🔴 **Not as approved** | lock treatment in `PlaylistPanel.tsx`, `lookup.ts`, `lessons.ts` | `INT-041`; no test |
| REQ-018 | US-X-006 | 🟡 Implemented, unverified | `programs/lib/thumbnails.ts` | no test |
| REQ-019 | US-X-005 | 🟡 Implemented, unverified | the course route's `generateMetadata` | no test |
| REQ-020 | US-X-007 | 🟡 Implemented, unverified | `PlaylistPanel.tsx` | no test |
| REQ-076 | US-P2-016 | 🔧 Planned | — | `INT-008`; backend absent |

- **Definition of Done for FEAT-03** (PH5 L191): lint ✅ · typecheck ✅ · unit ❌ · visual ❌ · accessibility scan ❌ · licence ✅ · migration n/a → **Not done**.
- **Machine-checked evidence.** Story-driven E2E: none. Persona matrix test: none. Contract replay: none (the planned progress endpoints have no fixtures). Analytics diff: N/A. Accessibility gate: none. Visual regression: none. Performance gate: none.
- **Dependency verification.** `@vidstack/react` MPL-2.0; `vidstack` dead (`INT-016`); advisory record absent (`INT-019`).
- **Capability verification.** Media playback on MP4, HLS and YouTube is confirmed by reading the code only, on no reference device.
- **State-transition verification.** load → skeleton → content by inspection; the player error → retry path is not designed; no offline path.
- **Security and privacy verification.** No personal data; one outbound request (thumbnails).
- **Discoverability verification.** Title and description ✅; no canonical (`INT-038`).
- **Content verification.** Lesson copy from one module ✅; course structure untraced (`INT-020`).
- **Accessibility conformance review.** Not performed; media accessibility is unmet (`INT-043`).
- **Intake check.** All `INT-xxx` cited here have a destination.

**Exit criteria:**

| Criterion | State |
|---|---|
| Every requirement, story and specification verified with machine-checked evidence | ❌ Unmet — 0 of 8 |
| Traceability matrix has no orphans | ✅ |
| Every release blocker clear | ❌ Unverified — playback and captions (`INT-043`) |
| Intake log has no unclassified request | ✅ |

---

### Roles & Risk Register (summary)

- **Roles.** All roles collapse onto the human owner (LOG L102–117; `INT-016`); the content owner owns lesson content and any transcripts (`INT-043`).
- **Top risks for FEAT-03:**
  - Transaction or entitlement failure reaching production — the code still locks 8 lessons against a recorded decision (`INT-041`).
  - Spec and code disagree — the plan describes the lock removal and the URL-less lesson state; the code has the opposite (`INT-041`, `INT-042`).
  - A provider with no credible path found late — the video origins are unowned (`INT-003`).
  - Accessibility non-conformance on a core journey — 51 lessons without captions (`INT-043`).
  - Conformance verified by humans only — no test, snapshot or scan (`INT-009`, `INT-014`).
  - Personal data and progress — browser-scoped for everyone until the backend exists (`INT-008`).

**For FEAT-03 the watch page is built and mounted, but it does not match the approved access model: `DEC-008` made every lesson public and eight are still locked. That, four undocumented capabilities' traceability, captions and the backend are routed; none is decided here.**
