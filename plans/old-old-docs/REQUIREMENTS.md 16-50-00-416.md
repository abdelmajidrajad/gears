# FEAT-08 — Institutional & legal content

**Unit:** `FEAT-08` · **Directory:** `plans/requirements/FEAT-08-institutional/`
**Pages owned:** 3 · **Requirements:** 4 · **Stories:** 3 · **Layer:** `FE` (frontend, as built)
**Derived from:** `plans/phase-1/REQUIREMENTS.md` §9 (FEAT-08) · `plans/phase-2/USER-STORIES.md` §2.2 · `plans/phase-3/TECHNICAL-SPEC.md` §3.3 · `plans/phase-5/VERIFICATION-REPORT.md` §2.2

> The **requirement file for this unit**. These three pages exist to publish the
> academy's **official statements** — its story, its legal notice and its leadership.
> **No implemented code changes.**

## Pages owned

| Address | Route file | Renders | Rendering |
|---|---|---|---|
| `/about-us` | `src/app/about-us/page.tsx` | `src/features/about/pages/AboutPage.tsx` | server shell → client; `metadata.description` = `ACADEMY_VISION` |
| `/privacy-policy` | `src/app/privacy-policy/page.tsx` | `src/features/privacy/pages/PrivacyPolicyPage.tsx` | server shell → client; `metadata` + `robots: index/follow` |
| `/supervisor` | `src/app/supervisor/page.tsx` | `src/features/supervisor/pages/SupervisorPage.tsx` | server shell → client; static `metadata` |

## Requirements

| ID | Statement | Pri | Personas | Story | Status |
|---|---|---|---|---|---|
| REQ-058 | `/about-us` tells the academy's founding story and publishes the seven official goals | P0 | P1, P2 | US-P1-028 | Approved |
| REQ-059 | `/privacy-policy` publishes the privacy policy with a navigable table of contents | P0 | P1, P2 | US-P1-029 | Approved |
| REQ-060 | `/supervisor` publishes the general supervisor's biography from the single-source module | P0 | P1, P2 | US-P1-030 | Approved |
| REQ-061 | The academy's official identity, mission, vision and supervisor strings exist in exactly one module | P0 | P1, P2 | US-X-013 (owned by FEAT-09) | Approved |

## Data owned

**None.** These pages read the content pipeline (`src/lib/academy.ts`,
`privacy/data/privacyPolicy.ts`) and store nothing. They appear in
`plans/phase-3/DATABASE-DESIGN.md` §4 with **no** table row — correct.

**One exception to watch:** the privacy policy must describe the real stores once the
backend exists. `REQ-082` (account export and deletion, owned by FEAT-05) gives the
student a right the policy currently only asserts.

## Coverage

| Check | State |
|---|---|
| Every requirement maps to ≥1 story | ✅ 4/4 |
| Every story maps to a page this unit owns | ✅ 3/3 |
| Uncovered pages | none |
| Orphan stories | none — `US-X-013` is owned by FEAT-09 and referenced here |
| Database tables owned | none — correct for a static surface |

## Cross-feature awareness

| This unit | Touches | The sibling stories it must stay consistent with |
|---|---|---|
| `US-P1-028` (the seven goals) | **FEAT-01 Landing** | `US-P1-003` — the same goals are rendered on `/`; they must be word-for-word identical |
| `US-P1-028`, `US-P1-030` (official strings) | **FEAT-10 Content pipeline** | `US-X-012` — one source for the official strings |
| `US-P1-029` (the privacy policy) | **FEAT-07 Contact** | `US-P1-033` — the consent gate must link to this policy, and both must name the same address |
| `US-P1-029` (the privacy policy) | **FEAT-05 Profile**, **FEAT-11** | `US-P2-020` (export and delete), `US-O-002` (secrets) — once data is really stored, the policy must describe the real stores |
| `US-P1-030` (the supervisor) | **FEAT-09** | `US-X-013` — the page must render in all four theme combinations |

**Inbound:** FEAT-01 renders the same identity and goals; FEAT-10 owns the strings this
unit renders.

## Where to read next

- `SPECIFICATION.md` — the technical specification
- `USER-STORIES.md` — this unit's 3 stories plus the awareness table
- `DESIGN.md` — the UI/UX design
- `../../phase-1/REQUIREMENTS.md` §9 · `../../phase-2/USER-STORIES.md` §2.5.1 · `../../phase-5/VERIFICATION-REPORT.md` §2.2
