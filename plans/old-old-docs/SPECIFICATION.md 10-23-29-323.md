# SPEC-03 — FEAT-03 Learning (course watch & video)

**Purpose.** Play a lesson and let the learner move through the course — and, once the
backend lands, decide **server-side** who may watch what.
**Layer:** `FE` (frontend, as built) + `BE` (entitlement and progress) · **Requirements:** `REQ-014`…`020`, `REQ-074`, `REQ-076`

## 1. Entry points & access

| Address | Persona access | Rendering |
|---|---|---|
| `/programs/[programSlug]/[courseSlug]` | **Public today**, for both personas — every `available` lesson is open | **async server** (`generateStaticParams`, `generateMetadata`) → `<Suspense>` → `WatchPage` (client) |

**Planned change** (`REQ-074`): the *stream* becomes entitled. The page stays public —
the refusal happens when the video source is requested, not when the page is rendered.

## 2. Data & domain model

| Type | Source | Notes |
|---|---|---|
| `Lesson` | `src/features/programs/types/index.ts` | `id, courseId, order, titleAr, descriptionAr, durationSec, source ('mp4'\|'hls'\|'youtube'), thumb, createdAt, status ('available'\|'locked')` |
| `LessonSource` | same | The three source kinds — 35 `mp4`, 9 `hls`, 7 `youtube` across the 51 lessons |
| `LessonStatus` | same | `available` \| `locked` — **8** lessons carry `locked` |
| `Course` (programmes flavour) | same | The course the lessons belong to |

**Domain functions** (`programs/data/lookup.ts`):

| Function | Behaviour |
|---|---|
| `getLessonsByCourse(courseId)` | filters, sorts by `order` |
| `isLessonPlayable(lesson)` | `lesson.status !== 'locked'` — **the whole entitlement predicate** |
| `getPlayableLessons(lessons)` | filters by the predicate |
| `getLessonById(lessonId)` | finds one lesson |
| `getCourseTotalDuration(lessons)` | sums `durationSec` |
| `formatDuration` / `formatDurationLong` | `h:mm:ss` and the Arabic long form |

**Planned domain module** (`REQ-074`, `REQ-076`): `isLessonPlayable` stops being the
entitlement rule and becomes a *presentation* flag; the real question moves server-side
to "does this principal hold an active enrolment in the owning programme?".

## 3. Server contracts

**None as built.** Planned (`REQ-074`, `REQ-076`):

| Contract | Purpose |
|---|---|
| `GET /api/progress/:lessonId` | read the saved position for the signed-in principal |
| `PUT /api/progress/:lessonId` | record a position (throttled client-side at 1500 ms) |
| `GET /api/lessons/:id/stream` | issue a short-lived, signed stream URL **only** to an entitled principal; refuse with 403 otherwise |

## 4. Session & entitlement

**As built:** entitlement is `lesson.status !== 'locked'`, evaluated in the browser
(`PlaylistPanel.tsx:203-240`). The blocked path shows a lock icon, the label "مقفلة", a
tooltip and `aria-disabled`; `onBlockedSelect` fires and **the playing lesson does not
change**. There is **no registration call to action and no destination** for the blocked
visitor.

**Planned** (`REQ-074`, `DEC-008`): the rule becomes enrolment-based — any visitor
watches `available` lessons; a `locked` lesson requires an active enrolment in the owning
programme, enforced when the stream is requested. Persona 1 sees the lock **plus** a
registration call to action; persona 2 without enrolment sees the lock plus an enrolment
request; persona 2 with enrolment sees full playback.

## 5. Integration contracts

**One** — the only outbound `fetch` in the entire codebase:

| Contract | Mechanism | Failure behaviour |
|---|---|---|
| Lesson thumbnail | `fetch` the YouTube poster → draw to a `canvas` → `toDataURL` → Cache API bucket `gheras:thumbs:v1` | Falls back to a neutral video icon; the lesson still plays |
| Video source | The MP4/HLS origin, or YouTube, per the lesson's `source` | Player-level error surface; the playlist is unaffected |
| Progress write | `localStorage` today; the server API planned | Throttled at 1500 ms; a failed write is silently retried on the next tick |

**Ownership:** the video origins are external and unowned — `INT-003`.

## 6. State model

| State | Where | Shape |
|---|---|---|
| Watch position | `useLessonProgress` | `{ currentTime, duration, watched }` per lesson id, throttled 1500 ms, in `localStorage` `gheras:watch:<lessonId>` |
| Playlist window | `PlaylistPanel` | `startIndex` / `endIndex` — one viewport plus an overscan of 5 |
| Playlist orientation | `PlaylistPanel` | vertical ↔ horizontal; the mirrored RTL `scrollLeft` is handled explicitly |
| Effective duration | `WatchPage` → `VideoPlayer` | the player reports the real duration upward, overriding the catalogue value |
| Thumbnail cache | `useLessonThumbnail` + `ThumbnailProvider` | React Query, `staleTime: Infinity`, `retry: false` |

**The status vocabulary used here** is `LessonStatus` (`available` \| `locked`) — one of
the eight vocabularies in the app, and the target of `INT-023`'s single shared model.

## 7. Content & copy sources

| What | Source |
|---|---|
| The 51 lessons | `src/features/programs/data/lessons.ts` |
| Locked-lesson copy ("مقفلة", the tooltip) | `src/features/programs/labels.ts` |
| Course + programme titles | `programs/data/{courses,programs}.ts` |

## 8. Gaps & conflicts

| Gap | Impact | Intake |
|---|---|---|
| The entitlement rule is undefined | The single largest gap in the plan — 2 requirements and 2 stories depend on it | `INT-002` / `DEC-008` |
| Progress is browser-scoped | A student who signs in on another device starts from zero | `INT-008` / `REQ-076` |
| No registration call to action on a locked lesson | The block is a dead end | `REQ-074` / `INT-002` |
| Video hosting is unowned | 44 of 51 lessons point at origins the academy may not control | `INT-003` |
| Thumbnails are hot-linked from `i.ytimg.com` | An availability dependency outside the academy's control | `INT-003` |
| The catalogue structure is untraced from the PDF | The lesson titles are real; the course structure is authored | `INT-020` |

## Cross-feature links

| Direction | What |
|---|---|
| Reads from `FEAT-02` | The course list and the programme context |
| Reads from `FEAT-04` | The principal that `REQ-074` is evaluated against |
| Feeds `FEAT-05` | The progress this unit records appears on the dashboard (`US-P2-007`) |
| Will consume `FEAT-11` | The entitlement check (`REQ-074`) and the progress store (`REQ-076`) |
| Consumes `FEAT-09` | Tokens and both theme axes for the player and the playlist |
