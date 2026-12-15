# FEAT-08 — Institutional & legal content — user stories

**3 stories.** All for persona 1 (the visitor) — the content is identical for a
signed-in student, so no cross-persona split is needed. All `Implemented`.
**Derived from:** `plans/phase-2/USER-STORIES.md` §2.2 · `plans/phase-1/REQUIREMENTS.md` §9

```
US-P1-028
Story:      As a visitor, I want to read the academy's story, so that I understand its origin.
Rules:      1 capability per story
Acceptance: Given I am on /about-us, When the page has rendered, Then the founding story and the seven goals are shown, and the goals match the ones published on the landing page.
Links:      REQ-058 · FEAT-08 · 🔧 tests/unit/features/about/aboutPage.test.tsx › renders the same seven goals as the landing page
Priority:   P0 must-ship
Status:     Implemented
```

```
US-P1-029
Story:      As a visitor, I want to read the privacy policy and jump to a section, so that I can find what concerns me.
Rules:      1 capability per story
Acceptance: Given I am on /privacy-policy, When the page has rendered, Then the policy sections are listed in a table of contents, and choosing an entry scrolls to and marks that section as active.
Links:      REQ-059 · FEAT-08 · 🔧 tests/unit/features/privacy/policyToc.test.tsx › marks the active policy section
Priority:   P0 must-ship
Status:     Implemented
```

```
US-P1-030
Story:      As a visitor, I want to read about the academy's general supervisor, so that I know who leads it.
Rules:      1 capability per story
Acceptance: Given I am on /supervisor, When the page has rendered, Then the supervisor's name, dates, education and teachers are shown, and they match the strings in src/lib/academy.ts.
Links:      REQ-060 · FEAT-08 · 🔧 tests/unit/features/supervisor/supervisorPage.test.tsx › renders the supervisor biography from the single-source module
Priority:   P0 must-ship
Status:     Implemented
```

## Cross-feature awareness

These pages exist to publish **one** set of official statements. Every sibling unit that
also shows an official statement is a consistency risk, and the risk is already realised
in two places.

| This unit's story | Touches | The sibling story it must stay consistent with |
|---|---|---|
| `US-P1-028` (the seven goals) | **FEAT-01 Landing** | `US-P1-003` — the same seven goals are rendered on `/`; they must be word-for-word identical |
| `US-P1-028`, `US-P1-030` (official strings) | **FEAT-10 Content pipeline** | `US-X-012` — the single-source rule that this unit depends on |
| `US-P1-029` (privacy policy) | **FEAT-07 Contact** | `US-P1-033` — the consent gate must link to this policy, and both must name the same address |
| `US-P1-029` (privacy policy) | **FEAT-05 Profile**, **FEAT-11 Platform** | `US-P2-020` (export and delete), `US-O-002` (secrets) — once data is really stored, the policy must describe the real stores |
| `US-P1-030` (supervisor) | **FEAT-09 Theming** | `US-X-013` — the page must render in all four theme combinations |

**Inbound:** FEAT-01 renders the same identity and goals; FEAT-10 owns the strings this
unit renders.

## Coverage

| REQ | Story | Test | Tables |
|---|---|---|---|
| REQ-058 | US-P1-028 | 🔧 aboutPage | — |
| REQ-059 | US-P1-029 | 🔧 policyToc | — |
| REQ-060 | US-P1-030 | 🔧 supervisorPage | — |
| REQ-061 | US-X-013 (FEAT-09) | ✅ Button + 🔧 theme | — |

**Database tables touched:** none — confirmed in `plans/phase-3/DATABASE-DESIGN.md` §4.

## Open questions

`INT-028` — which contact address is the academy's · `INT-025` — the duplicated seven
goals and the inline legal copy · `INT-012` — the feature-local privacy CSS and the
missing "last updated" date · `INT-023` — the cross-feature import of
`landing/components/Dock` · `INT-011` — the privacy policy must be re-verified once the
backend stores real data.
