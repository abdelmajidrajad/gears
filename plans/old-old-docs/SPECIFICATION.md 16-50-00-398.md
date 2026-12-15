# SPEC-02 — FEAT-02 Programme catalogue & detail

**Purpose.** Let a visitor find the academy's programmes and understand any one of them.
**Layer:** `FE` (frontend, as built) · **Requirements:** `REQ-009`…`013` · **Stories:** `US-P1-006`…`009`, `US-X-004`
**Derived from:** `plans/phase-3/TECHNICAL-SPEC.md` §3.3 · `plans/phase-1/REQUIREMENTS.md` §9 · `plans/phase-3/DATABASE-DESIGN.md` §4
**No implemented code changes.**

## 1. Entry points & access

| Address | Persona access | Rendering | Notes |
|---|---|---|---|
| `/all-programs` | Public, both personas, identical | server → `<Suspense>` → `AllProgramsPage` (client) | the `<Suspense>` fallback is an inline skeleton |
| `/programs/[programSlug]` | Public, both personas, identical | **async server** — `generateStaticParams` over `PROGRAMS`, `generateMetadata`, `notFound()` on an unknown slug | pre-rendered at build time |
| `/programs` | Public | `not-found.tsx` | there is **no index page** — this address is the segment's 404 |

## 2. Data & domain model

| Type | Source | Notes |
|---|---|---|
| `Program` | `src/features/programs/types/index.ts` | `id, slug, titleAr, titleEn, descriptionAr, descriptionEn, status ('enrollable'\|'followable'\|'upcoming'), categoryId, instructorAr, studentsCount, rating?, durationWeeks?, thumb, icon, image, imageAlt, enrollmentUrl?, featured?, createdAt` |
| `ProgramDetails` | `programs/data/programDetails.ts` | `brief?` + `infoSections[]` — a **closed union** of six kinds: `specs`, `list`, `table`, `levels`, `series`, `links` |
| `Course` (programmes flavour) | `programs/types/index.ts` | `id, slug, programId, titleAr, titleEn, descriptionAr, descriptionEn, instructorAr, level?, thumb, createdAt` |
| `ProgramCategory` | `programs/data/categories.ts` | `PROGRAM_CATEGORIES` — the grouping used by `ProgramCard` |

Records: **11 programmes**, **25 courses**, 11 programme-detail bundles.

**Domain functions** (`programs/data/lookup.ts`):

| Function | Behaviour |
|---|---|
| `getProgramBySlug(slug)` | finds by slug |
| `getProgramDetails(slug)` | looks up `PROGRAM_DETAILS[slug]` |
| `getCoursesByProgram(programId)` | filters and **sorts by `createdAt`** |
| `getCourseBySlugs(programSlug, courseSlug)` | accepts the programme slug **or** its numeric id (`prog-1` / `1`) — both resolve |
| `getLessonsByCourse(courseId)` | filters and sorts by `order` (owned by FEAT-03) |
| `isLessonPlayable` / `getPlayableLessons` | **removed** by `DEC-008` — every lesson is playable |
| `getCourseTotalDuration`, `formatDuration`, `formatDurationLong` | duration helpers |

## 3. Server contracts

**None.** Both routes are static-renderable from in-repository data. No table in
`plans/phase-3/DATABASE-DESIGN.md` backs this unit.

## 4. Session & access

**None.** The catalogue and the detail page are fully public. The `enrollmentUrl` field
on `Program` points at WordPress-style paths (`/gheras-sharia/`) that **do not exist**
in this application — inherited data, not a live link → `INT-003`.

## 5. Integration contracts

**None.** No network calls; all imagery is imported as a module and rendered through
`next/image`.

## 6. State model

| State | Where | Shape |
|---|---|---|
| Filter query, selected status, sort order | `AllProgramsPage` | local `useState` |
| "show all" toggle | `AllProgramsPage` / `ProgramsGrid` | local `useState` |
| Info dialog open/closed | `ProgramDetailPage` | local `useState` |
| Skeleton during hydration | `AllProgramsPage` | the `<Suspense>` fallback |

## 7. Content & copy sources

| What | Source |
|---|---|
| The 11 programmes | `src/features/programs/data/programs.ts` — matches `docs/programs/00-overview.md` … `11-amsiya.md` |
| Per-programme detail sections | `src/features/programs/data/programDetails.ts` (611 lines) |
| Programmes' copy | `src/features/programs/labels.ts` (one of only two centralised copy modules in the app) |
| Programme artwork | `src/public/programs/*` — 11 files, PNG and SVG **mixed** for equivalent roles |

## 8. Gaps & conflicts

| Gap | Impact | Intake |
|---|---|---|
| The 25 courses and 51 lessons have **no counterpart in the PDF** | The catalogue structure is authored, not PDF-traced — the content owner must confirm it | `INT-020` |
| `enrollmentUrl` points at routes that do not exist | A dead link on every programme card if it is rendered | `INT-003` |
| Programme artwork mixes PNG and SVG with no parity rule | No size or format budget | `INT-012` |
| `getCourseBySlugs` accepts two URL shapes for the same programme | Two public URL forms per programme — a canonical/redirect decision is needed | `INT-011` |
| The catalogue is compiled into the source tree | Fine at this size; a CMS is explicitly rejected (`DEC-006`) | — |
| The filter state is **not** in the URL | The guideline says it should be; the profile's `?tab=` already sets the pattern | a decision, not a blocker |

