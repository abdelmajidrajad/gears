# FEAT-09 — Theming & design system — user stories

**1 story.** Cross-persona — the one promise every surface in the product depends on.
`Implemented` (the only requirement it carries that is partially `Verified`).
**Derived from:** `plans/phase-2/USER-STORIES.md` §2.2 · `plans/phase-1/REQUIREMENTS.md` §9

```
US-X-013
Story:      As a user, I want the site's official statements and colours to be consistent everywhere, so that it reads as one site.
Rules:      1 capability per story
Acceptance: Given I visit any surface, When the official identity, mission, vision or supervisor text is shown, Then it is byte-identical to the string in the single-source module; and given I switch the theme or the colour palette, When the page repaints, Then no flash of the wrong theme appears and the change persists across a reload. For a visitor and for a signed-in student the outcome is the same.
Links:      REQ-061, REQ-062, REQ-063, REQ-064, REQ-065 · FEAT-08, FEAT-09, FEAT-10 · ✅ tests/unit/Button.test.tsx › tokens and type roles are applied · 🔧 tests/visual/theme/themes.spec.ts › captures every theme combination
Priority:   P0 must-ship
Status:     Implemented
```

## Cross-feature awareness

This is the **only** story in the plan that every other unit depends on. It carries the
`REQ-061` official-copy rule (owned by FEAT-08 and FEAT-10) alongside the four theming
requirements, because from the user's side they are one promise: *this looks and reads
like one site*.

| This unit's story | Touches | The sibling story it must stay consistent with |
|---|---|---|
| `US-X-013` (official statements) | **FEAT-08**, **FEAT-10** | `US-P1-028`, `US-P1-030`, `US-X-012` — every surface must render the same strings |
| `US-X-013` (theme switching) | **Every unit** | every unit's showcase and page must render in all four theme combinations |
| `US-X-013` (type roles only) | **Every unit** | any unit's text must use the 15 `md-typescale-*` roles — enforced by ESLint |
| `US-X-013` (tokens only) | **Every unit** | no unit may hardcode a colour, elevation or radius |

**Inbound:** every unit. The showcase pages `/dev/buttons` and `/dev/inputs` exist to
serve this one story — they are the only automated visual surface in the repository.

## Coverage

| REQ | Story | Test |
|---|---|---|
| REQ-061 | US-X-013 | ✅ Button + 🔧 theme |
| REQ-062 | US-X-013 | 🔧 theme (partially — no snapshot exists) |
| REQ-063 | US-X-013 | 🔧 theme (partially) |
| REQ-064 | US-X-013 | ✅ Button (asserts `md-typescale-label-medium`) |
| REQ-065 | US-X-013 | ✅ Button (asserts token classes) |
| REQ-066 | — | ⬜ Deferred (`INT-015`) — the generator and the committed file disagree |

**Database tables touched:** none — the theme is a device preference and stays in
`localStorage` (`plans/phase-3/DATABASE-DESIGN.md` §5).

## Open questions

`INT-015` — the broken type-scale generator (the only `Deferred` requirement in this
unit) · `INT-012` — radius, spacing, motion and iconography tokens · `INT-014` — the
visual suite is red and covers one component · `INT-025` — the duplicate theme store ·
`INT-023` — the theme rule is convention, not lint · `INT-027` — the unused font.
