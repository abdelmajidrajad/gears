# FEAT-05 — Student profile

**Unit:** `FEAT-05` · **Directory:** `plans/requirements/FEAT-05-profile/`
**Pages owned:** 1 · **Requirements:** 10 · **Stories:** 11 · **Layer:** `FE` (frontend, as built) + `BE` (1 requirement)

> This is the **requirement file for this unit**. The catalogue rows below mirror
> `plans/phase-1/REQUIREMENTS.md` §9 (FEAT-05) plus the one backend requirement this unit
> owns, which that section keeps authoritative for the global ID set.

## Pages owned

| Address | Route file | Renders | Rendering |
|---|---|---|---|
| `/profile` | `src/app/profile/page.tsx` | `src/features/profile/pages/ProfilePage.tsx` | server → `<Suspense fallback={<ProfileSkeleton/>}>` → client |

The page takes three query parameters: `?tab=` (one of five tabs), `?variant=` (one of
six mock data shapes) and `?mockFail=1` (force the error state).

## Requirements

| ID | Statement | Layer | Pri | Personas | Story | Status |
|---|---|---|---|---|---|---|
| REQ-034 | `/profile` shows the student's identity card and four quick statistics | FE | P0 | P2 | US-P2-006 | Approved |
| REQ-035 | `/profile` shows the current course with progress, attendance and the next milestone | FE | P0 | P2 | US-P2-007 | Approved |
| REQ-036 | `/profile` lists enrolled and completed courses, each with progress | FE | P0 | P2 | US-P2-008 | Approved |
| REQ-037 | `/profile` shows certificates with preview and download | FE | P1 | P2 | US-P2-009 | Approved |
| REQ-038 | `/profile` shows a course wishlist whose items can be removed, and a removal is rolled back if persistence fails | FE | P0 | P2 | US-P2-010 | Approved |
| REQ-039 | `/profile` shows the order history | FE | P1 | P2 | US-P2-011 | Approved |
| REQ-040 | `/profile` has five tabs, addressable by `?tab=`, with correct tab/panel ARIA wiring | FE | P0 | P2 | US-P2-012 | Approved |
| REQ-041 | `/profile` shows loading, error and retry states for its data | FE | P0 | P2 | US-P2-012 | Approved |
| REQ-042 | The profile's data is bound to the signed-in user | **BE** | P0 | P2 | US-P2-017, US-P2-018 | **Planned** |
| REQ-082 | A user can export their personal data and delete their account, which removes or anonymises their record | **BE** | P1 | P2 | US-P2-020 | **Planned** |

## Coverage

| Check | State |
|---|---|
| Every requirement maps to ≥1 story | ✅ 10/10 |
| Every story maps to a page this unit owns | ✅ 11/11 |
| Uncovered pages | none |
| Orphan stories | none |

## Sibling units

| Unit | Relationship | Where it shows up here |
|---|---|---|
| `FEAT-04` Authentication | **Supplies the principal** the dashboard must bind to | `REQ-042` (`US-P2-017`) |
| `FEAT-03` Learning | **Supplies the progress** the dashboard displays | `US-P2-007` ← `US-P2-016` |
| `FEAT-06` E-shop | **Supplies the orders**; this page mounts the e-shop providers a second time | `REQ-039` (`US-P2-011`) |
| `FEAT-10` Content pipeline | Supplies the academy's identity strings used on the identity card | `REQ-001` |
| `FEAT-11` Platform | Builds the account store, the export/delete path and the session binding | `REQ-042`, `REQ-082` |

## Where to read next

- `SPECIFICATION.md` — the technical specification for this unit
- `USER-STORIES.md` — this unit's 11 stories plus the cross-feature awareness table
- `../../phase-1/REQUIREMENTS.md` §9 — the catalogue rows
- `../../phase-2/USER-STORIES.md` §2.5.1 — the global story index and traceability matrix
- `../../phase-5/VERIFICATION-REPORT.md` §2 — the conformance matrix for this unit
