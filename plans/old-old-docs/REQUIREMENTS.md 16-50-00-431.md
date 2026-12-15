# FEAT-11 — Platform, security & data (the backend)

**Unit:** `FEAT-11` · **Directory:** `plans/requirements/FEAT-11-platform-backend/`
**Pages owned:** 0 (cross-cutting) + the operator surface (`INT-029`) · **Requirements:** 7 · **Stories:** 6 · **Layer:** `BE` (server — **all `Planned`**)
**Derived from:** `plans/phase-1/REQUIREMENTS.md` §9 (FEAT-11) · `plans/phase-2/USER-STORIES.md` §2.2 · `plans/phase-3/TECHNICAL-SPEC.md` §3.1–§3.5 · `plans/phase-3/DATABASE-DESIGN.md` · `plans/phase-5/VERIFICATION-REPORT.md` §2.3

> The **requirement file for this unit**. **None of it exists yet.** This unit is the
> **separate Spring Boot application** (`gears-academy-api`, `DEC-007`, `DEC-010`) that
> the frontend depends on: the session, the enforcement, the security baseline, and the
> one surface the academy's staff need. It is **specified**, not built. **No implemented
> code changes — in this repo or in the API.**

## Pages owned

**None today.** The operator surface — a route group for viewing orders and advancing
their status — is scoped by `INT-029` and is not yet designed.

## Requirements

| ID | Statement | Layer | Pri | Personas | Story | Status |
|---|---|---|---|---|---|---|
| REQ-079 | Security headers (CSP, HSTS, `X-Frame-Options`, `Referrer-Policy`) are applied to every response via middleware | BE | P0 | P1, P2 | US-X-019 | **Planned** |
| REQ-080 | Secrets are supplied by environment configuration that is never committed; `.gitignore` gains an `.env*` rule and the tracked key is rotated | BE | P0 | operator | US-O-002 | **Planned** |
| REQ-083 | Every state-changing request is protected against CSRF | BE | P0 | P1, P2 | US-X-019 | **Planned** |
| REQ-084 | Every request is validated and authorised **on the server**; client-side validation remains a convenience, never the gate | BE | P0 | P1, P2 | US-X-017 | **Planned** |
| REQ-085 | The database has scheduled backups and a documented, tested restore procedure | BE | P1 | operator | US-O-003 | **Planned** |
| REQ-086 | Server errors are captured by an error-monitoring service with alerting; the route-level boundary (`error.tsx`) renders a designed fallback | BE | P1 | P1, P2 | US-O-004 | **Planned** |
| REQ-087 | An **operator** can view placed orders and advance a status (`pending → processing → shipped → delivered`), and the buyer sees the current status | BE | P1 | operator | US-O-001 | **Planned** |

**The other 11 backend requirements belong to the unit that owns the capability** — the
session, hashing, OTP delivery and rate limiting to **FEAT-04**; the progress store to
account-scoped progress to **FEAT-03**; order persistence, payment and cart merge to
**FEAT-06**; enquiry delivery to **FEAT-07**; account export and deletion to
**FEAT-05**. **This unit builds the mechanism that enforces all of them.**

## Data owned

**This unit owns no table.** It owns the **mechanism**, the **cross-cutting guarantees**
and the **error taxonomy**. The six tables are owned by their capability units:

| Table | Owner | Requirement |
|---|---|---|
| `users` | FEAT-04 | `REQ-021`, `REQ-071`, `REQ-082` |
| `sessions` | FEAT-04 | `REQ-030`, `REQ-032`, `REQ-070` |
| `lesson_progress` | FEAT-03 | `REQ-076` |
| `lesson_progress` | FEAT-03 | `REQ-076` |
| `orders` + `order_items` | FEAT-06 | `REQ-075`, `REQ-078` |
| `enquiries` | FEAT-07 | `REQ-077` |

Full schema: **`plans/phase-3/DATABASE-DESIGN.md`** — the schema, the per-requirement
data-ownership map, the migration off `localStorage`, retention and the security rules.

## Coverage

| Check | State |
|---|---|
| Every requirement maps to ≥1 story | ✅ 7/7 |
| Every story maps to a surface this unit owns | ✅ 6/6 — the operator surface plus every response in the product |
| Uncovered pages | the operator surface, pending `INT-029` |
| Orphan stories | none |
| Database tables owned | none — it owns the **mechanism** that enforces the six tables its siblings own |

## Cross-feature awareness

This unit is the **platform under every other unit**. Its two cross-persona stories are
the guarantee that the browser is not trusted; its four operator stories are what makes
the platform operable.

| This unit | Touches | The sibling stories it must stay consistent with |
|---|---|---|
| `US-X-017` (server-side authorisation) | **FEAT-03**, **FEAT-04**, **FEAT-05** | `US-X-015` (the session it authorises from), `US-P2-017` (the record it returns) |
| `US-X-019` (headers + CSRF) | **Every unit** | `US-X-008` (the auth forms post through it), `US-P2-013` (the checkout posts through it) |
| `US-O-001` (order fulfilment) | **FEAT-06** | `US-P2-014` (the confirmation), `US-P2-019` (the persisted order), `US-X-010` (the tracking view) |
| `US-O-002` (secrets) | **FEAT-04**, **FEAT-07** | `US-X-018` (the hash salt and pepper), `US-P1-033` (the e-mail provider key) |
| `US-O-003` (backups) | **FEAT-03**, **FEAT-05**, **FEAT-06**, **FEAT-07** | every `Planned` requirement that stores data depends on this |
| `US-O-004` (error capture) | **FEAT-09** | `US-X-013` — the CSP must not break the inline `ThemeScript`; the monitoring service must tolerate it |

**Inbound:** every unit's `Planned` requirement depends on this one being built first.
**FEAT-11 is the critical path** for the whole backend half of the plan.

## Where to read next

- `SPECIFICATION.md` — the technical specification
- `USER-STORIES.md` — this unit's 6 stories plus the awareness table
- `DESIGN.md` — the UI/UX design, including the operator surface
- `../../phase-3/DATABASE-DESIGN.md` — **the schema this unit's mechanism reads and writes**
- `../../phase-1/REQUIREMENTS.md` §9 · `../../phase-2/USER-STORIES.md` §2.5.1 · `../../phase-5/VERIFICATION-REPORT.md` §2.3
