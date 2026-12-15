# FEAT-10 — Content pipeline

**Unit:** `FEAT-10` · **Directory:** `plans/requirements/FEAT-10-content-pipeline/`
**Pages owned:** 0 (cross-cutting) · **Requirements:** 3 · **Stories:** 1 · **Layer:** `FE` (frontend, as built)
**Derived from:** `plans/phase-1/REQUIREMENTS.md` §9 (FEAT-10) · `plans/phase-2/USER-STORIES.md` §2.2 · `plans/phase-3/TECHNICAL-SPEC.md` §3.3–§3.5 · `plans/phase-5/VERIFICATION-REPORT.md` §2.2

> The **requirement file for this unit**. This unit has **no screen of its own** — it is
> the set of modules every other unit reads its content from. **No implemented code
> changes.**

## Pages owned

**None.** This unit is cross-cutting: it supplies content to every other unit.

| Consumer | What it takes |
|---|---|
| `FEAT-01` Landing | `ACADEMY_NAME`, `ACADEMY_IDENTITY`, `ACADEMY_TAGLINE`, `ACADEMY_MISSION`, `ACADEMY_VISION`, the metrics, the goals, the footer links, the social channels |
| `FEAT-02` Programmes | `PROGRAMS` (11), `COURSES` (25), `PROGRAM_CATEGORIES`, `PROGRAM_DETAILS` |
| `FEAT-03` Learning | `LESSONS` (51) |
| `FEAT-04` Authentication | `MOCK_USERS` (3), `COUNTRIES` (44) |
| `FEAT-06` E-shop | `PRODUCTS` (12), `REVIEWS` (12 + 2), `MOCK_ORDERS` (7) |
| `FEAT-07` Contact | `CONTACT_CHANNELS`, `SOCIAL_LINKS`, `FATAYAT_GHERAS`, `MAP_EMBED_URL` |
| `FEAT-08` Institutional | `ACADEMY_*`, `SUPERVISOR_*`, `PRIVACY_POLICY` |

## Requirements

| ID | Statement | Pri | Personas | Story | Status |
|---|---|---|---|---|---|
| REQ-067 | The academy's official social channels exist in exactly one module | P0 | P1, P2 | US-X-012 | Approved |
| REQ-068 | The programme, course and lesson catalogue is served from in-repository data modules | P0 | P1, P2 | US-P1-006 | Approved |
| REQ-069 | All content data is reachable from a rendered surface | P1 | P1, P2 | — | **Deferred** (`INT-022`) |

## Data owned

**None.** The catalogue and the copy are **content, not user data** — they stay in the
repository (`DEC-006`, rule D2 in `plans/phase-3/DATABASE-DESIGN.md`). This unit appears
in that document's §4 with **no** table row — correct.

The only **data** the pipeline *leads to* is the account-scoped material a user's
interaction creates (`lesson_progress`) — and those tables are owned by
FEAT-03, not here.

## Coverage

| Check | State |
|---|---|
| Every requirement maps to ≥1 story | ⚠️ 2 of 3 — `REQ-069` is `Deferred` with an explicit deferral, which the template allows |
| Every story maps to a consumer unit | ✅ 1/1 — `US-X-012` is verified on `/contact-us` and the footer |
| Uncovered consumers | none — all 8 consuming units draw from this pipeline |
| Database tables owned | none — correct for content |

## Cross-feature awareness

| This unit | Touches | The sibling stories it must stay consistent with |
|---|---|---|
| `US-X-012` (the community channels) | **FEAT-07 Contact** | `US-P1-025` — the same links are rendered by the contact page |
| `US-X-012` (the single source of URLs) | **FEAT-01 Landing** | `US-X-001` — the footer renders the same channel list, with 5 channels instead of 4 |
| `US-X-012` (one source for official content) | **FEAT-08 Institutional**, **FEAT-09 Theming** | `US-P1-028`, `US-P1-030`, `US-X-013` — the same discipline, applied to copy and to tokens |

**Inbound:** every unit draws its content from here.

## Where to read next

- `SPECIFICATION.md` — the technical specification
- `USER-STORIES.md` — this unit's story plus the awareness table
- `DESIGN.md` — the UI/UX design — the rendering rules for official content
- `../../phase-1/REQUIREMENTS.md` §9 · `../../phase-2/USER-STORIES.md` §2.5.1 · `../../phase-5/VERIFICATION-REPORT.md` §2.2
