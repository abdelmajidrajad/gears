# FEAT-05 — Student profile — user stories

**11 stories.** All for persona 2 (the signed-in student) — this surface is the persona-2
promise. 7 `Implemented` (frontend as built) · 4 `Planned` (need the backend).
**Derived from:** `plans/phase-2/USER-STORIES.md` §2.2 · `plans/phase-1/REQUIREMENTS.md` §9

```
US-P2-006
Story:      As a signed-in student, I want to see who I am and how I am doing, so that I can judge my progress at a glance.
Rules:      1 capability per story
Acceptance: Given I am on /profile, When the learning tab has rendered, Then the identity card and the four quick statistics — enrolled, completed, certificates, wishlist — are shown.
Links:      REQ-034 · FEAT-05 · 🔧 tests/unit/features/profile/profilePage.test.tsx › renders the identity card and the quick statistics
Priority:   P0 must-ship
Status:     Implemented
```

```
US-P2-007
Story:      As a signed-in student, I want to see the course I am in the middle of, so that I can pick it up again.
Rules:      1 capability per story
Acceptance: Given I am on /profile, When the learning tab has rendered, Then the current course is shown with its progress percentage, its attendance percentage and the next milestone.
Links:      REQ-035 · FEAT-05 · 🔧 tests/unit/features/profile/profilePage.test.tsx › renders the current course with progress and milestone
Priority:   P0 must-ship
Status:     Implemented
```

```
US-P2-008
Story:      As a signed-in student, I want to see the courses I am enrolled in and the ones I have finished, so that I know where I stand.
Rules:      1 capability per story
Acceptance: Given I am on /profile, When the learning tab has rendered, Then the enrolled courses are listed with their progress, and the completed courses are listed with their completion date.
Links:      REQ-036 · FEAT-05 · 🔧 tests/unit/features/profile/profilePage.test.tsx › renders the enrolled and completed course lists
Priority:   P0 must-ship
Status:     Implemented
```

```
US-P2-009
Story:      As a signed-in student, I want to reach my certificates, so that I can share or keep them.
Rules:      1 capability per story
Acceptance: Given I am on the certificates tab, When I choose a certificate, Then it can be previewed or downloaded from the stored file.
Links:      REQ-037 · FEAT-05 · 🔧 tests/unit/features/profile/certificateActions.test.tsx › previews and downloads a certificate
Priority:   P1 should-ship
Status:     Implemented
```

```
US-P2-010
Story:      As a signed-in student, I want to drop a course from my wishlist, so that my list reflects my real intentions.
Rules:      1 capability per story
Acceptance: Given a wishlist item is shown, When I remove it, Then it disappears; and if the change cannot be stored, Then the item is put back and the failure is reported.
Links:      REQ-038 · FEAT-05 · 🔧 tests/unit/features/profile/useProfileData.test.tsx › rolls the wishlist removal back when persistence fails
Priority:   P0 must-ship
Status:     Implemented
```

```
US-P2-011
Story:      As a signed-in student, I want to see my orders, so that I can follow what I have bought.
Rules:      1 capability per story
Acceptance: Given I am on the orders tab, When it has rendered, Then the orders are listed with their number, date, total and status.
Links:      REQ-039 · FEAT-05 · 🔧 tests/unit/features/profile/ordersTab.test.tsx › lists the orders with their status
Priority:   P1 should-ship
Status:     Implemented
```

```
US-P2-012
Story:      As a signed-in student, I want the dashboard to be navigable by tab and by keyboard, so that I can move around it without a mouse.
Rules:      1 capability per story
Acceptance: Given I am on /profile, When I activate a tab, Then the matching panel is shown and is associated with its tab; and while the data is loading, a skeleton is shown, and if loading fails, an error with a retry action is shown.
Links:      REQ-040, REQ-041 · FEAT-05 · 🔧 tests/unit/features/profile/profilePage.test.tsx › wires the tabs and renders the loading and error states
Priority:   P0 must-ship
Status:     Implemented
```

```
US-P2-017
Story:      As a signed-in student, I want the dashboard to show my own record, so that "لوحتي" is mine and not a sample.
Rules:      1 capability per story
Acceptance: Given I am signed in, When I open /profile, Then the identity card, statistics and lists describe my account — and a different signed-in student sees their own. (Needs FEAT-11 — today everyone sees a fixed mock student.)
Links:      REQ-042 · FEAT-05, FEAT-11 · 🔧 tests/e2e/profile/ownData.spec.ts › renders the signed-in student's own record
Priority:   P0 must-ship
Status:     Planned
```

```
US-P2-018
Story:      As a signed-in student, I want my profile edits to be saved, so that the academy's record of me stays correct.
Rules:      1 capability per story
Acceptance: Given I edit a profile field, When I save, Then the change is persisted server-side and still shown after a reload. (Needs FEAT-11 — the edit modal does not persist today.)
Links:      REQ-042 · FEAT-05, FEAT-11 · 🔧 tests/e2e/profile/editPersist.spec.ts › persists a profile edit
Priority:   P1 should-ship
Status:     Planned
```

