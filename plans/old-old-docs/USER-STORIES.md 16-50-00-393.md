# FEAT-01 — Landing & marketing surfaces — user stories

**9 stories.** 5 for persona 1, 1 for persona 2, 3 cross-persona.
All `Implemented` — they describe behaviour that exists in the frontend today.
**Derived from:** `plans/phase-2/USER-STORIES.md` §2.2 · `plans/phase-1/REQUIREMENTS.md` §9

```
US-P1-001
Story:      As a visitor, I want the landing page to state who the academy is and what it stands for, so that I can decide whether it is for me.
Rules:      1 capability per story
Acceptance: Given I am on /, When the page has rendered, Then the academy's full name, tagline, mission and vision are shown, and they match the strings in src/lib/academy.ts exactly.
Links:      REQ-001 · FEAT-01 · 🔧 tests/unit/features/landing/landingCopy.test.tsx › renders the academy identity from the single-source module
Priority:   P0 must-ship
Status:     Implemented
```

```
US-P1-002
Story:      As a visitor, I want to see the academy's official statistics, so that I can judge its scale.
Rules:      1 capability per story
Acceptance: Given I am on /, When the metrics section has rendered, Then the five published figures appear — 28000 طالب، 80 مصنّف، 1800 محاضرة، 150 دولة، 128 ألف متابع.
Links:      REQ-002 · FEAT-01 · 🔧 tests/unit/features/landing/metrics.test.tsx › renders the five official statistics
Priority:   P1 should-ship
Status:     Implemented
```

```
US-P1-003
Story:      As a visitor, I want to read the academy's stated goals, so that I know what joining would mean.
Rules:      1 capability per story
Acceptance: Given I am on /, When the vision section has rendered, Then all seven goals are listed in order, each with its number.
Links:      REQ-003 · FEAT-01 · 🔧 tests/unit/features/landing/vision.test.tsx › renders the seven official goals
Priority:   P1 should-ship
Status:     Implemented
```

```
US-P1-004
Story:      As a visitor, I want the header to offer me a way to register, so that I can create an account.
Rules:      1 capability per story
Acceptance: Given no session exists, When the header is rendered, Then the calls to action read "تسجيل الدخول" and "أنشئ حسابًا", and the registration action navigates to /auth/signup.
Links:      REQ-005 · FEAT-01 · 🔧 tests/unit/features/landing/navBar.test.tsx › shows the registration call to action to a guest
Priority:   P0 must-ship
Status:     Implemented
```

```
US-P1-005
Story:      As a visitor, I want the landing page to rotate its hero content, so that I see more than one message.
Rules:      1 capability per story
Acceptance: Given I am on /, When the hero has rendered, Then the slides advance on a timer and the currently active slide is indicated.
Links:      REQ-006 · FEAT-01 · 🔧 tests/unit/features/landing/hero.test.tsx › advances the hero slides
Priority:   P1 should-ship
Status:     Implemented
```

```
US-P2-005
Story:      As a signed-in student, I want the header to point at my dashboard instead of offering registration, so that the interface matches my state.
Rules:      1 capability per story
Acceptance: Given a session exists, When the header is rendered, Then the primary call to action reads "لوحتي" and the "أنشئ حسابًا" action is absent.
Links:      REQ-005 · FEAT-01 · 🔧 tests/unit/features/landing/navBar.test.tsx › shows the dashboard call to action to a signed-in student
Priority:   P0 must-ship
Status:     Implemented
```

```
US-X-001
Story:      As a user, I want the header to take me to the shop and the programme catalogue, so that I can reach the main parts of the site.
Rules:      1 capability per story
Acceptance: Given I am on any page, When I choose "المتجر" or "جميع البرامج" in the header, Then I land on /shop or /all-programs; and the entry matching the page I am on is marked as the current one. For a visitor and for a signed-in student the outcome is the same.
Links:      REQ-004 · FEAT-01 · 🔧 tests/unit/features/landing/navBar.test.tsx › marks the active navigation entry
Priority:   P0 must-ship
Status:     Implemented
```

```
US-X-002
Story:      As a user, I want the landing sections reachable from the bottom of a phone screen, so that I can move on a small device.
Rules:      1 capability per story
Acceptance: Given I am on / on a narrow screen, When the bottom navigation has rendered, Then every landing section is reachable from it; and for a visitor and for a signed-in student the outcome is the same.
Links:      REQ-007 · FEAT-01 · 🔧 tests/visual/landing/mobileBottomNav.spec.ts › renders the bottom navigation
Priority:   P1 should-ship
Status:     Implemented
```

```
US-X-003
Story:      As a user, I want a decorative hero background, so that the landing page has depth.
Rules:      1 capability per story
Acceptance: Given the hero has rendered, When the background is drawn, Then the gradient animation is running; and for a visitor and for a signed-in student the outcome is the same.
Links:      REQ-008 · FEAT-01 · manual:<reason> — a WebGL canvas cannot be asserted from a unit test; check visually or by canvas-pixel sampling in a visual snapshot
Priority:   P2 nice-to-have
Status:     Implemented
```

## Cross-feature awareness

Every story in this unit reaches into a sibling unit. Nothing here is self-contained.

| This unit's story | Touches | The sibling story it must stay consistent with |
|---|---|---|
| `US-P1-004` (register CTA) | **FEAT-04 Authentication** | `US-P1-013` — the CTA lands on `/auth/signup`, which is FEAT-04's page |
| `US-P2-005` (dashboard CTA) | **FEAT-04**, **FEAT-05 Profile** | `US-P2-003` (session), `US-P2-006` (the dashboard it points at) |
| `US-P1-001` (official statements) | **FEAT-10 Content pipeline** | `US-X-012` — one source for the official strings |
| `US-P1-003` (seven goals) | **FEAT-08 Institutional** | `US-P1-028` — the goals must be identical on `/about-us` |
| `US-P1-005` (recently added) | **FEAT-02 Programmes** | `US-P1-006` — the rail's courses come from the same catalogue |
| `US-X-001` (header navigation) | **FEAT-02**, **FEAT-06** | `US-P1-006`, `US-P1-022` — the two targets it links to |
| `US-X-002` (mobile bottom nav) | **FEAT-09 Theming** | `US-X-013` — the nav must render in all four theme combinations |
| `US-X-003` (WebGL hero) | **FEAT-09 Theming** | `US-X-013` — the gradient must survive the theme switch |

**Inbound:** FEAT-04 reads this unit's session state; FEAT-05 and FEAT-06 reuse the
`NavBar` this unit owns.

## Coverage

| REQ | Story | Test |
|---|---|---|
| REQ-001 | US-P1-001 | 🔧 landingCopy |
| REQ-002 | US-P1-002 | 🔧 metrics |
| REQ-003 | US-P1-003 | 🔧 vision |
| REQ-004 | US-X-001 | 🔧 navBar |
| REQ-005 | US-P1-004, US-P2-005 | 🔧 navBar |
| REQ-006 | US-P1-005 | 🔧 hero |
| REQ-007 | US-X-002 | 🔧 mobileBottomNav |
| REQ-008 | US-X-003 | manual:<reason> |

**Database tables touched:** none — confirmed in `plans/phase-3/DATABASE-DESIGN.md` §4.

## Open questions

`INT-022` (mount or delete the unreachable landing surfaces) · `INT-025` (the duplicated
`SOCIAL_LINKS` export) · `INT-027` (the unused second font) · `INT-009` (no a11y scan
and no snapshot for this unit's surfaces).
