# FEAT-09 — Theming & design system

**Unit:** `FEAT-09` · **Directory:** `plans/requirements/FEAT-09-theming/`
**Pages owned:** 2 (showcases) · **Requirements:** 5 · **Stories:** 1 · **Layer:** `FE` (frontend, as built)

> This is the **requirement file for this unit**. The catalogue rows below mirror
> `plans/phase-1/REQUIREMENTS.md` §9 (FEAT-09), which stays authoritative for the
> global ID set.

## Pages owned

| Address | Route file | Renders | Rendering |
|---|---|---|---|
| `/dev/buttons` | `src/app/dev/buttons/page.tsx` | the `Button` prop matrix | `'use client'`; `notFound()` in production (`NODE_ENV` gate, line 14) |
| `/dev/inputs` | `src/app/dev/inputs/page.tsx` | the `Input` prop matrix | `'use client'`; `notFound()` in production (line 13) |

These are **component showcases**, not product pages. They are the only automated
surface the repository has — Playwright's `testDir` points at `tests/visual/`, whose only
spec drives `/dev/buttons`.

## Requirements

| ID | Statement | Pri | Personas | Story | Status |
|---|---|---|---|---|---|
| REQ-062 | The light/dark theme is applied before first paint and persisted across reloads | P0 | P1, P2 | US-X-013 | Approved |
| REQ-063 | The female/male palette is applied before first paint and persisted across reloads | P0 | P1, P2 | US-X-013 | Approved |
| REQ-064 | Text sizes come only from the generated M3 type roles; arbitrary sizes are rejected by lint | P0 | P1, P2 | US-X-013 | Approved |
| REQ-065 | Colour, elevation and spacing come from design tokens, never from literals in components | P0 | P1, P2 | US-X-013 | Approved |
| REQ-066 | The generated type scale can be regenerated and diff-checked against the committed file | P0 | P1, P2 | — | **Deferred** (`INT-015`) — `verify:typescale` fails and `gen:typescale` would destroy the `@utility` layer |

## Coverage

| Check | State |
|---|---|
| Every requirement maps to ≥1 story | ⚠️ 4 of 5 — `REQ-066` is `Deferred` with an explicit deferral, which the template allows |
| Every story maps to a page this unit owns | ✅ 1/1 — `US-X-013` is verified across the whole product, not just the showcases |
| Uncovered pages | none |
| Orphan stories | none |

## Sibling units

| Unit | Relationship | Where it shows up here |
|---|---|---|
| **Every other unit** | **Consumes this unit's tokens and both theme axes** | `US-X-013` is the cross-product story |
| `FEAT-02` Programmes | Its showcase pages are the only automated visual surface | `US-X-013` ↔ `tests/visual/button.spec.ts` |
| `FEAT-10` Content pipeline | The official-copy rule is enforced by the same "one source" discipline | `REQ-061` |

## Where to read next

- `SPECIFICATION.md` — the technical specification for this unit
- `USER-STORIES.md` — this unit's story plus the cross-feature awareness table
- `../../phase-4/DESIGN-SYSTEM.md` — the full token audit, component map and state matrix
- `../../phase-1/REQUIREMENTS.md` §9 — the catalogue rows
- `../../phase-5/VERIFICATION-REPORT.md` §2 — the conformance matrix for this unit
