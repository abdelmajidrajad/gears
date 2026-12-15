# SPEC-03 — FEAT-03 Learning (course watch & video)

**Purpose.** Play a lesson and let the learner move through the course — and, once the
backend lands, record where they stopped **against their account** so they can resume on
any device.
**Layer:** `FE` (frontend, as built) + `BE` (account-scoped progress) · **Requirements:** `REQ-014`…`020`, `REQ-076` · **Stories:** `US-P1-010`…`012`, `US-P2-001`, `002`, `016`, `US-X-005`…`007`
**Derived from:** `plans/phase-3/TECHNICAL-SPEC.md` §3.3–§3.5 · `plans/phase-3/DATABASE-DESIGN.md` §3.3 · `plans/phase-1/REQUIREMENTS.md` §9
**No implemented code changes.**

## 1. Entry points & access

| Address | Persona access | Rendering |
|---|---|---|
| `/programs/[programSlug]/[courseSlug]` | **Public, and identically so for every persona** — every lesson plays | **async server** → `<Suspense fallback={<WatchPageSkeleton/>}>` → `WatchPage` (client) |

**There is no access rule.** `DEC-008` removed it: the `locked` status, the lock
treatment and the server-side stream check are all gone. The learner path needs exactly
one thing from the server: **progress** (`REQ-076`).

## 2. Data & domain model

| Type | Source | Notes |
|---|---|---|
| `Lesson` | `src/features/programs/types/index.ts` | `id, courseId, order, titleAr, descriptionAr, durationSec, source, thumb, createdAt` — **no `status`** |
| `LessonSource` | same | The three source kinds — 35 `mp4`, 9 `hls`, 7 `youtube` across the 51 lessons |
| `WatchPosition` | `programs/hooks/useLessonProgress.ts` | `currentTime`, `duration`, `watched` — the value the unit owns |
| `LessonProgress` (server) | `DATABASE-DESIGN.md` §3.3 | `(user_id, lesson_id)` → `position_sec`, `duration_sec`, `watched`, `updated_at` |

**Domain functions** (`programs/data/lookup.ts`):

| Function | Behaviour |
|---|---|
| `getLessonsByCourse(courseId)` | filters, sorts by `order` |
| `getLessonById(lessonId)` | finds one lesson |
| `getCourseTotalDuration(lessons)` | sums `durationSec` |
| `formatDuration` / `formatDurationLong` | `h:mm:ss` and the Arabic long form |
| ~~`isLessonPlayable`~~ | **removed** by `DEC-008` — every lesson is playable |

## 3. Server contracts

**None as built.** Planned — **on the Spring Boot API** (`gears-academy-api`, `DEC-007`):

| Contract | Purpose | Requirement |
|---|---|---|
| `GET /api/progress/:lessonId` | read the saved position for the signed-in principal | `REQ-076` |
| `PUT /api/progress/:lessonId` | upsert the position (throttled client-side at 1500 ms) | `REQ-076` |

**There is no stream endpoint and no access check.** The video is fetched by its public
source URL, exactly as it is today.

## 4. Session & access

**Access:** none — by decision (`DEC-008`).

**Session:** the watch page does not read it. The only session-dependent behaviour is
the **progress** write: a signed-in student's position goes to the account, a guest's
stays in `localStorage`.

## 5. Integration contracts

**One** — the only outbound `fetch` in the entire codebase:

| Contract | Mechanism | Failure behaviour |
|---|---|---|
| Lesson thumbnail | `fetch` the YouTube poster → draw to a `canvas` → `toDataURL` → Cache API bucket `gheras:thumbs:v1` | Falls back to a neutral video icon; the lesson still plays |
| Video source | The MP4/HLS origin, or YouTube, per the lesson's `source` | Player-level error surface; the playlist is unaffected |
| Progress write | `localStorage` today; the server API planned | Throttled at 1500 ms; a failed write is retried on the next tick |

**Ownership:** the video origins are external and unowned — `INT-003`.

## 6. State model

| State | Where | Shape |
|---|---|---|
| Watch position | `useLessonProgress` | `{ currentTime, duration, watched }` per lesson id, throttled 1500 ms, in `localStorage` `gheras:watch:<lessonId>` |
| Playlist window | `PlaylistPanel` | `startIndex` / `endIndex` — one viewport plus an overscan of 5 |
| Playlist orientation | `PlaylistPanel` | vertical ↔ horizontal; the mirrored RTL `scrollLeft` is handled explicitly |
| Effective duration | `WatchPage` → `VideoPlayer` | the player reports the real duration upward, overriding the catalogue value |
| Thumbnail cache | `useLessonThumbnail` + `ThumbnailProvider` | React Query, `staleTime: Infinity`, `retry: false` |

**The status vocabulary used here** is the plain `Lesson` record — there is no
`LessonStatus` any more (`DEC-008`).

## 7. Content & copy sources

| What | Source |
|---|---|
| The 51 lessons | `src/features/programs/data/lessons.ts` |
| The lesson list's labels | `src/features/programs/labels.ts` |
| Course + programme titles | `programs/data/{courses,programs}.ts` |

