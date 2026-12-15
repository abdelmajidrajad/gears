# FEAT-03 — Learning (course watch & video)

**Unit:** `FEAT-03` · **Directory:** `plans/requirements/FEAT-03-learning/`
**Pages owned:** 1 · **Requirements:** 9 · **Stories:** 10 · **Layer:** `FE` (frontend, as built) + `BE` (2 requirements)

> This is the **requirement file for this unit**. The catalogue rows below mirror
> `plans/phase-1/REQUIREMENTS.md` §9 (FEAT-03) plus the two backend requirements this
> unit owns, which that section keeps authoritative for the global ID set; this file is
> the unit-level drill-down an implementer works from.

## Pages owned

| Address | Route file | Renders | Rendering |
|---|---|---|---|
| `/programs/[programSlug]/[courseSlug]` | `src/app/programs/[programSlug]/[courseSlug]/page.tsx` | `src/features/programs/pages/WatchPage.tsx` | **async server** → `<Suspense fallback={<WatchPageSkeleton/>}>` → client |

The watch page is reached from `FEAT-02`'s course cards. This unit owns the page and the
learning behaviour; it does **not** own the catalogue.

## Requirements

| ID | Statement | Layer | Pri | Personas | Story | Status |
|---|---|---|---|---|---|---|
| REQ-014 | A course watch page plays the lesson's video from its MP4, HLS or YouTube source | FE | P0 | P1, P2 | US-P1-010, US-P2-001 | Approved |
| REQ-015 | The watch page lists the course's lessons with title, duration, thumbnail and watch progress | FE | P0 | P1, P2 | US-P1-011 | Approved |
| REQ-016 | The watch position of a lesson is persisted in the browser and restored on return | FE | P0 | P1, P2 | US-P2-002 | Approved |
| REQ-017 | A lesson marked `locked` cannot be played, and the playlist marks it as locked | FE | P0 | P1, P2 | US-P1-012 | Approved |
| REQ-018 | A lesson thumbnail is captured once and cached for reuse | FE | P2 | P1, P2 | US-X-006 | Approved |
| REQ-019 | Course watch pages publish per-course title and description metadata | FE | P1 | P1, P2 | US-X-005 | Approved |
| REQ-020 | The lesson list renders only the items near the viewport | FE | P2 | P1, P2 | US-X-007 | Approved |
| REQ-074 | Access to a `locked` lesson's video stream is refused server-side for any principal without the entitlement; the client-side lock is presentation only | **BE** | P0 | P1, P2 | US-P1-031, US-X-017 | **Planned** |
| REQ-076 | Watch progress is stored server-side against the account and restored on any device the student signs in from | **BE** | P0 | P2 | US-P2-016 | **Planned** |

## Coverage

| Check | State |
|---|---|
| Every requirement maps to ≥1 story | ✅ 9/9 |
| Every story maps to a page this unit owns | ✅ 10/10 — all on the watch page |
| Uncovered pages | none |
| Orphan stories | none |

## Sibling units

| Unit | Relationship | Where it shows up here |
|---|---|---|
| `FEAT-02` Programmes | **Feeds this unit.** The course list arrives from the programme detail page | `US-P1-008` → `US-P1-011` |
| `FEAT-04` Authentication | Supplies the principal that `REQ-074` is evaluated against | `REQ-074`, `US-X-017` |
| `FEAT-05` Profile | Shows the progress this unit records | `US-P2-016` → `US-P2-007` |
| `FEAT-11` Platform | Builds the entitlement check and the progress store | `REQ-074`, `REQ-076` |
| `FEAT-09` Theming | Supplies the tokens the player and the playlist consume | `US-X-013` |

## Where to read next

- `SPECIFICATION.md` — the technical specification for this unit
- `USER-STORIES.md` — this unit's 11 stories plus the cross-feature awareness table
- `../../phase-1/REQUIREMENTS.md` §9 and §10.1 — the catalogue and the proposed entitlement rule
- `../../phase-2/USER-STORIES.md` §2.5.1 — the global story index and traceability matrix
- `../../phase-5/VERIFICATION-REPORT.md` §2 — the conformance matrix for this unit
