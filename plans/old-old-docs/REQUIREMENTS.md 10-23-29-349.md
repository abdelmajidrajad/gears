# FEAT-08 — Institutional & legal content

**Unit:** `FEAT-08` · **Directory:** `plans/requirements/FEAT-08-institutional/`
**Pages owned:** 3 · **Requirements:** 4 · **Stories:** 3 · **Layer:** `FE` (frontend, as built)

> This is the **requirement file for this unit**. The catalogue rows below mirror
> `plans/phase-1/REQUIREMENTS.md` §9 (FEAT-08), which stays authoritative for the
> global ID set.

## Pages owned

| Address | Route file | Renders | Rendering |
|---|---|---|---|
| `/about-us` | `src/app/about-us/page.tsx` | `src/features/about/pages/AboutPage.tsx` | server shell → client; `metadata` description = `ACADEMY_VISION` |
| `/privacy-policy` | `src/app/privacy-policy/page.tsx` | `src/features/privacy/pages/PrivacyPolicyPage.tsx` | server shell → client; `metadata` + `robots: index/follow` |
| `/supervisor` | `src/app/supervisor/page.tsx` | `src/features/supervisor/pages/SupervisorPage.tsx` | server shell → client; static `metadata` |

These three pages are one unit because they share one job: publish the academy's
**official statements** — its story, its legal notice, and its leadership — and all of
them read the same two single-source modules.

## Requirements

| ID | Statement | Pri | Personas | Story | Status |
|---|---|---|---|---|---|
| REQ-058 | `/about-us` tells the academy's founding story and publishes the seven official goals | P0 | P1, P2 | US-P1-028 | Approved |
| REQ-059 | `/privacy-policy` publishes the privacy policy with a navigable table of contents | P0 | P1, P2 | US-P1-029 | Approved |
| REQ-060 | `/supervisor` publishes the general supervisor's biography from the single-source module | P0 | P1, P2 | US-P1-030 | Approved |
| REQ-061 | The academy's official identity, mission, vision and supervisor strings exist in exactly one module | P0 | P1, P2 | US-X-013 (owned by FEAT-09) | Approved |

## Coverage

| Check | State |
|---|---|
| Every requirement maps to ≥1 story | ✅ 4/4 |
| Every story maps to a page this unit owns | ✅ 3/3 |
| Uncovered pages | none — all three pages are covered |
| Orphan stories | none — `US-X-013` is owned by FEAT-09 and referenced here |

## Sibling units

| Unit | Relationship | Where it shows up here |
|---|---|---|
| `FEAT-10` Content pipeline | **Owns the single-source modules** this unit reads | `REQ-061` (`US-X-013`) |
| `FEAT-01` Landing | **Publishes the same seven goals** — they must be identical | `REQ-058` ↔ `US-P1-003` |
| `FEAT-07` Contact | **Shares the academy's contact address** — currently contradictory | `INT-028` |
| `FEAT-09` Theming | Supplies the tokens and both theme axes | `US-X-013` |
| `FEAT-11` Platform | Will govern the privacy policy's accuracy once data is really stored | `REQ-082` (FEAT-05) |

## Where to read next

- `SPECIFICATION.md` — the technical specification for this unit
- `USER-STORIES.md` — this unit's 3 stories plus the cross-feature awareness table
- `../../phase-1/REQUIREMENTS.md` §9 — the catalogue rows
- `../../phase-2/USER-STORIES.md` §2.5.1 — the global story index and traceability matrix
- `../../phase-5/VERIFICATION-REPORT.md` §2 — the conformance matrix for this unit
