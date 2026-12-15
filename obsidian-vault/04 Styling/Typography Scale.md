---
title: Typography Scale
tags: [gheras/styling, typography, m3]
project: gheras-academy
updated: 2026-11-15
sources: ["src/app/typescale.css", "scripts/generate-typescale.mjs", "src/app/fonts.ts"]
---

# Typography Scale (M3, generated)

`src/app/typescale.css` is **generated** by `scripts/generate-typescale.mjs` and
imported by `globals.css`. Project decision (2026-10-07): **every M3 baseline
size and line-height is bumped +6px** (`SIZE_BUMP = 6`, `LH_BUMP = 6`).

## Fonts (`src/app/fonts.ts` + `@theme inline`)

- `--font-tajawal` (Tajawal 400/500/700/800) → `--font-brand`, `--font-plain`, and `--font-sans` — the **only** consumed font
- `--font-ibm-plex-arabic` — loaded, never used (dead)
- Fallbacks: `--font-sans: var(--font-tajawal), "Tajawal", "Segoe UI", "Noto Sans Arabic", system-ui, -apple-system, sans-serif`

## Scale (final emitted values)

| Role | Size px (rem) | Line-height px (rem) | Weight | Tracking |
| --- | --- | --- | --- | --- |
| display-large | 63 (3.9375rem) | 70 (4.375rem) | 400 | −0.004em |
| display-medium | 51 (3.1875rem) | 58 (3.625rem) | 400 | 0 |
| display-small | 42 (2.625rem) | 50 (3.125rem) | 400 | 0 |
| headline-large | 38 (2.375rem) | 46 (2.875rem) | 400 | 0 |
| headline-medium | 34 (2.125rem) | 42 (2.625rem) | 400 | 0 |
| headline-small | 30 (1.875rem) | 38 (2.375rem) | 400 | 0 |
| title-large | 28 (1.75rem) | 34 (2.125rem) | 400 | 0 |
| title-medium | 22 (1.375rem) | 30 (1.875rem) | 500 | 0.0068em |
| title-small | 20 (1.25rem) | 26 (1.625rem) | 500 | 0.005em |
| body-large | 22 (1.375rem) | 30 (1.875rem) | 400 | 0.0227em |
| body-medium | 20 (1.25rem) | 26 (1.625rem) | 400 | 0.0125em |
| body-small | 18 (1.125rem) | 22 (1.375rem) | 400 | 0.0222em |
| label-large | 20 (1.25rem) | 26 (1.625rem) | 500 | 0.005em |
| label-medium | 18 (1.125rem) | 22 (1.375rem) | 500 | 0.0278em |
| label-small | 17 (1.0625rem) | 22 (1.375rem) | 500 | 0.0294em |

Faces: display/headline/title → `--md-ref-typeface-brand`; body/label → `--md-ref-typeface-plain` (both = Tajawal).

Tokens: `--md-sys-typescale-<role>-font` + `--md-sys-typescale-<role>-<size>-{size,line-height,weight,tracking}` (25 tokens).

## Utility classes

15 Tailwind v4 `@utility` classes: `md-typescale-display-{large,medium,small}`, `md-typescale-headline-*`, `md-typescale-title-*`, `md-typescale-body-*`, `md-typescale-label-*`. The first block verbatim from `src/app/typescale.css`:

```css
@utility md-typescale-display-large {
  font-family: var(--md-sys-typescale-display-font);
  font-size: var(--md-sys-typescale-display-large-size);
  font-weight: var(--md-sys-typescale-display-large-weight);
  line-height: calc(var(--md-sys-typescale-display-large-line-height) * var(--md-typescale-lh-scale, 1));
  letter-spacing: calc(var(--md-sys-typescale-display-large-tracking) * var(--md-typescale-tracking-scale, 1));
}
```

Each class applies font/size/weight plus:

```css
line-height: calc(var(--md-sys-typescale-<role>-<size>-line-height) * var(--md-typescale-lh-scale, 1));
letter-spacing: calc(var(--md-sys-typescale-<role>-<size>-tracking) * var(--md-typescale-tracking-scale, 1));
```

## Arabic script rules (critical)

- `:lang(ar) { --md-typescale-tracking-scale: 0; }` — **all letter-spacing is zeroed for Arabic** (tracking breaks glyph joins).
- All keyword `tracking-*` utilities are neutralized to `letter-spacing: normal` in `globals.css` `@layer utilities`; arbitrary tracking (e.g. `tracking-[0.18em]`) is forbidden and must be removed from source.
- `:where(html) { font-synthesis: none; }` — missing weights show as gaps, not fake bold.
- `.md-emphasized` (weight 500), `.md-reading` (max-inline-size 65ch), `h1–h6 { text-wrap: balance }` base rules exist.

> [!danger] `scripts/generate-typescale.mjs` currently emits plain `.md-typescale-*` classes while the committed file uses `@utility md-typescale-*`. Consequences: `npm run verify:typescale` **fails** (diff), and `npm run gen:typescale` would **overwrite the `@utility` semantics** (breaking Tailwind v4 variants/layer). Do not run either until the generator is fixed to emit `@utility` (one-line change at line 21). Never hand-edit `typescale.css`.

> [!tip] Changing the scale = edit `SCALE`/bumps in the generator → regenerate → verify. The ESLint config bans `className="text-[Npx]"` literals and inline `fontSize` style props to enforce this system ([[Testing Setup]]).

Related: [[00 Home]] · [[Styling System Overview]] · [[Spacing Shadows & Motion]] · [[Known Constraints & Tech Debt]]
