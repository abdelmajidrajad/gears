---
title: Scripts & Commands
tags: [gheras/tooling, scripts]
project: gheras-academy
updated: 2026-11-15
sources: ["package.json", "scripts/generate-typescale.mjs", "scripts/migrate-typography.mjs"]
---

# Scripts & Commands

## npm scripts

```
dev · build · start · lint · typecheck
test (vitest run) · test:watch · test:visual (playwright) · test:visual:update
gen:typescale    # node scripts/generate-typescale.mjs > src/app/typescale.css   ⚠️ destructive, see [[Typography Scale]]
verify:typescale # node scripts/generate-typescale.mjs | diff - src/app/typescale.css  ⚠️ currently failing
```

## `scripts/generate-typescale.mjs` (38 lines)

Pure stdout emitter. `SIZE_BUMP = 6`, `LH_BUMP = 6` applied to every M3 baseline; emits `:root` tokens + per-role×size classes. ⚠️ Emits `.class` syntax while committed file uses `@utility` — [[Typography Scale]] has the full story.

## `scripts/migrate-typography.mjs` (70 lines)

One-shot codemod: 18 legacy `text-*` classes → `md-typescale-*` roles, token-boundary regex, walks `src` by default. **Not wired to npm. ⚠️ Calls `writeFileSync` — mutates the working tree in place, no dry-run, no backup.** References a deleted plan file (`.kilo/plans/1791301015543-typography-migration-plan.md`). Migration is complete (Batch 7); treat as historical.

## Verification checklist for any change

```bash
npm run lint        # eslint flat config
npm run typecheck   # tsc --noEmit
npm test            # vitest (unit + axe)
npm run build       # next build
```
Visual (needs dev server; Playwright starts one): `npm run test:visual` — fails until baselines exist; generate with `test:visual:update` and commit PNGs **forced** (`git add -f`, `tests` is gitignored — [[Known Constraints & Tech Debt]] #14/#16).

> [!warning] Git is read-only for agents in this repo (`.kilo/rules/git-readonly.md`). Never run `git add/commit/push`; hand the human the commands.

Related: [[00 Home]] · [[Environment & Config]] · [[Testing Setup]] · [[Typography Scale]]
