# SPEC-02 — FEAT-02 Programme catalogue & detail

**Purpose.** Let a visitor find the academy's programmes and understand any one of them.
**Layer:** `FE` (frontend, as built) · **Requirements:** `REQ-009`…`013` · **Stories:** `US-P1-006`…`009`, `US-X-004`

## 1. Entry points & access

| Address | Persona access | Rendering | Notes |
|---|---|---|---|
| `/all-programs` | Public, both personas, identical | server → `<Suspense>` → `AllProgramsPage` (client) | The `<Suspense>` fallback is an inline skeleton |
| `/programs/[programSlug]` | Public, both personas, identical | **async server** — `generateStaticParams` over `PROGRAMS`, `generateMetadata`, `notFound()` on an unknown slug | Pre-rendered at build time |
| `/programs` | Public | `not-found.tsx` | There is **no index page** — this address is the segment's 404 |

## 2. Data & domain model

| Type | Source | Notes |
|---|---|---|
| `Program` | `src/features/programs/types/index.ts` | `id, slug, titleAr, titleEn, descriptionAr, descriptionEn, status ('enrollable'\|'followable'\|'upcoming'), categoryId, instructorAr, studentsCount, rating?, durationWeeks?, thumb, icon, image, imageAlt, enrollmentUrl?, featured?, createdAt` |
| `ProgramDetails` | `programs/data/programDetails.ts` | `brief?` + `infoSections[]` — a **closed union** of six section kinds: `specs`, `list`, `table`, `levels`, `series`, `links` |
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
| `isLessonPlayable` / `getPlayableLessons` | the entitlement predicate (owned by FEAT-03) |
| `getCourseTotalDuration`, `formatDuration`, `formatDurationLong` | duration helpers |

## 3. Server contracts

**None.** Both routes are static-renderable from in-repository data.

## 4. Session & entitlement

**None.** The catalogue and the detail page are fully public. The `enrollmentUrl` field
on `Program` points at WordPress-style paths (`/gheras-sharia/`) that **do not exist** in
this application — it is inherited data, not a live link → `INT-003`.

## 5. Integration contracts

**None.** No network calls; all imagery is imported as a module and rendered through
`next/image`.

## 6. State model

| State | Where | Shape |
|---|---|---|
| Filter query, selected status, sort order | `AllProgramsPage` | local `useState` |
| "show all" toggle | `AllProgramsPage` / `ProgramsGrid` | local `useState` |
| Info dialog open/closed | `ProgramDetailPage` | local `useState` |
| Skeleton during hydration | `AllProgramsPage` | `<Suspense>` fallback |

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

## Cross-feature links

| Direction | What |
|---|---|
| Reads from `FEAT-10` | The catalogue records and the copy labels |
| Hands off to `FEAT-03` | Course cards → the watch page |
| Consumed by `FEAT-01` | The landing "recently added" rail |
| Will consume `FEAT-11` | `REQ-074` — enrolment-gated lessons, and a database-backed catalogue |
