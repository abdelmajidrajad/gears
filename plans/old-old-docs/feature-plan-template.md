# Feature Plan Template — One File per Feature

> **How to use this template** (this preamble is *not* copied into generated files)
>
> - **One feature = one document file.** Each feature generates its own complete plan at:
>   `plans/features/FEAT-<nn>-<feature-slug>.md` (e.g., `plans/features/FEAT-07-course-catalogue.md`).
> - **One file, all purposes.** Requirements, database, and UI/UX live together in that single feature document. It **supersedes the per-feature multi-file set** (`REQUIREMENTS.md` / `USER-STORIES.md` / `SPECIFICATION.md` / `DESIGN.md`) — one feature, one file, no split by purpose. Everything a reader needs to understand, build, and verify the feature is in this one file.
> - **Fill every `[placeholder]`.** Anything undecided becomes an **Open question (A5)** with an owner and a due date. **Gaps are never filled silently** and engineers never decide product behaviour.
> - **Skip with justification, never fabricate.** If a subsection does not apply to the feature (no persistence, no user interface, no interface contract), write `N/A — <one-line reason>` in its place and skip the rest. A fabricated table, screen, or metric is worse than an honest gap.
> - **Traceability chain inside each file:** `FR-xx → US-xx → SCR-xx → TAB-xx / CMP-xx → test`. No orphans in either direction: every FR has ≥1 story, every story traces to ≥1 FR, and the traceability matrix at the end of A4 proves it.
> - **IDs are feature-local** and never reused: `FR-xx`, `US-xx`, `TAB-xx`, `CMP-xx`, `SCR-xx`, `OPEN-xx`, `DEC-xx`, `RISK-xx` — `xx` is a two-digit number (`FR-01`). The feature itself is `FEAT-<nn>` (carried in the filename and title).
> - **Every role, always.** A capability with no decided behaviour for a role is a gap, not an accident.
> - **Conformance is the definition of done** — a story passes on every supported environment and for every role. Not "it renders".
> - **Copy is single-sourced.** The C2 copy registry holds the exact user-visible strings; acceptance criteria reference them by key and the two must not diverge.
> - **Status lifecycle per file:**

| Status | Entry criteria |
|---|---|
| `Draft` | Roles identified; A1–A5 skeleton filled at intent level. |
| `Review` | Every subsection filled or explicitly `N/A — <reason>`; every undecided point is an `OPEN-xx` with owner and due date. |
| `Approved` | Zero unresolved `OPEN-xx`; no blocking dependency unresolved (A2); roles table complete; NFR targets numeric; traceability matrix has no orphans. |
| `In build` | Interface contracts frozen; every story's `Links` line carries at least one test id. |
| `Verified` | Every `Must` story's acceptance criteria pass on the supported environments; every NFR target measured; accessibility checklist passed. |
| `Released` | Shipped behind the recorded rollout plan; residual open questions transferred to the feature's follow-up. |

---

# Feature Plan — [Feature Name] (`FEAT-<nn>`)

| Field | Value |
|---|---|
| Feature ID | `FEAT-<nn>` |
| Status | [Draft / Review / Approved / In build / Verified / Released] |
| Plan owner | [name] |
| Last updated | [date] |
| Estimate / size | [S / M / L] — basis: [entry points × role coupling × integration count] |
| Target release / wave | [wave name or date] |
| Blocking dependencies | [dependency + expected ready date, or "none"] |
| Related features | [FEAT-xx, FEAT-yy — only if this feature depends on or extends them] |

---

## A. Requirements

### A1. Goals & Objectives

- **Problem statement** — [What user/business pain are we solving? 1–2 sentences.]
- **Primary goal** — [The single measurable outcome this feature must achieve.]
- **Success metrics (KPIs)**

| Metric | Baseline | Target | Where measured | Window | Owner |
|---|---|---|---|---|---|
| [e.g., conversion %] | [value / `n/a` — new capability, no prior measurement] | [value] | [analytics event / dashboard] | [e.g., 28 days after release] | [name] |
| [e.g., p95 latency] | [value] | [value] | [monitoring query] | [window] | [name] |
| [e.g., adoption rate / error rate] | [value] | [value] | [where] | [window] | [name] |

