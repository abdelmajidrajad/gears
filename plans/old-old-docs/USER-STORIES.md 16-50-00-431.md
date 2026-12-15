# FEAT-11 — Platform, security & data — user stories

**6 stories.** 2 cross-persona, 4 for the operator. **All `Planned`** — nothing in this
unit exists yet.
**Derived from:** `plans/phase-2/USER-STORIES.md` §2.2 · `plans/phase-1/REQUIREMENTS.md` §9 (FEAT-11)

```
US-X-017
Story:      As a user, I want every privileged action checked on the server, so that bypassing the interface does not bypass the rules.
Rules:      1 capability per story
Acceptance: Given a request for a privileged resource, When it is sent directly — without the interface — Then the server still refuses it unless the principal is entitled; client-side gating alone never grants access. For a visitor and for a signed-in student the outcome is the same. (Needs FEAT-11.)
Links:      REQ-084 · FEAT-11 · 🔧 tests/e2e/security/serverAuthorisation.spec.ts › refuses unauthorised direct requests
Priority:   P0 must-ship
Status:     Planned
```

```
US-X-019
Story:      As a user, I want the platform's standard protections in place, so that the site is not trivially attackable.
Rules:      1 capability per story
Acceptance: Given any response, When its headers are read, Then the security headers are present; and given a state-changing request without the session's proof, When it is sent, Then it is refused as cross-site. For a visitor and for a signed-in student the outcome is the same. (Needs FEAT-11.)
Links:      REQ-079, REQ-083 · FEAT-11 · 🔧 tests/e2e/security/headersAndCsrf.spec.ts › applies the headers and refuses cross-site writes
Priority:   P0 must-ship
Status:     Planned
```

```
US-O-001
Story:      As an operator, I want to see new orders and advance their status, so that buyers receive what they paid for.
Rules:      1 capability per story
Acceptance: Given orders exist, When I open the operator surface, Then I can list them and advance a status from pending through processing and shipped to delivered; and the buyer's tracking view then shows the new status. (Needs FEAT-11.)
Links:      REQ-087 · FEAT-06, FEAT-11 · 🔧 tests/e2e/admin/orderFulfilment.spec.ts › advances an order status and the buyer sees it
Priority:   P1 should-ship
Status:     Planned
```

```
US-O-002
Story:      As an operator, I want secrets to live in configuration that is never committed, so that credentials do not leak through the repository.
Rules:      1 capability per story
Acceptance: Given the platform needs a secret, When the repository is inspected, Then no secret file is tracked — an `.env*` rule ignores it — and every secret is supplied by the environment. (Needs FEAT-11; also rotates the tracked key — INT-011.)
Links:      REQ-080 · FEAT-11 · 🔧 tests/unit/config/secrets.test.tsx › loads secrets from the environment only
Priority:   P0 must-ship
Status:     Planned
```

```
US-O-003
Story:      As an operator, I want the data backed up on a schedule and restorable, so that a failure does not lose students' records.
Rules:      1 capability per story
Acceptance: Given the database holds account, progress and order data, When a backup runs on its schedule, Then a restore procedure has been executed at least once and reproduced the data. (Needs FEAT-11.)
Links:      REQ-085 · FEAT-11 · manual:<reason> — a restore is exercised against a real backup; it cannot be asserted from an automated unit test
Priority:   P1 should-ship
Status:     Planned
```

```
US-O-004
Story:      As an operator, I want server errors captured and alerted, so that I learn about a failure before a student reports it.
Rules:      1 capability per story
Acceptance: Given the server raises an error, When it is handled, Then it is captured by the monitoring service with enough context to diagnose, and an alert reaches the operator. (Needs FEAT-11 and a provider decision — INT-009.)
Links:      REQ-086 · FEAT-11 · 🔧 tests/e2e/security/errorCapture.spec.ts › captures a handled server error
Priority:   P1 should-ship
Status:     Planned
```

## Cross-feature awareness

This unit is the **platform under every other unit**. Its two cross-persona stories are
the guarantee that the browser is not trusted; its four operator stories are what makes
the platform operable.

| This unit's story | Touches | The sibling story it must stay consistent with |
|---|---|---|
| `US-X-017` (server-side authorisation) | **FEAT-03**, **FEAT-04**, **FEAT-05** | `US-X-015` (the session it authorises from), `US-P2-017` (the record it returns) |
| `US-X-019` (headers + CSRF) | **Every unit** | `US-X-008` (the auth forms post through it), `US-P2-013` (the checkout posts through it) |
| `US-O-001` (order fulfilment) | **FEAT-06** | `US-P2-014` (the confirmation), `US-P2-019` (the persisted order), `US-X-010` (the tracking view) |
| `US-O-002` (secrets) | **FEAT-04**, **FEAT-07** | `US-X-018` (the hash salt and pepper), `US-P1-033` (the e-mail provider key) |
| `US-O-003` (backups) | **FEAT-03**, **FEAT-05**, **FEAT-06**, **FEAT-07** | every `Planned` requirement that stores data depends on this |
| `US-O-004` (error capture) | **FEAT-09 Theming** | `US-X-013` — the CSP must not break the inline `ThemeScript`; the monitoring service must tolerate it |

**Inbound:** every unit's `Planned` requirement depends on this one being built first.
FEAT-11 is the **critical path** for the whole backend half of the plan.

## Coverage

| REQ | Story | Test | Tables |
|---|---|---|---|
| REQ-079 | US-X-019 | 🔧 e2e headersAndCsrf | — (middleware) |
| REQ-080 | US-O-002 | 🔧 secrets | — (environment) |
| REQ-083 | US-X-019 | 🔧 e2e headersAndCsrf | `sessions` (the CSRF token) |
| REQ-084 | US-X-017 | 🔧 e2e serverAuthorisation | all five |
| REQ-085 | US-O-003 | manual:<reason> | all five |
| REQ-086 | US-O-004 | 🔧 e2e errorCapture | — |
| REQ-087 | US-O-001 | 🔧 e2e orderFulfilment | `orders` |

**Database tables touched:** this unit **owns none** — it enforces the six tables its
sibling units own. The schema is in `plans/phase-3/DATABASE-DESIGN.md` §3, and the
per-requirement data-ownership map is in §4.

## Open questions

`INT-005` — the remaining providers (database host, e-mail provider, session lifetime);
the approach itself is **decided** (`DEC-007`, `DEC-009`, `DEC-010`) · `INT-004` — whether
payment exists at all · `INT-009` — the error-monitoring provider · `INT-029` — the
operator surface's route, role check and fields · `INT-011` — rotating the tracked key
and adding the `.env*` gitignore rule · `INT-016` — declaring `zod` before the backend
reuses its rules · `INT-008` — the unversioned `localStorage` migration.
