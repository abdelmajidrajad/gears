# FEAT-03 — Learning (course watch & video)

**Unit:** `FEAT-03` · **Directory:** `plans/requirements/FEAT-03-learning/`
**Pages owned:** 1 · **Requirements:** 8 · **Stories:** 9 · **Layer:** `FE` (frontend, as built) + `BE` (1 requirement)

> The **requirement file for this unit**. This unit owns the **capability** of learning:
> playing a lesson, listing a course's lessons, and recording where the learner stopped.
> **There is no access rule** — `DEC-008` removed it, so `REQ-074` and `US-P1-031` are
> void. **No implemented code changes.**

## Pages owned

| Address | Route file | Renders | Rendering |
|---|---|---|---|
| `/programs/[programSlug]/[courseSlug]` | `src/app/programs/[programSlug]/[courseSlug]/page.tsx` | `src/features/programs/pages/WatchPage.tsx` | **async server** → `<Suspense>` → client |

Reached from `FEAT-02`'s course cards. This unit owns the page and the learning
behaviour; it does **not** own the catalogue.

## Requirements

| ID | Statement | Layer | Pri | Personas | Story | Status |
|---|---|---|---|---|---|---|
| REQ-014 | A course watch page plays the lesson's video from its MP4, HLS or YouTube source | FE | P0 | P1, P2 | US-P1-010, US-P2-001 | Approved |
| REQ-015 | The watch page lists the course's lessons with title, duration, thumbnail and watch progress | FE | P0 | P1, P2 | US-P1-011 | Approved |
| REQ-016 | The watch position of a lesson is persisted in the browser and restored on return | FE | P0 | P1, P2 | US-P2-002 | Approved |
| REQ-017 | Every lesson in the catalogue is playable; the playlist shows no lock state | FE + `DEC-008` | P0 | P1, P2 | US-P1-012 | Approved |
| REQ-018 | A lesson thumbnail is captured once and cached for reuse | FE | P2 | P1, P2 | US-X-006 | Approved |
| REQ-019 | Course watch pages publish per-course title and description metadata | FE | P1 | P1, P2 | US-X-005 | Approved |
| REQ-020 | The lesson list renders only the items near the viewport | FE | P2 | P1, P2 | US-X-007 | Approved |
| REQ-076 | Watch progress is stored **server-side against the account** and restored on any device the student signs in from | **BE** | P0 | P2 | US-P2-016 | **Planned** |

## Data owned

| Table | What it holds | Requirement | Story |
|---|---|---|---|
| `lesson_progress` | `(user_id, lesson_id)` → `position_sec`, `duration_sec`, `watched` — **upserted, never appended** | `REQ-076` | `US-P2-016` |

**This unit owns exactly one table.** There is **no** `enrollments` table and **no** access
rule — `DEC-008` removed both. The full schema is in `../../phase-3/DATABASE-DESIGN.md`.

## Coverage

| Check | State |
|---|---|
| Every requirement maps to ≥1 story | ✅ 8/8 |
| Every story maps to a page this unit owns | ✅ 9/9 — all on the watch page |
| Uncovered pages | none |
| Orphan stories | none |
| Database tables owned | ✅ 1 — `lesson_progress` |

## Cross-feature awareness

| This unit | Touches | The sibling stories it must stay consistent with |
|---|---|---|
| `US-P1-010`, `US-P2-001` (playback) | **FEAT-02 Programmes** | `US-P1-008` — the course arrives from the programme detail page |
| `US-P1-011` (the lesson list) | **FEAT-02**, **FEAT-09** | `US-P1-008`, `US-X-013` — the playlist uses the shared tokens |
| `US-P1-012` (every lesson plays) | **FEAT-04** | `US-P1-013` — a visitor may create an account, but it is **not** needed to watch |
| `US-P2-002`, `US-P2-016` (progress) | **FEAT-05 Profile** | `US-P2-007` — the dashboard's progress percentage is derived from what this unit records |
| `US-X-005` (metadata) | **FEAT-09**, **FEAT-11** | `US-X-013`, `US-X-019` — metadata and headers both apply to this route |
| `US-X-006` (thumbnail cache) | **FEAT-11** | `US-O-004` — the thumbnail fetch is the one outbound call that can fail in production |

**Inbound:** FEAT-02 sends course links here; FEAT-05 reads the progress recorded here;
FEAT-11 owns the store this unit writes to.

## Where to read next

- `SPECIFICATION.md` — the technical specification **plus the UML class diagram (§9), the
  sequence diagram (§10) and the Postgres ERD (§11)**
- `USER-STORIES.md` — this unit's 9 stories plus the awareness table
- `DESIGN.md` — the UI/UX design
- `../../phase-3/DATABASE-DESIGN.md` §3.3 — the table this unit owns
- `../../phase-1/REQUIREMENTS.md` §9 · `../../phase-2/USER-STORIES.md` §2.5.1 · `../../phase-5/VERIFICATION-REPORT.md` §2.2
