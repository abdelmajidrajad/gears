# Gheras Academy — Site documentation

Documentation for the **Gheras Academy** (`أكاديمية غراس العلم`) website — the Next.js
application in this repository (`gears-new-front-website`).

**Everything here was read out of the working tree.** Each claim names the file it came
from, so a reader can check it in one step. Where a statement is an opinion, a plan, or
an open decision, it is labelled as such — never stated as fact.

| | |
|---|---|
| Application | `gears-new-front-website` (package name `gheras-academy`) |
| Stack | Next.js 16.3.3 (App Router) · React 19.2.8 · TypeScript 5.9.3 (strict) · Tailwind CSS 4.3.3 |
| Direction | Arabic-first, `lang="ar" dir="rtl"` |
| Verified against | commit `2115212` — 2026-11-26 |
| Planning artefacts | `plans/` (requirements, stories, technical spec, design system, verification report, decision intake) |

---

## 1. What this application is

A public, single-language (Arabic) marketing and catalogue site for an Islamic sciences
academy, with three functional areas beyond the marketing pages:

1. **Programme catalogue and lesson playback** — 11 programmes, 25 courses, 51 lessons,
   served from in-repository data and rendered by a video player that handles MP4, HLS
   and YouTube sources.
2. **A small shop** — 12 products, a cart, a wishlist and a checkout that records a
   delivery order.
3. **A student dashboard** — a five-tab profile page with a current course, enrolled and
   completed courses, certificates and a wishlist.

Authentication, the one-time code, the session, the profile data, the orders and the
cart are **all mocks that run in the browser**. There is no server, no database and no
external service behind them. See [security-and-privacy.md](security-and-privacy.md) for
what that means in practice.

---

## 2. The document map

| # | Document | Read it when you need |
|---|---|---|
| 00 | **This file** | the shape of the whole documentation set |
| 01 | [getting-started.md](getting-started.md) | install, run, the scripts, the mock credentials, the environment variables |
| 02 | [architecture.md](architecture.md) | how the code is organised, what runs on the server and what runs in the browser, the conventions to follow |
| 03 | [routing.md](routing.md) | the 21 URLs, what each renders, its render mode, its metadata and its 404 behaviour |
| 04 | [features.md](features.md) | what each of the 11 features does, entry points, components, data |
| 05 | [data-and-state.md](data-and-state.md) | the catalogue, the mock data modules, the browser-persisted state, the service seams |
| 06 | [design-system.md](design-system.md) | the token layer, the two theme axes, the type scale, fonts, motion, RTL |
| 07 | [shared-components.md](shared-components.md) | the `Button`, `Input`, `PageHero` and typography APIs, prop by prop |
| 08 | [testing-and-quality.md](testing-and-quality.md) | the test harnesses, the lint rules, which gates pass and which are red today |
| 09 | [security-and-privacy.md](security-and-privacy.md) | what is stored in the browser, what is exposed, what to fix before production |
| 10 | [known-gaps.md](known-gaps.md) | dead code, the plan-versus-code corrections, the red gates, the open decisions |
| 11 | [api-reference.md](api-reference.md) | the hooks, contexts, lookups and formatters you can call |

---

## 3. The planning artefacts (not documentation of the site)

`plans/` holds the **process** documents produced by the development-plan template. They
describe what the product should be and where it is going; they are not a description of
what the code does today.

| Path | What it holds |
|---|---|
| `plans/plan-inputs.md` | The verified inventory this documentation is aligned with, and the index of the six phase documents. **Read this first** — it is the entry point. |
| `plans/phase-1/REQUIREMENTS.md` | 87 requirements (63 approved frontend, 22 planned backend, 2 deferred), 3 personas, the entitlement model, the NFRs |
| `plans/phase-2/USER-STORIES.md` | 76 user stories in the canonical block format, 11 feature specifications, the traceability matrix |
| `plans/phase-3/TECHNICAL-SPEC.md` | The mandated stack, the architecture, the 11 feature specs (SPEC-11 is the backend) |
| `plans/phase-4/DESIGN-SYSTEM.md` | The identity audit, the token layer, the component map, the surface-state matrix |
| `plans/phase-5/VERIFICATION-REPORT.md` | What is actually verified today, requirement by requirement — the honest state |
| `plans/intake/INTAKE-LOG.md` | The 29 open decisions (`INT-001`…`INT-029`) with type, destination, rationale and blockers |

`INT-xxx` identifiers are referenced from this documentation set. They always point at
`plans/intake/INTAKE-LOG.md`, never at a conclusion.

---

## 4. How to read these documents

- **File paths are relative to the repository root.** `src/features/programs/data/lookup.ts`
  means exactly that file.
- **Line numbers are given where a fact is anchored to a specific line**, so the claim can
  be checked without opening the whole file. Line numbers drift as code changes.
- **Arabic strings are quoted verbatim.** User-facing copy lives in the Arabic source
  files; the documentation is in English and never paraphrases a user-visible string.
- **Counts are counted, not estimated.** 11 programmes, 25 courses, 51 lessons, 12
  products, 44 countries, 7 mock orders, 12 reviews — see
  [data-and-state.md](data-and-state.md).
- **"Mock" means mock.** Wherever a behaviour is simulated, the documentation says so and
  names the file that simulates it.
- **Known defects are documented, not hidden.** [known-gaps.md](known-gaps.md) lists the
  dead code, the red gates and the plan-versus-code corrections. Nothing in this set
  claims a gate passes when it does not.

### Source-of-truth order

When two sources disagree, this is the order used:

1. **The code in `src/`.** It is what runs.
2. **`plans/plan-inputs.md`.** It is the verified inventory the plan was built from.
3. **The phase documents in `plans/`.** They describe intent and the target state.
4. **`obsidian-vault/`.** Notes. **Known to have drifted in 8 places** (listed in
   `plans/plan-inputs.md` §5) — do not treat it as authoritative.
5. **The root `README.md`.** A short orientation only; the detail lives here.

---

## 5. Status of this documentation set

| Area | Documented | Verified by a machine check |
|---|---|---|
| Routes and render modes | Yes | No |
| Feature behaviour | Yes | No — **56 of 57 frontend stories have no test** |
| Data catalogue and storage keys | Yes | No |
| Design tokens | Yes | No |
| Component APIs | Yes | Partially — one `axe-core` pass on `Button` |
| Security posture | Yes | No |

The application is implemented; the **evidence** is thin. That gap is quantified in
`plans/phase-5/VERIFICATION-REPORT.md` and summarised in
[testing-and-quality.md](testing-and-quality.md).
