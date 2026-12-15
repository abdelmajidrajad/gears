# FEAT-02 — Programme catalogue & detail

**Unit:** `FEAT-02` · **Directory:** `plans/requirements/FEAT-02-programmes/`
**Pages owned:** 3 · **Requirements:** 5 · **Stories:** 5 · **Layer:** `FE` (frontend, as built)

> This is the **requirement file for this unit**. The catalogue rows below mirror
> `plans/phase-1/REQUIREMENTS.md` §9 (FEAT-02), which stays authoritative for the
> global ID set; this file is the unit-level drill-down an implementer works from.

## Pages owned

| Address | Route file | Renders | Rendering |
|---|---|---|---|
| `/all-programs` | `src/app/all-programs/page.tsx` | `src/features/programs/pages/AllProgramsPage.tsx` | server → `<Suspense>` → client |
| `/programs/[programSlug]` | `src/app/programs/[programSlug]/page.tsx` | `src/features/programs/pages/ProgramDetailPage.tsx` | **async server**, `generateStaticParams`, `generateMetadata` |
| `/programs` | `src/app/programs/not-found.tsx` | `src/features/programs/components/ProgramNotFoundScreen.tsx` | the segment's 404 — there is **no** index page |

## Requirements

| ID | Statement | Pri | Personas | Story | Status |
|---|---|---|---|---|---|
| REQ-009 | `/all-programs` lists every programme with status filter, free-text search and sort | P0 | P1, P2 | US-P1-006, US-P1-007 | Approved |
| REQ-010 | A programme card shows title, description, instructor, student count, rating, duration and artwork | P0 | P1, P2 | US-P1-007 | Approved |
| REQ-011 | A programme detail page shows the programme brief and its structured info sections | P0 | P1, P2 | US-P1-008 | Approved |
| REQ-012 | Programme pages publish per-programme title and description metadata | P1 | P1, P2 | US-X-004 | Approved |
| REQ-013 | An unknown programme slug renders the branded programme 404 | P0 | P1, P2 | US-P1-009 | Approved |

## Coverage

| Check | State |
|---|---|
| Every requirement maps to ≥1 story | ✅ 5/5 |
| Every story maps to a page this unit owns | ✅ 5/5 |
| Uncovered pages | none |
| Orphan stories | none |

## Sibling units

| Unit | Relationship | Where it shows up here |
|---|---|---|
| `FEAT-03` Learning | **Hands off to.** The detail page's course cards navigate to the watch page | `US-P1-008` → `/programs/[p]/[c]` |
| `FEAT-01` Landing | The landing "recently added" rail sources its courses from this catalogue | `US-P1-005` → `US-P1-006` |
| `FEAT-10` Content pipeline | Supplies the catalogue records | `REQ-009` → `programs/data/programs.ts` |
| `FEAT-11` Platform | Will serve the catalogue from the database, and enforce enrolment on "enrol" links | `REQ-074` (owned by FEAT-03) |

## Where to read next

- `SPECIFICATION.md` — the technical specification for this unit
- `USER-STORIES.md` — this unit's 5 stories plus the cross-feature awareness table
- `../../phase-1/REQUIREMENTS.md` §9 — the global requirement catalogue
- `../../phase-2/USER-STORIES.md` §2.5.1 — the global story index and traceability matrix
- `../../phase-5/VERIFICATION-REPORT.md` §2 — the conformance matrix for `REQ-009`…`013`
