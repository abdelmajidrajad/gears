# FEAT-05 — Student profile

**Unit:** `FEAT-05` · **Directory:** `plans/requirements/FEAT-05-profile/`
**Pages owned:** 1 · **Requirements:** 10 · **Stories:** 11 · **Layer:** `FE` (frontend, as built) + `BE` (1 requirement)
**Derived from:** `plans/phase-1/REQUIREMENTS.md` §9 (FEAT-05) · `plans/phase-2/USER-STORIES.md` §2.2 · `plans/phase-3/TECHNICAL-SPEC.md` §3.3 · `plans/phase-3/DATABASE-DESIGN.md` §3.1, §5, §6 · `plans/phase-5/VERIFICATION-REPORT.md` §2.2–§2.3

> The **requirement file for this unit**. This unit **owns no table** — it *reads* four
> tables owned by other units, and it governs their **data lifecycle** on the user's
> behalf (`REQ-082`). **No implemented code changes.**

## Pages owned

| Address | Route file | Renders | Rendering |
|---|---|---|---|
| `/profile` | `src/app/profile/page.tsx` | `src/features/profile/pages/ProfilePage.tsx` | server → `<Suspense>` → client |

Query parameters: `?tab=` (one of five tabs), `?variant=` (one of six mock data
shapes), `?mockFail=1` (force the error state).

## Requirements

| ID | Statement | Layer | Pri | Personas | Story | Status |
|---|---|---|---|---|---|---|
| REQ-034 | `/profile` shows the student's identity card and four quick statistics | FE | P0 | P2 | US-P2-006 | Approved |
| REQ-035 | `/profile` shows the current course with progress, attendance and the next milestone | FE | P0 | P2 | US-P2-007 | Approved |
| REQ-036 | `/profile` lists the courses the student has started and the courses they have finished, each with progress | FE | P0 | P2 | US-P2-008 | Approved |
| REQ-037 | `/profile` shows certificates with preview and download | FE | P1 | P2 | US-P2-009 | Approved |
| REQ-038 | `/profile` shows a course wishlist whose items can be removed, and a removal is rolled back if persistence fails | FE | P0 | P2 | US-P2-010 | Approved |
| REQ-039 | `/profile` shows the order history | FE | P1 | P2 | US-P2-011 | Approved |
| REQ-040 | `/profile` has five tabs, addressable by `?tab=`, with correct tab/panel ARIA wiring | FE | P0 | P2 | US-P2-012 | Approved |
| REQ-041 | `/profile` shows loading, error and retry states for its data | FE | P0 | P2 | US-P2-012 | Approved |
| REQ-042 | The profile's data is bound to the signed-in user | **BE** | P0 | P2 | US-P2-017, US-P2-018 | **Planned** |
| REQ-082 | A user can export their personal data and delete their account, which removes or anonymises their record | **BE** | P1 | P2 | US-P2-020 | **Planned** |

## Data owned

**This unit owns no table.** It **reads** four tables and **governs** their lifecycle:

| Table | Owner | What this unit does with it |
|---|---|---|
| `users` | FEAT-04 | reads the identity card and the profile fields; writes them on edit (`REQ-042`); **anonymises** them on delete (`REQ-082`) |
| `lesson_progress` | FEAT-03 | derives the current course, the progress percentage and the completed list (`REQ-035`, `REQ-036`) |
| `orders` + `order_items` | FEAT-06 | reads the order history (`REQ-039`) |
| `lesson_progress` | FEAT-03 | reads the started and completed lists (`REQ-036`) |

`REQ-082` is the one requirement in the plan that **spans four tables**: the export
returns exactly the principal's PII and nothing else, and the delete anonymises rather
than erases (D10). Definitions: `plans/phase-3/DATABASE-DESIGN.md` §3.1–§3.4 and §6.

## Coverage

| Check | State |
|---|---|
| Every requirement maps to ≥1 story | ✅ 10/10 |
| Every story maps to a page this unit owns | ✅ 11/11 |
| Uncovered pages | none |
| Orphan stories | none |
| Database tables owned | none — it **reads** 4 and governs their lifecycle |

## Cross-feature awareness

| This unit | Touches | The sibling stories it must stay consistent with |
|---|---|---|
| `US-P2-006` (identity card) | **FEAT-04**, **FEAT-10** | `US-P2-004` (the session), `US-X-012` (the official strings) |
| `US-P2-007` (current course) | **FEAT-03 Learning** | `US-P2-016` — the progress shown here must be the progress recorded there |
| `US-P2-008` (enrolled + completed) | **FEAT-03** | `US-P2-002`, `US-P2-016` — "completed" must be derived, not hard-coded |
| `US-P2-009` (certificates) | — | the certificate file is `public/profile/sample-certificate.pdf` |
| `US-P2-010` (wishlist removal) | **FEAT-06 E-shop** | `US-P1-024` — the shop has a *product* wishlist; this is the *course* one. Same word, two stores |
| `US-P2-011` (order history) | **FEAT-06** | `US-P2-019`, `US-X-010` — the same order list, one source of truth |
| `US-P2-012` (tabs + states) | **FEAT-09** | `US-X-013` — the dashboard must render in all four theme combinations |
| `US-P2-017`, `US-P2-018` (own record, edits) | **FEAT-04**, **FEAT-11** | `US-P2-004` (the principal), `US-X-017` (server-side authorisation) |
| `US-P2-019` (orders persist) | **FEAT-06**, **FEAT-11** | `US-P2-014`, `US-O-001` |
| `US-P2-020` (export / delete) | **FEAT-04**, **FEAT-11** | `US-P2-015` (sign-out must happen too), `US-X-018` (the stored hash goes with the record) |

**Inbound:** FEAT-03 writes the progress this unit displays; FEAT-06 writes the orders
this unit lists; FEAT-04 writes the principal this unit must bind to.

## Where to read next

- `SPECIFICATION.md` — the technical specification
- `USER-STORIES.md` — this unit's 11 stories plus the awareness table
- `DESIGN.md` — the UI/UX design
- `../../phase-3/DATABASE-DESIGN.md` §3.1–§3.4, §6 — the four tables this unit reads
- `../../phase-1/REQUIREMENTS.md` §9 · `../../phase-2/USER-STORIES.md` §2.5.1 · `../../phase-5/VERIFICATION-REPORT.md` §2.2