- **Out of scope** — Explicit list of what this feature will **not** do (prevents scope creep):
  - [Non-goal 1]
  - [Non-goal 2]
  - *Rule: anything proposed later routes to the backlog via change control; "while we're here" improvements are refused.*
- **Stakeholders**

| Role | Name | Responsibility |
|---|---|---|
| Owner | [name] | [accountable for this plan] |
| Reviewer | [name] | [reviews scope/design before build] |
| Dependent team | [team] | [what they depend on / provide] |

- **Roles in this feature** — the roles this feature is designed for. Roles that do not apply are removed from the table, never left blank; a role listed with no decided behaviour is a gap → `OPEN-xx`.

| Role | What it can do here | What it cannot | Gate / entitlement | Notes |
|---|---|---|---|---|
| [e.g., visitor] | [capabilities] | [exclusions] | [public / gated / partially gated] | [notes] |
| [e.g., authenticated user] | [capabilities] | [exclusions] | [public / gated / partially gated] | [notes] |

  *Rule: entitlements are additive unless a recorded decision says otherwise. A gated capability always states what the non-entitled role sees instead — a dead end is a failure.*

### A2. Analysis & Specifications

- **Current state / As-is** — [How the system works today. For a new capability, state explicitly: "does not exist; users currently do X instead." Record it so nobody plans against an existing system that isn't there.]
- **Proposed state / To-be** — [How it will work after this feature, in behaviour terms.]
- **Key flows** — one numbered list **per role** (plain-language, no implementation wording). Add a return/resume flow if the feature has one.

  **Flow 1 — [role]: [flow name]**
  1. [User does X]
  2. [System responds with Y]
  3. [User sees Z and the flow ends in state S]

  **Flow 2 — [role]: [flow name]**
  1. […]

  **Flow 3 — [return/resume flow, if the feature has one]**
  1. […]

- **Edge cases & failure paths** — every case states what the user sees:

| # | Case | Expected behaviour | User sees |
|---|---|---|---|
| 1 | [Empty result] | [behaviour] | [exact empty state] |
| 2 | [Timeout] | [behaviour] | [message + retry affordance] |
| 3 | [Permission denied / not entitled] | [behaviour] | [gated surface / alternative path — a dead end is a failure] |
| 4 | [Retry / double submit] | [idempotent behaviour] | [what happens] |
| 5 | [Offline / network failure] | [behaviour] | [recorded offline message] |

- **Dependencies**

| Dependency | Direction | Type | Owner | Status | Ready by |
|---|---|---|---|---|---|
| [service / API] | upstream / downstream | internal / 3rd-party / feature flag | [owner] | [Confirmed / Needs confirmation / Blocked] | [date] |

  *Rule: approval is blocked while any dependency is `Blocked`, or is `Needs confirmation` and marked business-critical. A business-critical dependency with no credible integration path blocks the plan outright.*
- **Alternatives considered**

| Option | Pros | Why not chosen |
|---|---|---|
| [chosen approach] | [pros] | — (chosen) |
| [alternative 1] | [pros] | [rationale] |
| [alternative 2] | [pros] | [rationale] |

### A3. Functional & Non-Functional Requirements

**Functional (FR)** — each written as `FR-xx: <system> shall <behavior> when <condition>.`

| ID | Statement | Source | Roles affected | Verified by |
|---|---|---|---|---|
| FR-01 | [system] shall [behaviour] when [condition]. | [business rule / story / stakeholder decision] | [roles] | [test ids] |
| FR-02 | … | … | … | … |

**Interface contracts** — every operation the feature exposes or consumes. If the feature has no interface, write `N/A — <reason>` and skip the table.

| Operation | Input | Output | Error shape | Authorisation | Idempotency | Timeout / retry |
|---|---|---|---|---|---|---|
| [operation name] | [fields, types, required/optional] | [fields, types] | [error code + message key] | [role → allowed / denied] | [key + behaviour on replay] | [timeout, retry count, backoff] |

*Rules: every operation states who may call it and what a denial returns; every state-changing operation states its idempotency key and replay behaviour; error shapes are stable and carry the copy key from C2.*

**Non-Functional (NFR)** — targets are set here and are the contract; they become verification gates and are not renegotiated later. NFRs that genuinely do not apply are written `N/A — <reason>`, never left as an unfilled placeholder.

- **Performance** — [p95 latency ≤ … ms per operation; throughput ≥ … rps; payload ≤ … KB per screen].
- **Scalability** — [expected load growth (rows, concurrent users, sessions/peak); known limits; what breaks first].
- **Security & Privacy** — [AuthN/AuthZ rule per operation — every gate enforced server-side, never only in the UI; PII fields stored (list); encryption at rest/in transit; rate limiting on public/submission paths].
- **Reliability** — [SLO/SLA; retry/backoff policy; idempotency rule for every state-changing operation; behaviour on provider failure; rollout plan — flag, staged exposure, and rollback/kill switch for this feature].
- **Observability** — [logs (what, never raw PII), metrics, traces, alerts with thresholds; analytics events use approved names only].
- **Compatibility** — [browsers/devices/OS per the support matrix; interface versioning policy; minimum supported versions and the fallback for anything older].
- **Localization / Accessibility** — [target WCAG level, automated scan as a gate; languages: primary + any second; RTL mirroring; string externalisation — no inline copy in components]. Also record: collation and sort order for non-Latin scripts · transliteration of personal names · localized URL/slug policy · which numeral system each locale uses · date, time, and currency formatting rules · translation review owner · fallback language owner.

### A4. User Stories (complete set)

**Format (every story, no exceptions):**

```
US-xx
Story:      As a <role>, I want <capability>, so that <value>.
Acceptance: Given <precondition> / When <action> / Then <observable outcome>
            (every criterion observable and automatable, or explicitly marked manual:<reason>)
Priority:   Must / Should / Could / Won't (MoSCoW)
Links:      FR-xx · SCR-xx · TAB-xx/CMP-xx · test ids (unit | integration | e2e | a11y | manual)
```

**Consistency rules:** one capability per story ("A and B" is two stories) · no implementation wording in the story sentence · exactly one role per story, taken from the A1 roles table · acceptance criteria reference user-visible messages by their copy key from the C2 registry, and the criterion and the registry must not diverge · a story with no FR link is not ready · IDs are never reused — retired stories keep their ID.

**Coverage — all roles and states** (roles listed in A1):

**Primary happy path**

| ID | Story | Acceptance (Given/When/Then) | MoSCoW | Links |
|---|---|---|---|---|
| US-01 | As a [role], I want [capability], so that [value]. | G: … / W: … / T: … | Must | FR-xx · SCR-xx |
| … | | | | |

**Alternate paths** (partial completion, cancel, back, resume)

| ID | Story | Acceptance | MoSCoW | Links |
|---|---|---|---|---|
| US-02 | … | … | … | … |

**Error / recovery** (validation failure, network failure, permission denied)

| ID | Story | Acceptance | MoSCoW | Links |
|---|---|---|---|---|
| US-03 | … | … | … | … |

**Admin / back-office** (if any)

| ID | Story | Acceptance | MoSCoW | Links |
|---|---|---|---|---|
| US-04 | … | … | … | … |

**Accessibility** (e.g., "As a screen-reader user, I want …")

| ID | Story | Acceptance | MoSCoW | Links |
|---|---|---|---|---|
| US-05 | … | … | … | … |

**Empty / first-time user**

| ID | Story | Acceptance | MoSCoW | Links |
|---|---|---|---|---|
| US-06 | … | … | … | … |

*Rule: if a story's behaviour differs between roles, split it into one story per role — never one story describing both vaguely. Entitled capabilities state the non-entitled role's alternative behaviour (no dead ends).*

**Traceability matrix** — one row per FR. No orphan rows in either direction; an FR with no story is either planned or explicitly deferred, and a story with no FR is not ready.

| FR | Stories | Screens | Tables / components | Tests | Coverage |
|---|---|---|---|---|---|
| FR-01 | US-01 | SCR-01 | TAB-01 · CMP-01 | [test ids] | [complete / partial — why] |
| FR-02 | … | … | … | … | … |

### A5. Rules & Notes

- **Business rules** — validation, quotas, limits, rounding, currency:
  - [Rule 1 — e.g., field X is required, validated as Y, error message Z (exact approved copy, copy key)]
  - [Rule 2 — e.g., limit/quota N per role; what happens at the limit]
- **State machine / lifecycle** — allowed transitions only:

| State | Meaning | Allowed next states |
|---|---|---|
| [e.g., `draft`] | [meaning] | [`active`, `retired`] |
| [`active`] | [meaning] | [`suspended`, `retired`] |

| From → To | Trigger | Guard / rule |
|---|---|---|
| [draft → active] | [trigger] | [condition that must hold] |

  *Terminal states: [list] — immutable except by [role/action]. Screen-level states are defined in C2; this table is the entity/business lifecycle.*
- **Data retention & audit**

| Data element | Retention | Deletion mechanism | Audited | Notes |
|---|---|---|---|---|
| [element] | [period or "until account closure"] | [how it is removed] | [yes/no] | [notes] |

  *Audit trail: what is logged, who can read it, and for how long.*
- **Open questions** — each resolves into a `DEC-xx`; none may remain at approval:

| ID | Question | Owner | Due date | Decision |
|---|---|---|---|---|
| OPEN-01 | [question] | [name] | [date] | [→ DEC-xx / pending] |

  *Rule: a question discovered during build is added here with an owner and due date before any behaviour changes.*
- **Assumptions & risks** — with owner, trigger, and mitigation:

| ID | Assumption / risk | Severity | Trigger / early signal | Owner | Mitigation |
|---|---|---|---|---|---|
| RISK-01 | [risk] | [high / medium / low] | [observable signal that the risk is materialising] | [name] | [mitigation / early check] |

- **Decisions log** (ADR-style — one row per decision; changes to approved behaviour are recorded here, never made silently):

| Date | ID | Decision | Rationale |
|---|---|---|---|
| [date] | DEC-01 | [decision] | [why; alternatives rejected] |

---

## B. Database

> *Skip rule: if the feature stores no data, replace this section with `No persistence — <one-line justification>`. Do not fabricate tables.*

### B1. Design, Diagrams & Naming

**Target data store** — [engine]. Types below use generic notation; adapt to the engine's dialect without changing the semantics.

**ER diagram** — entities + relationships (1:1, 1:N, M:N):

*[Insert the diagram here — any readable format (image or export).]*

| Relationship | Cardinality | Description |
|---|---|---|
| [entity A] → [entity B] | 1:N | [one A has many B] |
| [entity B] ↔ [entity C] | M:N | [via join table `b_c`] |

**Table specs** — one block per table:

#### `[table_name]` — [purpose in one line]

| Column | Type | Null | Default | Description |
|---|---|---|---|---|
| `id` | [uuid / bigint — see naming conventions] | no | — | Primary key |
| `user_id` | uuid | no | — | FK → `users.id` |
| `is_active` | boolean | no | `true` | [meaning] |
| `created_at` | timestamp with time zone | no | current timestamp | [meaning] |
| `updated_at` | timestamp with time zone | no | current timestamp | [meaning] |
| `deleted_at` | timestamp with time zone | yes | `null` | Soft delete marker |

**Naming conventions (enforced consistently):**
- Tables: `snake_case`, **plural** (e.g., `user_sessions`)
- Columns: `snake_case`, **singular** (e.g., `created_at`)
- Primary key: `id` — type `[uuid / bigint]` and rationale: [why this key type]
- Foreign key: `<referenced_table_singular>_id` (e.g., `user_id`)
- Booleans: `is_*` / `has_*` (e.g., `is_active`)
- Timestamps: `created_at`, `updated_at`, `deleted_at` (soft delete)
- Indexes: `idx_<table>_<columns>` — for composite indexes, column order is significant and must be written in the order it is queried
- Constraints: `fk_`, `uq_`, `ck_` prefixes
- **Soft delete + uniqueness:** a unique constraint on a soft-deleted table must exclude deleted rows (partial unique index `WHERE deleted_at IS NULL`, or an equivalent) — otherwise "delete then re-create" fails silently at write time

**Indexes & constraints** — every entry states its reason:

| Name | Type | Table (columns) | Reason |
|---|---|---|---|
| [PK] | primary key | [table (`id`)] | identity |
| `fk_<table>_<ref>` | foreign key | [table (`x_id`) → ref (`id`)] | referential integrity |
| `uq_<table>_<cols>` | unique | [table (cols)] | [business rule it enforces] |
| `idx_<table>_<cols>` | index | [table (cols, in query order)] | [query it serves] |
| `uq_<table>_<cols>_active` | partial unique | [table (cols) WHERE `deleted_at` IS NULL] | [allows re-creation after soft delete] |
| [check constraint] | check | [table (cols)] | [rule enforced] |

**Migrations** — forward + rollback plan; data backfill strategy:
- Forward: [migration steps in order]
- Rollback: [exact reverse steps; what happens to data written between]
- Backfill: [strategy for existing rows; batch size; verification query]
- Expand/contract: destructive changes (drop, rename, type change) are split into additive steps first and only removed in a later release; rollback never drops data that a rollback release cannot restore — destructive steps are forward-only with a documented recovery path
- Impact: [lock behaviour on large tables, expected duration, whether it blocks writes]

**Volumes & growth** — [estimated rows/year per table; growth driver; partitioning/archival trigger if needed — state the threshold, not "later"].

---

## C. UI/UX

> *Skip rule: if the feature has no user interface, replace C2 with `No UI — <one-line justification>`. Do not fabricate screens. C1 still applies if the feature consumes shared components.*

### C1. Design Tokens & Theming

*Rule: components consume tokens only — zero hardcoded style values. The project token file is the single source of truth for shared values; **this section records the tokens this feature uses and any feature-specific additions** (each addition needs a rationale). No feature redefines a shared token — a shared token change is raised against the project token source, not patched locally.*

- **Color** — shared tokens this feature consumes, plus feature-specific additions (mark the source):

| Token | Value | Usage | Source | Contrast vs. surface |
|---|---|---|---|---|
| `--color-primary` | [value] | [usage] | shared | [ratio: …:1] |
| `--color-danger` | [value] | [errors, destructive] | shared | [ratio] |
| `--color-surface` | [value] | [surfaces] | shared | — |
| `--color-text-muted` | [value] | [secondary text] | shared | [ratio ≥ 4.5:1] |
| `--color-<feature-token>` | [value] | [usage] | **feature-specific** | [ratio] — [rationale for the addition] |

- **Typography** — font family [family], type scale (`h1..h6`, `body`, `caption`) with sizes/weights/line-heights:

| Token | Size | Weight | Line-height |
|---|---|---|---|
| `h1` | [rem] | [weight] | [ratio] |
| `body` | [rem] | [weight] | [ratio] |
| `caption` | [rem] | [weight] | [ratio] |

- **Spacing** — 4/8px scale (`--space-1..12`): [list values]
- **Radius, elevation, borders** — tokens: `--radius-*`, `--elevation-*`, `--border-*` [values]
- **Motion** — durations (`--motion-fast: 150ms`, `--motion-normal: [ms]`) and easing curves; [reduced-motion behaviour honoured]
- **Breakpoints** — mobile [px] / tablet [px] / desktop [px] / wide [px]
- **Theming** — light/dark mode, high-contrast, brand overrides; themes switch at **token level**, never per-component conditionals
- **Token format** — [JSON / CSS variables]; one project tokens file as the single source of truth, diff-checked in CI — never duplicated or redefined per component

### C2. Screens, Components & States

- **Screen flows** — one entry per screen, mapped to user stories (A4):

| ID | Screen | Purpose | Wireframe / flow | Stories |
|---|---|---|---|---|
| SCR-01 | [name] | [purpose] | [link] | US-xx, US-xx |

- **Component inventory** — reuse existing vs. new; design-system names:

| ID | Component | Source | Used by screens | Notes |
|---|---|---|---|---|
| CMP-01 | [Button] | existing [design-system name] | SCR-xx | [variants needed] |
| CMP-02 | [custom component] | **new** | SCR-xx | [flagged: needs design-system review] |

- **Screen states** — for **every** screen. Loading has four real types (first load / submit / refresh / load-more) and errors have four places (field / submit / content / background). Component-level states (hover / focus / active / disabled) are **not** listed here — they belong to the interaction spec below.

| State | SCR-01: [screen] | SCR-02: [screen] | Story that owns it |
|---|---|---|---|
| **Loading** | [type(s) + skeleton/indicator; where; can the user still interact?] | | US-xx |
| **Empty** | [layout, approved copy key, action] | | US-xx |
| **Error** | [message + retry; keeps page chrome] | | US-xx |
| **Success** | [normal render] | | US-xx |
| **Partial** | [stale or partial content stays visible + banner on refresh/load-more failure — never block] | | US-xx |
| *(if applicable)* **Offline** | [recorded offline message] | | US-xx |
| *(if applicable)* **Gated** | [lock treatment, CTA, landing after sign-in — never a dead end] | | US-xx |

  *Decision rules (default wherever no behaviour is decided): error on one field → inline at that field; blocked submit → form-level summary, never a toast; first load fails → content-area error + retry; refresh/load-more fails with content on screen → keep content + banner; background failure → invisible or minimal note; empty is a success type with its own layout/copy/action.*
- **Component states & interaction spec** — hover / focus / active / disabled for every interactive element; complete keyboard navigation path (tab order, shortcuts, focus-visible treatment); disabled states state the condition and the locked look.
- **Responsive behavior** — layout shifts per breakpoint: [mobile: …; tablet: …; desktop: …]
- **Accessibility conformance checklist** — the target WCAG level is a gate; every line is checked, not assumed:

  - [ ] Text contrast ≥ 4.5:1 (large text and UI component boundaries ≥ 3:1) — ratios recorded in C1
  - [ ] Target size ≥ [24×24 CSS px minimum, 44×44 recommended]
  - [ ] Reflow — no horizontal scrolling at [320 CSS px wide] except intentional data tables
  - [ ] 200% text zoom without loss of content or function
  - [ ] Visible focus indicator on every interactive element, never removed
  - [ ] Keyboard — complete path through the flow, no traps, logical focus order
  - [ ] Forced-colors / high-contrast mode — information still conveyed
  - [ ] Reduced motion honoured
  - [ ] Dynamic status changes announced to screen readers
  - [ ] Form errors identified in text and tied to their field — never colour-only
  - [ ] Every control has an accessible name; meaningful images have alternative text
  - [ ] Language of parts marked where mixed-language content exists

  *Per-screen findings and the checklist result are recorded in the verification report for this feature.*
- **Copy & microcopy registry** — the single source of truth for this feature's user-visible strings. Acceptance criteria reference these by key; the criterion and this registry must not diverge.

| Copy key | Exact string | Used in (screen / state) | Notes |
|---|---|---|---|
| `ERR_<name>` | [exact approved message] | SCR-01 / Error | [locale variants] |
| `EMPTY_<name>` | [exact approved message] | SCR-01 / Empty | |
| `CTA_<name>` | [exact approved message] | SCR-01 | |
| `OFFLINE_<name>` | [exact approved message] | SCR-01 / Offline | |

  *Localization notes: layout direction, numeral system, date/time/currency formatting, collation for non-Latin scripts, transliteration of personal names, localized URL/slug policy, translation review owner, fallback language owner.*
- **Prototype link** — [link to wireframes / interactive prototype] + version [vX.Y]
