# FEAT-11 — Platform, security & data (the backend)

**Unit:** `FEAT-11` · **Directory:** `plans/requirements/FEAT-11-platform-backend/`
**Pages owned:** 0 (cross-cutting) + the operator surface (`INT-029`) · **Requirements:** 7 · **Stories:** 6 · **Layer:** `BE` (server — all `Planned`)

> This is the **requirement file for this unit**. It is the **only** unit whose content
> does not exist in the repository yet: there is no server, no API, no session backend
> and no database. Everything below is specified by this plan and must be built.

## Pages owned

**None today.** The operator surface — a route group for viewing orders and advancing
their status — is scoped by `INT-029` and is not yet designed.

## Requirements

| ID | Statement | Pri | Personas | Story | Status |
|---|---|---|---|---|---|
| REQ-079 | Security headers (CSP, HSTS, `X-Frame-Options`, `Referrer-Policy`) are applied to every response via middleware | P0 | P1, P2 | US-X-019 | **Planned** |
| REQ-080 | Secrets are supplied by environment configuration that is never committed; `.gitignore` gains an `.env*` rule and the tracked key is rotated | P0 | operator | US-O-002 | **Planned** |
| REQ-083 | Every state-changing request is protected against CSRF | P0 | P1, P2 | US-X-019 | **Planned** |
| REQ-084 | Every request is validated and authorised **on the server**; client-side validation remains a convenience, never the gate | P0 | P1, P2 | US-X-017 | **Planned** |
| REQ-085 | The database has scheduled backups and a documented, tested restore procedure | P1 | operator | US-O-003 | **Planned** |
| REQ-086 | Server errors are captured by an error-monitoring service with alerting; the route-level boundary (`error.tsx`) renders a designed fallback | P1 | P1, P2 | US-O-004 | **Planned** |
| REQ-087 | An **operator** can view placed orders and advance a status (`pending → processing → shipped → delivered`), and the buyer sees the current status | P1 | operator | US-O-001 | **Planned** |

**The other 11 backend requirements belong to the units that own their capability** —
`REQ-070`…`073` to FEAT-04, `REQ-074`/`076` to FEAT-03, `REQ-075`/`078`/`081` to
FEAT-06, `REQ-077` to FEAT-07, `REQ-082` to FEAT-05. **This unit builds the mechanism
that enforces all of them.**

## Coverage

| Check | State |
|---|---|
| Every requirement maps to ≥1 story | ✅ 7/7 |
| Every story maps to a surface this unit owns | ✅ 6/6 — the operator surface plus every response in the product |
| Uncovered pages | the operator surface, pending `INT-029` |
| Orphan stories | none |

## Sibling units

| Unit | Relationship | Where it shows up here |
|---|---|---|
| **Every other unit** | **Consumes** this unit's server layer | `REQ-084`, `REQ-079`, `REQ-083` apply to every request |
| `FEAT-04` Authentication | Supplies the session this unit authorises from | `REQ-070` → `US-X-015` |
| `FEAT-03` Learning | Supplies the entitlement this unit enforces | `REQ-074` → `US-X-017` |
| `FEAT-06` E-shop | Supplies the orders the operator advances | `REQ-087` → `US-O-001` |
| `FEAT-09` Theming | The `ThemeScript` inline script must be whitelisted by the CSP | `REQ-079` |

## Where to read next

- `SPECIFICATION.md` — the technical specification for this unit
- `USER-STORIES.md` — this unit's 6 stories plus the cross-feature awareness table
- `../../phase-3/TECHNICAL-SPEC.md` §3.1.6 — the backend approach evaluation (`DEC-007`)
- `../../phase-1/REQUIREMENTS.md` §9 (FEAT-11) — the full catalogue of all 18 backend requirements
- `../../phase-5/VERIFICATION-REPORT.md` §2.3 — the backend conformance block