## 8. Gaps & conflicts

| Gap | Impact | Intake |
|---|---|---|
| Progress is browser-scoped | A student who signs in on another device starts from zero | `INT-008` / `REQ-076` |
| The lock treatment is still in the code | `PlaylistPanel` still renders the lock icon, the `مقفلة` label and `aria-disabled` — **it must be deleted** | `DEC-008` |
| Video hosting is unowned | 44 of 51 lessons point at origins the academy may not control | `INT-003` |
| Thumbnails are hot-linked from `i.ytimg.com` | An availability dependency outside the academy's control | `INT-003` |
| The catalogue structure is untraced from the PDF | The lesson titles are real; the course structure is authored | `INT-020` |
| The player is `@vidstack/react` but `vidstack` is also declared as a direct dependency with no import | A dead dependency | `INT-016` |
| No captions or transcript for 51 lessons | The largest accessibility gap in the product | `INT-009`, `INT-019` |

## 9. Diagrams — UML class diagram

The lesson list is a pure read model; the **progress record** is the only thing this unit
owns, and it lives in the API.

```mermaid
classDiagram
    class WatchPage {
        +Course course
        +Lesson lesson
        +string activeLessonId
        +render() JSX
    }

    class PlaylistPanel {
        +Lesson[] lessons
        +string activeLessonId
        +number startIndex
        +number endIndex
        +boolean horizontal
        +onSelect(lessonId) void
    }

    class VideoPlayer {
        +Lesson lesson
        +number durationSec
        +onTimeUpdate(seconds) void
        +render() JSX
    }

    class Lesson {
        +string id
        +string courseId
        +number order
        +string titleAr
        +string descriptionAr
        +number durationSec
        +LessonSource source
        +string thumb
    }

    class LessonSource {
        <<enumeration>>
        mp4
        hls
        youtube
    }

    class WatchPosition {
        +string lessonId
        +number currentTime
        +number duration
        +boolean watched
    }

    class LessonProgressClient {
        +get(lessonId) WatchPosition
        +put(lessonId, position) void
    }

    class LessonLookup {
        <<static>>
        +getLessonsByCourse(courseId) Lesson[]
        +getLessonById(lessonId) Lesson
        +getCourseTotalDuration(lessons) number
    }

    WatchPage --> PlaylistPanel
    WatchPage --> VideoPlayer
    WatchPage --> Lesson
    PlaylistPanel --> Lesson
    PlaylistPanel --> LessonLookup : filters
    VideoPlayer --> Lesson
    VideoPlayer ..> WatchPosition : reports
    WatchPosition ..> LessonProgressClient : persists
    LessonProgressClient ..> LessonProgressApi : "HTTP (the Spring Boot API)"
```

## 10. Diagrams — sequence diagram

Two flows: playing a lesson, and persisting progress. **There is no refusal path** —
nothing is gated.

```mermaid
sequenceDiagram
    actor Student
    participant Page as WatchPage
    participant Panel as PlaylistPanel
    participant Player as VideoPlayer
    participant Progress as useLessonProgress
    participant API as gears-academy-api

    Student->>Page: open /programs/[p]/[c]
    Page->>Panel: render every lesson in the course
    Student->>Panel: select lesson 4
    Panel->>Player: play(lesson)
    Player-->>Student: the video plays from its source

    loop every 1500 ms (throttled)
        Player->>Progress: report(currentTime, duration)
        Progress->>Progress: write localStorage (a guest, or before sign-in)
        Progress->>API: PUT /api/progress/{lessonId}
        API->>API: upsert lesson_progress (user, lesson)
        API-->>Progress: 200
    end

    Student->>Page: reload
    Page->>API: GET /api/progress/{lessonId}
    API-->>Page: { position_sec, duration_sec, watched }
    Page->>Player: resume at position_sec
```

## 11. Diagrams — Postgres ERD

This feature **owns** `lesson_progress` — keyed on a **soft reference** to the lesson,
because the catalogue lives in the frontend repository (`DEC-006`, `D3`).

```mermaid
erDiagram
    users {
        uuid id PK
        citext email UK
    }
    lesson_progress {
        uuid user_id PK,FK
        text lesson_id PK "SOFT REFERENCE"
        int position_sec
        int duration_sec
        boolean watched
        timestamptz updated_at
    }
    users ||--o{ lesson_progress : "records"

    FEAT_03_VIEW {
        text lesson_id "read-only, from lessons.ts"
    }
    FEAT_03_VIEW }o..|| lesson_progress : "referenced by (no FK)"
```

**JPA notes.** `LessonProgress` uses a composite `@EmbeddedId` of `(userId, lessonId)`;
`userId` is a `@ManyToOne` to `User`; `lessonId` is a plain string validated against
the catalogue at write time. The row is **upserted**, never appended (`D8`).
Full schema: `../../phase-3/DATABASE-DESIGN.md` §2, §3.3, §9.

## Cross-feature links