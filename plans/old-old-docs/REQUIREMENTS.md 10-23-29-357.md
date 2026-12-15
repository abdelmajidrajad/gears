# FEAT-10 — Content pipeline

**Unit:** `FEAT-10` · **Directory:** `plans/requirements/FEAT-10-content-pipeline/`
**Pages owned:** 0 (cross-cutting) · **Requirements:** 3 · **Stories:** 1 · **Layer:** `FE` (frontend, as built)

> This is the **requirement file for this unit**. The catalogue rows below mirror
> `plans/phase-1/REQUIREMENTS.md` §9 (FEAT-10), which stays authoritative for the
> global ID set.

## Pages owned

**None.** This unit is cross-cutting: it supplies content to every other unit rather than
rendering a page of its own.

| Consumer | What it takes |
|---|---|
| `FEAT-01` Landing | `ACADEMY_NAME`, `ACADEMY_IDENTITY`, `ACADEMY_TAGLINE`, `ACADEMY_MISSION`, `ACADEMY_VISION` |
| `FEAT-02` Programmes | `PROGRAMS`, `COURSES`, `PROGRAM_CATEGORIES`, `PROGRAM_DETAILS` |
| `FEAT-03` Learning | `LESSONS` |
| `FEAT-04` Authentication | `MOCK_USERS`, `COUNTRIES` |
| `FEAT-06` E-shop | `PRODUCTS`, `REVIEWS`, `MOCK_ORDERS` |
| `FEAT-07` Contact | `CONTACT_CHANNELS`, `FATAYAT_GHERAS`, `SOCIAL_LINKS` |
| `FEAT-08` Institutional | `ACADEMY_*`, `SUPERVISOR_*`, `PRIVACY_POLICY` |

## Requirements

| ID | Statement | Pri | Personas | Story | Status |
|---|---|---|---|---|---|
| REQ-067 | The academy's official social channels exist in exactly one module | P0 | P1, P2 | US-X-012 | Approved |
| REQ-068 | The programme, course and lesson catalogue is served from in-repository data modules | P0 | P1, P2 | US-P1-006 | Approved |
| REQ-069 | All content data is reachable from a rendered surface | P1 | P1, P2 | — | **Deferred** (`INT-022`) — 9 landing components and 3 data modules are never mounted |

## Coverage

| Check | State |
|---|---|
| Every requirement maps to ≥1 story | ⚠️ 2 of 3 — `REQ-069` is `Deferred` with an explicit deferral, which the template allows |
| Every story maps to a consumer unit | ✅ 1/1 — `US-X-012` is verified across FEAT-07 and FEAT-01 |
| Uncovered consumers | none — all 8 consumer units draw from this pipeline |

## Sibling units

| Unit | Relationship | Where it shows up here |
|---|---|---|
| **Every other unit** | **Consumes** this pipeline's modules | `US-X-012` is the cross-product story |
| `FEAT-08` Institutional | Publishes the academy's official statements — the copy half of the pipeline | `REQ-061` (`US-X-013`) |
| `FEAT-09` Theming | The parallel discipline for visual tokens — one source, no literals | `REQ-064`, `REQ-065` |
| `FEAT-11` Platform | Will move the **records** to a database while the **catalogue** stays in-repo | `DEC-006` |

## Where to read next

- `SPECIFICATION.md` — the technical specification for this unit
- `USER-STORIES.md` — this unit's story plus the cross-feature awareness table
- `../../phase-1/REQUIREMENTS.md` §9 — the catalogue rows
- `../../phase-5/VERIFICATION-REPORT.md` §2 — the conformance matrix for this unit
