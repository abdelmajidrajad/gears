# FEAT-09 — Theming & design system

**Unit:** `FEAT-09` · **Directory:** `plans/requirements/FEAT-09-theming/`
**Pages owned:** 2 (showcases) · **Requirements:** 5 · **Stories:** 1 · **Layer:** `FE` (frontend, as built)
**Derived from:** `plans/phase-1/REQUIREMENTS.md` §9 (FEAT-09) · `plans/phase-2/USER-STORIES.md` §2.2 · `plans/phase-3/TECHNICAL-SPEC.md` §3.4–§3.5 · `plans/phase-4/DESIGN-SYSTEM.md` · `plans/phase-5/VERIFICATION-REPORT.md` §2.2

> The **requirement file for this unit**. This unit **is** the design system — every
> other unit consumes its tokens, its two theme axes and its component grammar.
> **No implemented code changes.**

## Pages owned

| Address | Route file | Renders | Rendering |
|---|---|---|---|
| `/dev/buttons` | `src/app/dev/buttons/page.tsx` | the `Button` prop matrix | `'use client'`; `notFound()` in production (`NODE_ENV` gate, line 14) |
| `/dev/inputs` | `src/app/dev/inputs/page.tsx` | the `Input` prop matrix | `'use client'`; `notFound()` in production (line 13) |

These are **component showcases**, not product pages. They are the only automated surface
the repository has — Playwright's `testDir` points at `tests/visual/`, whose one spec
drives `/dev/buttons`.

## Requirements

| ID | Statement | Pri | Personas | Story | Status |
|---|---|---|---|---|---|
| REQ-062 | The light/dark theme is applied before first paint and persisted across reloads | P0 | P1, P2 | US-X-013 | Approved |
| REQ-063 | The female/male palette is applied before first paint and persisted across reloads | P0 | P1, P2 | US-X-013 | Approved |
| REQ-064 | Text sizes come only from the generated M3 type roles; arbitrary sizes are rejected by lint | P0 | P1, P2 | US-X-013 | Approved |
| REQ-065 | Colour, elevation and spacing come from design tokens, never from literals in components | P0 | P1, P2 | US-X-013 | Approved |
| REQ-066 | The generated type scale can be regenerated and diff-checked against the committed file | P0 | P1, P2 | — | **Deferred** (`INT-015`) |

## Data owned

**None.** The theme is a **device preference**, not data — it stays in `localStorage`
(`gheras_theme`, `gheras_gender`) and is explicitly **not** migrated to the database
(`plans/phase-3/DATABASE-DESIGN.md` §5). It appears in that document's §4 with **no**
table row — correct.

## Coverage

| Check | State |
|---|---|
| Every requirement maps to ≥1 story | ⚠️ 4 of 5 — `REQ-066` is `Deferred` with an explicit deferral, which the template allows |
| Every story maps to a page this unit owns | ✅ 1/1 — `US-X-013` is verified across the whole product, not only the showcases |
| Uncovered pages | none |
| Orphan stories | none |
| Database tables owned | none — correct for a device preference |

## Cross-feature awareness

| This unit | Touches | The sibling stories it must stay consistent with |
|---|---|---|
| `US-X-013` (official statements + colours) | **FEAT-08**, **FEAT-10** | `US-P1-028`, `US-P1-030`, `US-X-012` — one source for the official strings, one token layer for the visual system |
| `US-X-013` (theme switching) | **Every unit** | every unit's showcase and page must render in all four theme combinations |
| `US-X-013` (type roles only) | **Every unit** | any unit's text must use the 15 `md-typescale-*` roles — enforced by ESLint |
| `US-X-013` (tokens only) | **Every unit** | no unit may hardcode a colour, elevation or radius |

**Inbound:** every unit. The showcase pages exist to serve this one story.

## Where to read next

- `SPECIFICATION.md` — the technical specification
- `USER-STORIES.md` — this unit's story plus the awareness table
- `DESIGN.md` — the UI/UX design — **this unit's design file is the system rulebook**
- `../../phase-4/DESIGN-SYSTEM.md` — the full token audit, the component map and the state matrix
- `../../phase-1/REQUIREMENTS.md` §9 · `../../phase-2/USER-STORIES.md` §2.5.1 · `../../phase-5/VERIFICATION-REPORT.md` §2.2