## 9. Diagrams — UML class diagram

The catalogue is **read-only** content. The domain functions are pure lookups over
module-level constants.

```mermaid
classDiagram
    class AllProgramsPage {
        +Program[] programs
        +string query
        +ProgramStatus status
        +ProgramSort sort
        +render() JSX
    }

    class FilterBar {
        +string query
        +ProgramStatus status
        +ProgramSort sort
        +onChange(patch) void
    }

    class ProgramsGrid {
        +Program[] programs
        +render() JSX
    }

    class ProgramCard {
        +Program program
        +render() JSX
    }

    class ProgramDetailPage {
        +Program program
        +ProgramDetails details
        +Course[] courses
        +render() JSX
    }

    class ProgramInfoDialog {
        +ProgramInfoSection[] sections
        +boolean open
    }

    class Program {
        +string id
        +string slug
        +string titleAr
        +string titleEn
        +string descriptionAr
        +ProgramStatus status
        +string categoryId
        +string instructorAr
        +number studentsCount
        +number rating
        +number durationWeeks
        +string thumb
        +string image
        +string imageAlt
        +string enrollmentUrl
    }

    class ProgramDetails {
        +string brief
        +ProgramInfoSection[] infoSections
    }

    class ProgramInfoSection {
        <<union>>
        specs
        list
        table
        levels
        series
        links
    }

    class Course {
        +string id
        +string slug
        +string programId
        +string titleAr
        +string descriptionAr
        +string instructorAr
        +string thumb
    }

    class ProgramCategory {
        +string id
        +string nameAr
        +string icon
    }

    class ProgramLookup {
        <<static>>
        +getProgramBySlug(slug) Program
        +getProgramDetails(slug) ProgramDetails
        +getCoursesByProgram(programId) Course[]
    }

    AllProgramsPage --> FilterBar
    AllProgramsPage --> ProgramsGrid
    ProgramsGrid --> ProgramCard
    ProgramCard --> Program
    ProgramDetailPage --> Program
    ProgramDetailPage --> ProgramDetails
    ProgramDetailPage --> Course
    ProgramDetailPage --> ProgramInfoDialog
    ProgramInfoDialog --> ProgramInfoSection
    ProgramLookup ..> Program : resolves
    ProgramLookup ..> Course : resolves
    Program ..> ProgramCategory : grouped by
```

## 10. Diagrams — sequence diagram

Two flows: the catalogue (client-side filtering) and the programme detail
(server-rendered from the in-repository catalogue).

```mermaid
sequenceDiagram
    actor Visitor
    participant Page as AllProgramsPage
    participant Grid as ProgramsGrid
    participant Lookup as programs/data/lookup
    participant Data as programs/data/* (module constants)
    participant Detail as ProgramDetailPage

    Visitor->>Page: GET /all-programs
    Page->>Lookup: getProgramBySlug / PROGRAMS
    Lookup->>Data: filter + sort in memory
    Data-->>Lookup: Program[]
    Lookup-->>Page: 11 programmes
    Page->>Grid: render cards

    Visitor->>Page: type "أصول" in the search field
    Page->>Page: filter the array (client state)
    Page->>Grid: re-render the narrowed list
    Note over Page,Grid: the filter state is component state today,<br/>not in the URL — Phase 4 DESIGN.md §3 asks for it

    Visitor->>Detail: GET /programs/gheras-sharia
    Detail->>Lookup: getProgramBySlug("gheras-sharia")
    Lookup-->>Detail: Program
    Detail->>Lookup: getProgramDetails("gheras-sharia")
    Lookup->>Lookup: getCoursesByProgram(program.id)
    Lookup-->>Detail: ProgramDetails + Course[]
    Detail-->>Visitor: the programme page (pre-rendered)
```

## 11. Diagrams — Postgres ERD

**This feature owns no table.** The catalogue is content and stays in the repository
(`DEC-006`, rule `D2`) and is read-only to the API. There is **no** `enrollments`
table — `DEC-008` removed the entitlement concept.

```mermaid
erDiagram
    users {
        uuid id PK
        citext email UK
    }
    lesson_progress {
        uuid user_id PK,FK
        text lesson_id PK "soft reference"
    }
    users ||--o{ lesson_progress : "records"

    FEAT_02_VIEW {
        text program_slug "read-only, from the catalogue module"
        text course_slug "read-only, from the catalogue module"
    }
    FEAT_02_VIEW }o..|| lesson_progress : "referenced by (no FK)"
```

The full schema is in `../../phase-3/DATABASE-DESIGN.md` §2.

## Cross-feature links

| Direction | What |
|---|---|
| Reads from `FEAT-10` | The catalogue records and the copy labels |
| Hands off to `FEAT-03` | Course cards → the watch page |
| Consumed by `FEAT-01` | The landing "recently added" rail |
| Will consume `FEAT-11` | a database-backed catalogue, and the account-scoped progress it serves || Owns no table | confirmed in `plans/phase-3/DATABASE-DESIGN.md` §4 |
