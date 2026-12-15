# FEAT-02 — Programme catalogue & detail

**Unit:** `FEAT-02` · **Directory:** `plans/requirements/FEAT-02-programmes/`
**Pages owned:** 3 · **Requirements:** 5 · **Stories:** 5 · **Layer:** `FE` (frontend, as built)
**Derived from:** `plans/phase-1/REQUIREMENTS.md` §9 (FEAT-02) · `plans/phase-2/USER-STORIES.md` §2.2 · `plans/phase-3/TECHNICAL-SPEC.md` §3.3 · `plans/phase-3/DATABASE-DESIGN.md` · `plans/phase-5/VERIFICATION-REPORT.md` §2.2

> The **requirement file for this unit**. **No implemented code changes.**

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

## Data owned

**None.** The catalogue is content and stays in the repository (`DEC-006`). This unit
appears in `plans/phase-3/DATABASE-DESIGN.md` §4 with **no** table row — correct.
`REQ-074` (server-side entitlement) was **voided** by `DEC-008` — every lesson is public.

## Coverage

| Check | State |
|---|---|
| Every requirement maps to ≥1 story | ✅ 5/5 |
| Every story maps to a page this unit owns | ✅ 5/5 |
| Uncovered pages | none |
| Orphan stories | none |
| Database tables owned | none — correct for a content surface |

## Cross-feature awareness

| This unit | Touches | The sibling stories it must stay consistent with |
|---|---|---|
| `US-P1-006` (the catalogue) | **FEAT-10 Content pipeline** | `US-X-012` — one source for the catalogue |
| `US-P1-007` (card content) | **FEAT-10**, **FEAT-09** | `US-X-012`, `US-X-013` — cards must use the token layer, not literals |
| `US-P1-008` (programme detail) | **FEAT-03 Learning** | `US-P1-011` — the course list hands off to the watch page |
| `US-P1-009` (the 404) | **FEAT-03** | the watch route has its own 404; both must read as one product |
| `US-X-004` (metadata) | **FEAT-09**, **FEAT-11** | `US-X-013`, `US-X-019` — headers and metadata both apply to this route |

**Inbound:** FEAT-01's "recently added" rail (`US-P1-005`) reads this unit's catalogue;
FEAT-03 receives this unit's course links.

## Where to read next

- `SPECIFICATION.md` — the technical specification
- `USER-STORIES.md` — this unit's 5 stories plus the awareness table
- `DESIGN.md` — the UI/UX design
- `../../phase-1/REQUIREMENTS.md` §9 · `../../phase-2/USER-STORIES.md` §2.5.1 · `../../phase-5/VERIFICATION-REPORT.md` §2.2