```
US-P2-019
Story:      As a signed-in student, I want my order history to survive a reload and follow my account, so that I can always check what I bought.
Rules:      1 capability per story
Acceptance: Given I placed an order, When I reload or sign in on another device, Then the order is still listed with its items, total and status. (Needs FEAT-11 — orders are in component state today and vanish on reload.)
Links:      REQ-052, REQ-075 · FEAT-05, FEAT-06, FEAT-11 · 🔧 tests/e2e/eshop/orderPersistence.spec.ts › persists orders across reloads and devices
Priority:   P0 must-ship
Status:     Planned
```

```
US-P2-020
Story:      As a signed-in student, I want to export or delete my account, so that I stay in control of my data.
Rules:      1 capability per story
Acceptance: Given I request a data export, When it is prepared, Then I receive my personal data; and when I delete my account, Then my record is removed or anonymised and I am signed out. (Needs FEAT-11.)
Links:      REQ-082 · FEAT-05, FEAT-11 · 🔧 tests/e2e/profile/accountData.spec.ts › exports and deletes the account
Priority:   P1 should-ship
Status:     Planned
```

## Cross-feature awareness

This surface is where three sibling units' data converges — and where the persona model
is either honoured or broken.

| This unit's story | Touches | The sibling story it must stay consistent with |
|---|---|---|
| `US-P2-006` (identity card) | **FEAT-04 Authentication**, **FEAT-10 Content** | `US-P2-004` (the session), `US-X-012` (the academy's identity strings) |
| `US-P2-007` (current course) | **FEAT-03 Learning** | `US-P2-016` — the progress shown here must be the progress recorded there |
| `US-P2-008` (enrolled + completed) | **FEAT-03 Learning** | `US-P2-002`, `US-P2-016` — "completed" must be derived, not hard-coded |
| `US-P2-009` (certificates) | — | the certificate file is `public/profile/sample-certificate.pdf` |
| `US-P2-010` (wishlist removal) | **FEAT-06 E-shop** | `US-P1-024` — the shop has a *product* wishlist; this is the *course* one. Same word, two stores — `INT-022` |
| `US-P2-011` (order history) | **FEAT-06 E-shop** | `US-P2-019`, `US-X-010` — the same order list, one source of truth |
| `US-P2-012` (tabs + states) | **FEAT-09 Theming** | `US-X-013` — the dashboard must render in all four theme combinations |
| `US-P2-017`, `US-P2-018` (own record, edits) | **FEAT-04**, **FEAT-11** | `US-P2-004` (the principal), `US-X-017` (server-side authorisation) |
| `US-P2-019` (orders persist) | **FEAT-06**, **FEAT-11** | `US-P2-014` (the confirmation), `US-O-001` (the operator who advances the status) |
| `US-P2-020` (export / delete) | **FEAT-04**, **FEAT-11** | `US-P2-015` (sign-out must happen too), `US-X-018` (the stored hash goes with the record) |

**Inbound:** FEAT-03 writes the progress this unit displays; FEAT-06 writes the orders
this unit lists; FEAT-04 writes the principal this unit must bind to.

## Coverage

| REQ | Story | Test | Tables read |
|---|---|---|---|
| REQ-034 | US-P2-006 | 🔧 profilePage | `users` |
| REQ-035 | US-P2-007 | 🔧 profilePage | `lesson_progress` |
| REQ-036 | US-P2-008 | 🔧 profilePage | `lesson_progress` |
| REQ-037 | US-P2-009 | 🔧 certificateActions | — (a static file) |
| REQ-038 | US-P2-010 | 🔧 useProfileData | — (the wishlist is a client list until `REQ-081` merges it) |
| REQ-039 | US-P2-011 | 🔧 ordersTab | `orders` |
| REQ-040, REQ-041 | US-P2-012 | 🔧 profilePage | — |
| REQ-042 | US-P2-017, US-P2-018 | 🔧 e2e ownData, editPersist | `users` |
| REQ-082 | US-P2-020 | 🔧 e2e accountData | `users`, `orders`, `enquiries`, `lesson_progress` |

**Database tables touched:** 4, all **owned by other units** — `users` (FEAT-04),
`lesson_progress` (FEAT-03), `orders` (FEAT-06), `enquiries` (FEAT-07). See
`plans/phase-3/DATABASE-DESIGN.md` §3.1–§3.4, §6.

## Open questions

`INT-006` — bind the dashboard to the session, or keep it a labelled demo ·
`INT-007` — orders that survive a reload · `INT-008` — account-scoped progress and
collections · `INT-011` — account export and deletion · `INT-029` — whether the demo
switches (`?variant=`, `?mockFail=1`) stay in a production route · `INT-025` — the
duplicated orders panel.
