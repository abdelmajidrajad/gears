# FEAT-01 — Landing & marketing surfaces

**Unit:** `FEAT-01` · **Directory:** `plans/requirements/FEAT-01-landing-marketing/`
**Pages owned:** 1 · **Requirements:** 8 · **Stories:** 9 · **Layer:** `FE` (frontend, as built)
**Derived from:** `plans/phase-1/REQUIREMENTS.md` §9 (FEAT-01) · `plans/phase-2/USER-STORIES.md` §2.2 · `plans/phase-3/TECHNICAL-SPEC.md` §3.3 · `plans/phase-3/DATABASE-DESIGN.md` · `plans/phase-5/VERIFICATION-REPORT.md` §2.2

> The **requirement file for this unit**. The catalogue rows mirror Phase 1 §9, which
> stays authoritative for the global ID set; this file is the unit-level drill-down.
> **No implemented code changes.**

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

## Data owned

**None.** This unit stores nothing. It reads `landing/data/*` and the session cookie. It
is not present in `plans/phase-3/DATABASE-DESIGN.md` — correctly so.

## Coverage

| Check | State |
|---|---|
| Every requirement maps to ≥1 story | ✅ 8/8 |
| Every story maps to a page this unit owns | ✅ 9/9 — all are rendered on `/` |
| Uncovered pages | none — `/` is fully covered |
| Orphan stories | none |
| Database tables owned | none — correct for a read-only surface |

## Cross-feature awareness

| This unit | Touches | The sibling stories it must stay consistent with |
|---|---|---|
| `US-P1-004` (register CTA) | **FEAT-04 Authentication** | `US-P1-013` — the CTA lands on `/auth/signup` |
| `US-P2-005` (dashboard CTA) | **FEAT-04**, **FEAT-05 Profile** | `US-P2-003` (the session), `US-P2-006` (the dashboard) |
| `US-P1-001` (official statements) | **FEAT-10 Content pipeline** | `US-X-012` — one source for the official strings |
| `US-P1-003` (seven goals) | **FEAT-08 Institutional** | `US-P1-028` — the goals must be identical on `/about-us` |
| `US-P1-005` (recently added) | **FEAT-02 Programmes** | `US-P1-006` — the rail's courses come from the same catalogue |
| `US-X-001` (header navigation) | **FEAT-02**, **FEAT-06** | `US-P1-006`, `US-P1-022` — the two targets it links to |
| `US-X-002` (mobile bottom nav) | **FEAT-09 Theming** | `US-X-013` — all four theme combinations |
| `US-X-003` (WebGL hero) | **FEAT-09 Theming** | `US-X-013` — the gradient survives the theme switch |

**Inbound:** FEAT-04 reads this unit's session state; FEAT-05 and FEAT-06 reuse the
`NavBar` this unit owns.

## Where to read next

- `SPECIFICATION.md` — the technical specification
- `USER-STORIES.md` — this unit's 9 stories plus the awareness table
- `DESIGN.md` — the UI/UX design
- `../../phase-1/REQUIREMENTS.md` §9 · `../../phase-2/USER-STORIES.md` §2.5.1 · `../../phase-5/VERIFICATION-REPORT.md` §2.2
