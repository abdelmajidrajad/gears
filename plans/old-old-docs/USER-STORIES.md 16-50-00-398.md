# FEAT-02 — Programme catalogue & detail — user stories

**5 stories.** 4 for persona 1, 1 cross-persona. All `Implemented`.
**Derived from:** `plans/phase-2/USER-STORIES.md` §2.2 · `plans/phase-1/REQUIREMENTS.md` §9

```
US-P1-006
Story:      As a visitor, I want to browse every programme the academy runs, so that I can find the one for me.
Rules:      1 capability per story
Acceptance: Given I am on /all-programs, When the grid has rendered, Then all 11 programmes are listed, each with title, description, instructor, student count, rating and artwork.
Links:      REQ-009, REQ-068 · FEAT-02, FEAT-10 · 🔧 tests/unit/features/programs/allPrograms.test.tsx › lists every programme from the data module
Priority:   P0 must-ship
Status:     Implemented
```

```
US-P1-007
Story:      As a visitor, I want each programme to tell me enough on its card to compare them, so that I can narrow the list myself.
Rules:      1 capability per story
Acceptance: Given I am on /all-programs, When the grid has rendered, Then each card shows the programme's title, description, instructor, student count, rating, duration and artwork; and when I use the filter bar or the sort control, Then the list narrows and reorders accordingly.
Links:      REQ-009, REQ-010 · FEAT-02 · 🔧 tests/unit/features/programs/filterBar.test.tsx › filters and sorts the programme list
Priority:   P0 must-ship
Status:     Implemented
```

```
US-P1-008
Story:      As a visitor, I want to open a programme and read what it contains, so that I can judge whether to follow it.
Rules:      1 capability per story
Acceptance: Given I open /programs/gheras-sharia, When the page has rendered, Then the programme brief and every structured info section (specs, lists, tables, levels, series, links) are shown.
Links:      REQ-011 · FEAT-02 · 🔧 tests/unit/features/programs/programDetail.test.tsx › renders the brief and the structured info sections
Priority:   P0 must-ship
Status:     Implemented
```

```
US-P1-009
Story:      As a visitor, I want a helpful page when I follow a programme link that does not exist, so that I am not left on a blank screen.
Rules:      1 capability per story
Acceptance: Given I open /programs/not-a-programme, When the page has rendered, Then the branded programme not-found screen is shown with a real 404 status.
Links:      REQ-013 · FEAT-02 · 🔧 tests/e2e/programs/notFound.spec.ts › renders the programme 404
Priority:   P0 must-ship
Status:     Implemented
```

```
US-X-004
Story:      As a user, I want a programme page to describe itself in the browser tab and in a shared link, so that it is identifiable when shared.
Rules:      1 capability per story
Acceptance: Given I open /programs/gheras-sharia, When the document head is read, Then the title is "غراس الشرعي | أكاديمية غراس العلم" and the description is the programme's Arabic description. For a visitor and for a signed-in student the outcome is the same.
Links:      REQ-012 · FEAT-02 · 🔧 tests/e2e/seo/metadata.spec.ts › publishes the programme title and description
Priority:   P1 should-ship
Status:     Implemented
```

## Cross-feature awareness

| This unit's story | Touches | The sibling story it must stay consistent with |
|---|---|---|
| `US-P1-006` (the catalogue) | **FEAT-10 Content pipeline** | `US-X-012` — the catalogue is one source; a second copy here breaks it |
| `US-P1-007` (card content) | **FEAT-10**, **FEAT-09** | `US-X-012`, `US-X-013` — cards must use the token layer, not literals |
| `US-P1-008` (programme detail) | **FEAT-03 Learning** | `US-P1-011` — the course list on this page hands off to the watch page |
| `US-P1-009` (the 404) | **FEAT-03 Learning** | the watch route has its own 404; both must read as one product |
| `US-X-004` (metadata) | **FEAT-09**, **FEAT-11** | `US-X-013`, `US-X-019` — metadata and headers both apply to this route |

**Inbound:** FEAT-01's "recently added" rail (`US-P1-005`) reads this unit's catalogue;
FEAT-03 receives this unit's course links.

## Coverage

| REQ | Story | Test |
|---|---|---|
| REQ-009 | US-P1-006, US-P1-007 | 🔧 allPrograms, filterBar |
| REQ-010 | US-P1-007 | 🔧 filterBar |
| REQ-011 | US-P1-008 | 🔧 programDetail |
| REQ-012 | US-X-004 | 🔧 seo metadata |
| REQ-013 | US-P1-009 | 🔧 e2e notFound |

**Database tables touched:** none — confirmed in `plans/phase-3/DATABASE-DESIGN.md` §4.

## Open questions

`INT-020` (are the 25 courses / 51 lessons the real catalogue?) · `INT-003` (the dead
`enrollmentUrl`) · `INT-011` (canonical URLs — the route accepts two slug forms) ·
`INT-012` (artwork format parity).
