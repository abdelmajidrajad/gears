# FEAT-01 — Landing & marketing surfaces

**Unit:** `FEAT-01` · **Directory:** `plans/requirements/FEAT-01-landing-marketing/`
**Pages owned:** 1 · **Requirements:** 8 · **Stories:** 9 · **Layer:** `FE` (frontend, as built)

> This is the **requirement file for this unit**. The catalogue rows below mirror
> `plans/phase-1/REQUIREMENTS.md` §9 (FEAT-01), which stays authoritative for the
> global ID set; this file is the unit-level drill-down an implementer works from.

## Pages owned

| Address | Route file | Renders | Rendering |
|---|---|---|---|
| `/` | `src/app/page.tsx` | `src/features/landing/pages/LandingPage.tsx` | client shell (`'use client'`) |

## Requirements

| ID | Statement | Pri | Personas | Story | Status |
|---|---|---|---|---|---|
| REQ-001 | The landing page states the academy's identity, mission and vision from the single-source module | P0 | P1, P2 | US-P1-001 | Approved |
| REQ-002 | The landing page publishes the academy's five official statistics from the profile document | P1 | P1, P2 | US-P1-002 | Approved |
| REQ-003 | The landing page publishes the academy's seven official goals | P1 | P1, P2 | US-P1-003 | Approved |
| REQ-004 | The header offers navigation to the shop and to the programme catalogue, and marks the active section | P0 | P1, P2 | US-X-001 | Approved |
| REQ-005 | The header's auth call to action reflects the session state, and offers registration only to a guest | P0 | P1, P2 | US-P1-004, US-P2-005 | Approved |
| REQ-006 | The landing page rotates hero content and publishes recently-added programmes | P1 | P1, P2 | US-P1-005 | Approved |
| REQ-007 | A mobile bottom navigation gives access to the landing sections | P1 | P1, P2 | US-X-002 | Approved |
| REQ-008 | The hero renders a WebGL gradient background | P2 | P1, P2 | US-X-003 | Approved |

## Coverage

| Check | State |
|---|---|
| Every requirement maps to ≥1 story | ✅ 8/8 |
| Every story maps to a page this unit owns | ✅ 9/9 — all are rendered on `/` |
| Uncovered pages | none — `/` is fully covered |
| Orphan stories | none |

## Sibling units

| Unit | Relationship | Where it shows up here |
|---|---|---|
| `FEAT-04` Authentication | **Consumes this unit's session state.** `useAuthState()` decides whether the header offers registration | `US-P1-004` vs `US-P2-005`; `NavBar` → `AuthCtas` |
| `FEAT-02` Programmes | The landing page's "recently added" rail links into the catalogue | `US-P1-005` → `/all-programs` |
| `FEAT-10` Content pipeline | Supplies the academy's identity, mission and vision strings | `REQ-001` → `src/lib/academy.ts` |
| `FEAT-09` Theming | Supplies the two theme axes and the token layer every section consumes | `US-X-013` (owned there) |
| `FEAT-11` Platform | Will replace the client-side session read with a server session | `REQ-070` (owned by FEAT-04) |

## Where to read next

- `SPECIFICATION.md` — the technical specification for this unit
- `USER-STORIES.md` — this unit's 8 stories plus the cross-feature awareness table
- `../../phase-1/REQUIREMENTS.md` §9 — the global requirement catalogue
- `../../phase-2/USER-STORIES.md` §2.5.1 — the global story index and traceability matrix
- `../../phase-5/VERIFICATION-REPORT.md` §2 — the conformance matrix for `REQ-001`…`008`
