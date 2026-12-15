# Development Plan — [Product Name] ([Platform])

**Interpretation / assumptions (confirm before execution):** The product ships **what the approved user stories describe, and nothing else**. No unapproved features, no redesign, no copy rewrites, no "while we're here" improvements. All defined personas are in scope from the first wave. Because nothing is built yet, every behaviour is decided and recorded in this plan before it is implemented — nothing is inherited from an earlier product, and no gap is filled by assumption.

**Guardrails (non-negotiable, apply to every phase)**
- **Conformance is the definition of done** — an approved requirement, story, or specification passes on every environment, configuration, and persona in the support matrix. Not "it renders".
- Preserve business rules, validations, error messages, copy, navigation, permissions, and data models verbatim once approved.
- Ambiguity → logged as `Needs confirmation` and escalated; engineers do not decide product behaviour.
- Licensing: every dependency must satisfy **the project's licensing rule** ([e.g., free for commercial use]) and be compatible with the full support matrix ([permissive licences preferred; copyleft, paid, or free-tier-limited options flagged `Needs confirmation`]).
- **The mandated stack recorded in Phase 3 is fixed.** No substitution without a recorded change-control decision.
- **Every artifact is traceable:** `REQ-xxx` → `US-P1-xxx`/`US-P2-xxx`/`US-X-xxx` → `FEAT-xxx` → `SPEC-xxx` → dependency → token → module → test.
- **Keep it simple:** plain functions and components, server-side by default, no dependency-injection container, no state library beyond the mandated one, no speculative abstraction layer.
- **Every persona, always.** Every capability decision states what each persona gets. A capability with no decided behaviour for a persona is a gap, not an accident.
- **Every addition, modification, retirement, or improvement passes through Decision Intake & Routing.** The default destination is the backlog.

**ID conventions**

| Prefix | Meaning | Example |
|---|---|---|
| `REQ-xxx` | Requirement (capability or rule) | `REQ-014` |
| `US-P1-xxx` | User story — **persona 1** ([e.g., the unauthenticated visitor]) | `US-P1-005` |
| `US-P2-xxx` | User story — **persona 2** ([e.g., the authenticated user]) | `US-P2-004` |
| `US-X-xxx` | User story — **cross-persona** (states both behaviours) | `US-X-002` |
| `FEAT-xxx` | Feature (a coherent slice of the product) | `FEAT-07` |
| `SPEC-xxx` | Technical specification for a feature | `SPEC-07` |
| `INT-xxx` | Intake request (Decision Intake log) | `INT-031` |
| `DEC-xxx` | Recorded decision (baseline, entitlement, exception) | `DEC-004` |

---

### Phase 1 — Requirements Analysis & Specifications (the WHAT & WHY) → `phase-1/REQUIREMENTS.md`

**Purpose:** turn the idea into a complete, approved, testable statement of **what the product must do** and **what quality it must meet** — before any design or build decision is taken. This document is the scope source of truth: every later phase cites it, and Phase 5 verifies against it.

**Deliverables (all are sections of `REQUIREMENTS.md`):**

*Analysis*

1. **Project overview** — what the product is, what it is for, who it serves, the success criterion (every approved user story passes for **every** persona on the support matrix), and an explicit out-of-scope list.
2. **Starting point — a product not yet built** (record it explicitly, so nobody plans against an existing system): there is no codebase, no users, and no data. What exists is the idea, the approved scope, and [any brand, content, or prototype inputs]. From that, build the **target-state inventory** — everything the product *will* have:
   - **Entry-point inventory** — every addressable entry point the product will expose, with purpose, persona access, and data dependencies. Baseline: [N] entry points ([list them]); a new entry point enters only via Decision Intake.
   - **Feature inventory** — [each feature area] and the stories it covers.
   - **Data & content inventory** — every entity the product will store, its fields, its owner, and its source of truth; where content will live ([e.g., in-code static data, files, an external system]). [The module or system that will hold the official copy] is the single source of truth for [the official statements it holds].
   - **Content readiness** — [catalogue, structured content, and official copy] that must be authored or supplied before the product is useful, with an owner and a delivery date for each.
   - **Planning inputs** — [idea notes, prototypes, brand assets, stakeholder decisions] and their authority (binding vs. advisory).
3. **Audience & goal analysis — personas** — the people the product serves, and what each of them must be able to do:

   | | **Persona 1** (`US-P1-xxx`) — [e.g., unauthenticated visitor] | **Persona 2** (`US-P2-xxx`) — [e.g., authenticated user] |
   |---|---|---|
   | Label | [label in the product's language] | [label in the product's language] |
   | Who | [A prospective user who arrives through search, a referral, or a shared link] | [A registered user with an account, an identity, and (optionally) entitlements, progress, history] |
   | Primary goal | [Understand what the product offers and try before committing] | [Use the product fully, track progress, manage the account] |
   | Capabilities | [Browse public content, preview trial content, create an account, sign in] | [Everything persona 1 can do, plus entitled content, progress, saved items, history, profile] |
   | Restrictions | [No personal data stored beyond what they explicitly submit; no progress, no history, no entitlement] | Scoped by entitlement (what they bought / were granted / signed up for) |
   | Key question the design must answer | "What do I get before I register, and what is the next step?" | "Where was I, what did I finish, what do I own?" |

   **Persona rules**
   - Every story carries **exactly one** persona tag. `US-X-xxx` stories state the behaviour for **every** persona explicitly.
   - A capability is either **public**, **gated** (persona 2 only) or **partially gated** (preview content for persona 1). Every gated capability states persona 1's alternative behaviour — a dead end is a failure.
   - Entitlements are **additive**: persona 2's capability set is a superset of persona 1's. Any exception must be a recorded `DEC-xxx`.
4. **Support matrix** — the environment × configuration contract the product is built and tested against: [runtimes, engines, operating systems, device classes], minimum viewport or window size, minimum supported versions, and the fallback for anything older. Every Phase 2 story and Phase 5 check is evaluated against this matrix.
5. **Constraints** — runtime, language, and framework versions, the licensing rule, the mandated stack (Phase 3), the no-scope-change rule, deployment target and constraints, and content/legal constraints (official copy, layout direction, privacy of personal data).
6. **Integration path classification** — every third-party or internal system gets one of: `client library / embedded component / API via our own backend layer / server-side only / none → escalate`. The candidate list is fixed per project — typical entries: **authentication & session provider, one-time-code or messaging provider, transactional email, payment provider, media hosting/delivery, analytics, error monitoring, content source, customer-support channel** ([add or remove per product]). A `none` on a business-critical integration ([e.g., payments, authentication, media delivery]) is a **Phase 1 exit blocker** — escalated immediately, never discovered during the build.
7. **Scope baseline** — one page, signed by PO + TL: definition of done (story conformance, every persona); delivery unit (continuous delivery in waves, not a single cutover); explicit non-goals (the guardrails); the commercial constraints (what must not ship broken: [list, e.g., payments, entitlements]); cost model (the approved numeric targets). Every `FEAT-xxx` references it; changes only via Decision Intake.
8. **Change-control note** — how new requests and dependency substitutions are diverted to the backlog/decision log (see **Decision Intake & Routing**).

*Specifications*

9. **Requirement catalogue (`REQ-xxx`)** — one row per requirement: ID · statement · source ([idea / constraint / stakeholder decision]) · priority (P0/P1/P2) · personas affected · planned story(ies) · status (Approved / Deferred). Alongside it, a **glossary**: [term in each language used / definition] for every domain term.
10. **Access & entitlement model** — the single source of truth for what each persona gets:

    | # | Capability | Persona 1 | Persona 2 | Gate |
    |---|---|---|---|---|
    | [n] | [capability] | [Full / Preview / Not available] | [Full / Not available] | [Public / partially gated / **Persona 2** / public → merged on sign-in] |
    | … | … | … | … | … |

    Cover, at minimum: public informational surfaces; catalogue and detail surfaces; the preview (trial) portion of gated content; the entitled portion; sequencing or unlocking rules; progress and history; saved items; every step of any transaction flow (browse, pending collection, checkout and payment, order history — if the product sells); profile management; public submission forms; session persistence and cross-device continuity; and any capability whose inclusion is still undecided (marked `Needs confirmation` → backlog unless PO approves).
11. **Non-functional requirements** — the quality bar every surface must clear:
    - **Accessibility:** [the accessibility standard and level the product targets] is the target; the automated accessibility scan is a gate, not a decoration; manual checks cover focus order, keyboard traps, reduced motion, and screen-reader announcement of dynamic content.
    - **Performance:** the numeric targets are set here and are the contract — [startup or response time, rendering and interaction metrics, layout stability, payload size per entry point, asset weight], measured on **[N] named reference devices** across the full support matrix (e.g., [metric] ≤ [value] at the [percentile], [payload] ≤ [size] per entry point). They become the Phase 5 gates and are not renegotiated later.
    - **Discoverability & content:** [where the platform has a discovery mechanism] every public entry point has unique metadata, a canonical address, and preview data; the platform's discovery artifacts ([e.g., a sitemap]) are generated; structured data is added where the surface type supports it.
    - **Platform & viewport:** the support matrix is the contract; each supported combination is exercised at least once per release.
    - **Release blockers:** broken registration, sign-in, payment, entitlement, or core functionality; error-free session rate below the target; any accessibility non-conformance on a core journey; any data loss.
    - **Security & privacy:** personal data is the sensitive surface — list every personal-data field the product will store and where (e.g., the profile, transactional records), with collection minimisation, retention, deletion/export on account closure, and the consent gate before first submission ([the linked story]). **Never permitted:** broken authentication or session handling, insecure token storage, injection and cross-site scripting, cross-site request forgery on state-changing operations, missing rate limiting on sign-in/verification/public forms, unvalidated file uploads, plaintext secrets in the repository or client bundle, and dependencies with unresolved security advisories. Session, payment, and personal-data handling must be **no weaker** than the approved specification; a stronger posture needs a recorded exception. A security requirement that changes product behaviour is raised as an **explicit approved change** — never slipped in under the "security" label. The security owner approves exceptions and how disclosure is logged.
    - **Content governance:** official statements ([identity, mission, legal notices]) live only in [the designated single-source module]; the product never hardcodes a second copy — the rule is written into that module's header comment. The content owner approves any change to an official statement; the change is recorded in the intake log (type G). Copy rules: terminology consistency, correct punctuation and numerals for the script(s) in use, no mixed-direction artefacts, and a defined fallback language for unmapped strings. Catalogue and structured content are content data — their source of truth (in-repository data files or an external content system, per Phase 3) is fixed once and referenced by everything else.
12. **Traceability rules** — `REQ-xxx` → ≥1 `US-xxx` → ≥1 `FEAT-xxx` → ≥1 `SPEC-xxx` → ≥1 test. No orphans in either direction: every requirement has at least one planned story (or an explicit deferral), and every story traces back to a requirement.

**Exit criteria:** every requirement ID'd, prioritised, and either planned or explicitly deferred; personas and the entitlement model defined; support matrix and non-functional targets approved; integration path classification 100% complete with no unresolved `none` on a business-critical integration; scope baseline signed.

---

### Phase 2 — User Stories & Feature Requirements (the WHAT) → `phase-2/USER-STORIES.md`

**Purpose:** the canonical statement of what the product must do, written from the user's point of view, testable, and traceable to the requirement catalogue. This phase produces **`phase-2/USER-STORIES.md`** — one document containing the story catalogue, the per-feature specifications, the feature index, and the traceability matrix. It works from the personas and entitlement model defined in Phase 1's `REQUIREMENTS.md`.

#### 2.1 Canonical story format (every story, no exceptions)

```
US-<P>-<nnn>            P ∈ {P1 persona 1, P2 persona 2, X cross-persona}
Story:      As a <persona>, I want <capability>, so that <benefit>.
Rules:      1 capability per story · no implementation wording · no compound "and"
Acceptance: Given <precondition> / When <action> / Then <observable outcome>
            (minimum 1 criterion; every criterion observable and automatable or
             explicitly marked manual:<reason>)
Links:      REQ-xxx · FEAT-xxx · Test ids (unit | e2e | a11y | manual)
Priority:   P0 must-ship | P1 should-ship | P2 nice-to-have
Status:     Draft → Review → Approved → Implemented → Verified → Released
            (only Approved stories may enter an implementation wave)
```

**Consistency rules (enforced, not aspirational)**
1. **Format** — every story uses the block above, in this order, with these headings. No free-form prose stories.
2. **One capability per story.** "[Do this] and [get that]" is two stories.
3. **No implementation wording** — no framework names, "API", "component", "query", or "cookie" in the story sentence. Behaviour only.
4. **Primary-language copy** — acceptance criteria reference the exact user-visible message in [the product's primary language]; the message lives in one constants module, never inline in a component.
5. **Testability** — every story links to ≥1 test id before it can be `Approved`. A story with no automatable criterion carries `manual:<reason>`.
6. **Traceability** — `US-xxx` → ≥1 `FEAT-xxx` → ≥1 `REQ-xxx` → ≥1 test. A story with no requirement link is not ready.
7. **No silent persona drift** — if a story's behaviour differs between personas, it is split into one story per persona, or an `X` story with an explicit outcome for each. Never one story describing both vaguely.
8. **ID hygiene** — IDs are never reused. A retired story keeps its ID, moves to `Retired`, and records the `INT-xxx` that retired it.
9. **Coverage** — every entry point in the Phase 1 inventory maps to ≥1 story; every story maps to ≥1 entry point. Orphans are a Phase 2 exit failure in both directions.
10. **Definition of Done per story** — acceptance criteria pass on the full support matrix; every persona's behaviour verified; accessibility checks pass for the surface; analytics event (if any) matches the taxonomy; no unapproved behaviour change; story marked `Verified` with an evidence link.

#### 2.2 Story catalogue (baseline — extended only through approved intake)

**Persona 1 — `US-P1-xxx`**

| ID | Story | Acceptance (Given / When / Then) | Pri | Links | Test |
|---|---|---|---|---|---|
| US-P1-001 | As a <persona 1>, I want <capability>, so that <benefit>. | G: <precondition> / W: <action> / T: <observable outcome> | [P0/P1/P2] | REQ-xxx · FEAT-xx | e2e:<id> · unit:<id> |
| … | … | … | … | … | … |

Coverage to consider: the entry surface; browse and filter the catalogue; open a detail surface; preview trial content; a clear path when hitting gated content; create an account; sign in; verify with a one-time code; reset a password; [transact as a visitor]; submit an enquiry; know what happens to submitted data.

**Persona 2 — `US-P2-xxx`**

| ID | Story | Acceptance (Given / When / Then) | Pri | Links | Test |
|---|---|---|---|---|---|
| US-P2-001 | As a <persona 2>, I want <capability>, so that <benefit>. | G: <precondition> / W: <action> / T: <observable outcome> | [P0/P1/P2] | REQ-xxx · FEAT-xx | e2e:<id> · unit:<id> |
| … | … | … | … | … | … |

Coverage to consider: a personal dashboard; edit details; acquire an entitlement; automatic progress saving; resume from where the user stopped; sequencing enforced; history of completed items; saved items; [checkout, payment, and order history]; sign out; session persistence and cross-device continuity; keyboard and screen-reader use of authenticated surfaces; [undecided capabilities, marked `Needs confirmation`].

**Cross-persona — `US-X-xxx`**

| ID | Story | Acceptance (Given / When / Then) | Pri | Links | Test |
|---|---|---|---|---|---|
| US-X-001 | As any user, I want <capability>, so that <benefit>. | G: <precondition> / W: <action> / T: <outcome for persona 1, and outcome for persona 2> | [P0/P1/P2] | REQ-xxx · FEAT-xx | e2e:<id> · a11y:<id> |
| … | … | … | … | … | … |

Coverage to consider: consistent navigation (with the per-persona delta); correct layout direction; theme switching; responsiveness across device sizes; discoverable and shareable public surfaces.

#### 2.3 Per-feature specification

For every `FEAT-xxx`, a section in this document following the same discipline as the story catalogue: purpose, related stories, business rules and validations, application flows (main / alternate / exception, with pre- and postconditions), interfaces and dependencies (entry points, server functions, integrations, and the **behaviour for each persona**), non-functional notes (the Phase 1 targets — nothing beyond them), open questions and assumptions (`Needs confirmation` → `INT-xxx`).

#### 2.4 Feature index and sizing

A list of every `FEAT-xxx` with an S/M/L sizing column (entry-point count × persona coupling × integration bucket) — the input to wave planning and to the effort estimate behind every scope decision.

#### 2.5 Traceability matrix and coverage

The matrix `REQ-xxx` → `US-xxx` → `FEAT-xxx` → `SPEC-xxx` → entry point → dependency → token → test, extended by Phase 3 as each feature is specified, plus the **entry-point-to-story coverage check** — every entry point in the Phase 1 inventory has ≥1 story; every story has ≥1 entry point.

**Output rules:** consistent headings and IDs; facts separated from assumptions; no invented requirements; unknowns marked `Needs confirmation`; every story conforms to the Phase 2.1 template.

**Exit criteria:** every `REQ-xxx` maps to ≥1 story; every entry point covered; every story has ≥1 acceptance criterion and ≥1 test link; every persona's behaviour stated for every capability; all ambiguities listed as `INT-xxx`; no orphan stories in either direction.

---

### Phase 3 — Technical Specification (the HOW we will build) → `phase-3/TECHNICAL-SPEC.md`

**Purpose:** record how each feature will be implemented — before any code is written — and fix the engineering contract the rest of the plan depends on: the stack, the architecture, the module boundaries, and the per-feature contracts. Nothing exists yet, so every specification is a contract `to build`: it states what the code must do, and the implementation is later checked against it (Phase 5). The Phase 1 requirements and the Phase 2 story set are the behavioural source of truth; this phase expresses them, and never invents behaviour of its own.

#### 3.1 Stack, dependencies & licensing

**Mandated stack (fixed — not open for selection)**

| # | Capability | Mandated technology | Role |
|---|---|---|---|
| 1 | Framework & navigation | **[mandated]** | [Surfaces, navigation, rendering, metadata, streaming] |
| 2 | Language | **[mandated]**, strict mode | Types for domain models, contracts |
| 3 | Styling | **[mandated]** + design tokens | All styling; zero hardcoded values in components |
| 4 | Server-state / data fetching | **[mandated]** for client-side server state; server-side rendering for initial data | Cache, invalidation, optimistic updates |
| 5 | Validation | **[mandated]** | Form and API validation, shared between client and server |
| 6 | Unit/component testing | **[mandated]** | Unit and component tests |
| 7 | End-to-end, visual, accessibility | **[mandated]** (+ accessibility scanning tool) | E2E per story, visual regression, a11y assertions |
| 8 | Icons | **[mandated]** | Icon set |
| 9 | Animation | **[mandated]** — specialised libraries only where a recorded design requires it | Motion per the design system |
| 10 | Media playback | **[mandated, if applicable]** | Player |

**Rules**
- **No substitution.** A different technology may not be used for these capabilities. If a mandated technology genuinely cannot satisfy an approved story, it is escalated as `Needs confirmation` with a written decision — never swapped silently.
- **Compliance check applies to every entry.** For each: licence (must satisfy the project's licensing rule), maintenance cadence, release activity, community evidence, and security screening. A failure is a flagged risk, not a silent replacement.
- **Exact version pinning** in the dependency manifest + committed lockfile, with a compatibility matrix: runtime, language, framework, target environments, and provider SDK requirements.
- **Platform configuration parity:** security headers and policies, [crawler rules and sitemap], [link-preview defaults], environment variables and secrets handling (local env files never committed), analytics/consent configuration, and the localisation/layout-direction root configuration.
- **Behavioural conformance requirements captured once:** analytics event names/parameters; error-monitoring equivalence; consent behaviour; authentication/session behaviour; payment and entitlement behaviour; all identical to the approved story set.

**Selection process for everything else (top 3 required)** — for every capability **not** covered by the mandated stack, evaluate and document **three candidates** using:
- **Licensing:** satisfies the project's licensing rule ([e.g., free for commercial use]; permissive licences preferred; copyleft, paid, commercial-only, or free-tier-limited options flagged `Needs confirmation`).
- **Coverage:** confirmed compatibility with the full support matrix and the required locales.
- **Maintenance cadence:** record last release date and typical interval between releases.
- **Popularity & community:** record stars, dependents, repository activity, and community presence.
- **Stability & fit:** stable API, minimal transitive dependencies, and the smallest surface that satisfies the capability.
- **Security screening:** no unresolved advisories in the package or its transitive dependencies.
- **Total cost of ownership:** for paid services — pricing model, what happens at the product's expected scale, data-export/portability, and the exit cost.
- **Alternatives:** ranked top 3 with a recommended choice and rationale.

Capabilities that require this process (baseline list, confirmed in Phase 1): internationalisation ([primary language] + any second language), authentication/session provider, one-time-code/messaging provider, transactional email, payment provider (if the product sells), media hosting/delivery (if the product plays media), analytics, error monitoring, content/CMS source, customer-support channel, form/anti-spam, and client-side persistence.

**Fallback rule:** if no acceptable option exists for a non-mandated capability, document the server-side approach — **never** change the story's behaviour and **never** substitute a mandated technology. The integration path table (capability → integration path → provider → confirmed support-matrix coverage) completes this section.

#### 3.2 Architecture & codebase design

Target architecture: a **thin, server-first application** on the mandated stack, kept deliberately simple.

- **Execution model** — work runs on the trusted (server) side by default; client-side/interactive code only where interactivity demands it (forms, playback, drawers, theme toggles). No client-side data fetching for data the server already has.
- **Layers**
  - **Content / Data** — the content source of truth (in-repository data files or the external content system selected in 3.1) and the query/mutation functions over it.
  - **Server layer** — server operations (actions, handlers): validation, authorisation, entitlement checks, and persistence. **Every gate lives here.**
  - **Domain layer** — plain, framework-free modules: entitlement rules, progress rules, calculation rules, and the error taxonomy. No UI framework in this layer, so it is unit-testable in isolation.
  - **View layer** — components that render state and emit intent. No business logic, no direct data-source access.
- **Session & auth** — session strategy chosen here ([a secure, non-client-readable session carried on the server side] is the default recommendation); anonymous users are identified by a non-identifying identifier used only to merge their pending collections on sign-in.
- **Entitlement enforcement** — one domain module answers "may this principal access this item?" and is called from the server layer. The UI never decides access; it only renders what the server allowed.
- **Data access** — the backend shape is decided here: our own data store behind server operations, or an external provider's API consumed server-side. The client never talks to a third-party API directly when a secret is involved.
- **Structure** — set the repository convention once, here, and keep it unchanged for the build. A typical layout, in order of dependency (outer layers depend on inner ones, never the reverse):
  - **Entry-point layer** — route entries, layouts, metadata, handlers; each entry is thin and delegates to a feature.
  - **`features/<feature>/`** — one folder per feature: *screens* (entry-point-level surfaces), *components*, *state adapters* (data and local state), *logic* (pure domain logic), *schema* (validation), *data* (feature data and queries), *types*, *utils* (feature-local helpers).
  - **Shared components** — shared primitives (button, input, page header).
  - **Cross-cutting modules** — official copy, configuration, transport client, feature flags.
  - **Global types** and **global helpers**.
- **Cross-cutting specs** — error/loading/empty conformance per entry point, the entitlement matrix enforcement points, offline behaviour (product is usable read-only on a stale connection, with the recorded message), analytics event taxonomy, error monitoring, environment configuration (preview/staging/production), and feature flags.
- **Content seeding workstream** — the product starts empty: [catalogue, structured content, and official copy] must exist before it is useful. [The content owner] authors or supplies them, and they are loaded through a repeatable, scripted seeding process: design document here, an **automated rehearsal harness** in the test suite, execution before the first production wave, and a CI gate forbidding destructive operations on seeded data.
- **Quality baseline** — lint rules and type strictness as gates; lint, typecheck, unit tests, and visual tests run on every merge; the end-to-end + accessibility-scanning suite is part of CI, not a manual step.
- **Prove the pattern** — one vertical slice end-to-end, covering **every persona**: an anonymous user browses → hits gated content → registers → consumes it → progress is recorded → signs out → signs in and finds progress intact. This slice proves the execution model, the session model, the entitlement model, and the test harness before the feature work scales.

**Design principles**

| # | Principle | How it applies here | Why (traceable to) |
|---|---|---|---|
| P1 | **Separation of concerns** | The layer split is absolute: views render state and emit intent; server/domain modules hold rules; the data layer owns access. One file, one reason to change. | The layers above; unit-test quality baseline |
| P2 | **Dependency inversion** | Domain and view code depend on small contracts (plain types and functions), never on a provider SDK directly. Implementations are injected as arguments or module exports — no DI container. | The layers above; the no-substitution rule (the swap point is isolated) |
| P3 | **Interface segregation** | One narrow contract per capability (e.g., `auth`, `entitlement`, `progress`, `analytics`, `errors`) — no god-object `AppServices`. | The capability list |
| P4 | **Layered architecture, strict downward dependencies** | `views → domain → server → data`. No upward imports; shared layers never import features. | The structure above; boundary rules below |
| P5 | **Open/closed via features** | New functionality = a new `features/<feature>/` folder; shared code grows only through Decision Intake. | Intake default-backlog; guardrails |
| P6 | **Convention over configuration** | Fixed naming and folder conventions so reviews are mechanical. | Phase 5 review checklist |
| P7 | **Behaviour is data, structure is uniform** | Per-entry-point behaviour differences recorded in the state matrix are configuration of the uniform mechanisms, never structural forks. | Phase 4 item 9 |
| P8 | **Single source of truth** | Official copy, content data, tokens, strings, entry-point names, entitlement rules — each has exactly one home. | Phase 1 content governance; Phase 4 items 4/8 |
| P9 | **YAGNI / simplicity** | The abstractions below are the **complete allowed set**. No base-class hierarchies, no global store beyond the mandated one, no speculative layers. | Guardrails |
| P10 | **Secure by default** | Secrets and personal data are only touched through the server layer; the client bundle contains no key; entitlement is enforced server-side; sessions use the secure session mechanism; external confirmations (e.g., a payment) are verified with the provider before their effect is recorded. | Phase 1 security requirements |

**Module & package structure — responsibilities and boundaries**

- **Entry-point layer** (`app/` or the platform's equivalent)
  - *route entry* — thin; delegates to the feature's screens
  - *root layout* — language/direction, theme, providers, metadata
  - *handlers* — server operations exposed at an address
- **`features/<feature>/`**
  - `screens/` — entry-point-level surfaces
  - `components/` — feature components
  - `state/` — data and state adapters
  - `logic/` — pure domain logic (entitlement, progress, calculations)
  - `schema/` — validation schemas
  - `data/` — content data + queries/mutations
  - `types/` — feature types
  - `utils/` — feature-local helpers
- **`components/`** — shared primitives
- **`lib/`** — cross-cutting (official copy, configuration, transport, flags)
- **`types/`** — global types
- **`utils/`** — global helpers (layout direction, formatting)

| Layer / package | Owns | May import | Must never import |
|---|---|---|---|
| Entry-point layer | routing, layout, metadata, handlers, composition | `features/`, `lib/`, `components/` | domain logic |
| `features/<f>/screens` | surfaces, orchestration of the feature | its own feature modules, `components/`, `lib/`, `utils/` | other features' internals, provider SDKs |
| `features/<f>/components` | presentation of the feature | its own feature modules, `components/`, `utils/` | server layer, provider SDKs |
| `features/<f>/state` | data access and local state | its own `logic/`, `data/`, `types/` | views, provider SDKs |
| `features/<f>/logic` | pure rules: entitlement, progress, calculations, labels | `types/`, `utils/` | UI framework, data sources, provider SDKs |
| `features/<f>/data` | content and server data access | `lib/`, `types/` | views, provider SDKs in client code |
| `features/<f>/schema` | validation schemas | `types/` | views, provider SDKs |
| `lib/`, `components/`, `utils/` | shared infrastructure | `types/`, `utils/` | `features/`, providers |

**Cross-feature rules:** navigation between features happens through route segments and shared primitives; a component needed by two features is promoted to the shared component layer via Decision Intake — never imported across feature folders.

**Enforcement:** per-folder import-ban lint rules wired into CI; violations fail on every merge.

**Key abstractions and contracts**

- **Content status / action status model** — the code-level form of the Phase 4 item 9 model. One content status plus N action statuses per entry point:
  - content status: `idle`, `loading`, `success`, `empty`, `error`, `offline`
  - action status: `idle`, `busy`, `failed`

  An entry point exposes one content status plus one action status per action it owns (e.g., `submit`, `refresh`, `loadMore`, `checkout`). The view switches on these values — 1 state value → 1 widget configuration; no hidden states from null checks.
- **Entitlement contract** — the single place that answers access questions. It takes a *principal* (a discriminated value with one variant per persona — e.g., an anonymous principal with an optional anonymous identifier, and an authenticated principal with an account identifier) and answers one question per protected resource kind ("may this principal view this content?", "may this principal transact?"). Every call is evaluated server-side. The client receives an already-decided answer.
- **Session contract** — three operations: the current session (absent = anonymous), create a session from credentials, destroy the session.
- **Progress contract** — three operations: read the position within a sequence, record progress on an item, list completed items.
- **Pending-collection contract** (e.g., a cart or a saved list) — an anonymous collection merges into the account on sign-in, and never leaks between principals.
- **Error taxonomy** — a small closed set of domain errors (validation failure, authentication required, not entitled, payment failed, not found, provider unavailable, unknown) mapped per entry point to the recorded surface (inline field error, form-level summary, content-area error, toast/snackbar, or nothing).
- **Analytics & error monitoring** — presenters/server operations log events with names from the approved taxonomy; data modules never log. Errors go to the error monitor with the entry point and principal kind, never with raw personal data.
- **Repository convention** — feature `data/` modules expose typed functions returning a result-or-error and throwing typed domain errors; they import only `lib/` and `types/`.

**Component relations and data flow**

One unidirectional flow, the same for every feature:

**View (user intent) → state adapter → server operation → validation → entitlement check → domain logic → data access → result → status update → re-render**

- **Error taxonomy mapping** per the state matrix: field-level → inline field error; rejected submit → form-level summary (never a toast for a blocked submit — the user loses sight of their input); first-load failure → content-area error with the recorded retry affordance; refresh/pagination failure → keep content plus the recorded banner; background failure → invisible or a minimal indicator.
- **Persona differences** are handled in exactly two places: the session contract (who the principal is) and the entitlement contract (what the principal may see). No third mechanism, and no client-side gate.
- **Analytics/error hooks**: server operations log events with the approved names and parameters; data modules never log (one layer owns analytics).

**Diagrams to produce (this phase)**

| Diagram | Type | Why selected |
|---|---|---|
| Package/dependency structure | Dependency diagram | The boundary rules are this design's core enforcement mechanism — the diagram makes illegal dependencies visually obvious |
| Class contracts | Class/contract diagram | The entitlement/session/progress contracts are the structural model every feature replicates; one exemplar is specified concretely |
| Runtime interaction | Sequence diagram | The gated-content path (anonymous user → sign-up → entitlement → consume) is the most critical runtime path — it exercises persona, session, entitlement, state model, and analytics in one interaction |
| Surface state machine | State-machine diagram | The content-status machine is the behavioural core; it drives the shared state widgets and the Phase 5 state-transition checks |
| Activity | — omitted | The state machine plus the sequence diagram already cover the behavioural logic; an activity diagram would duplicate them |

- **Package/dependency structure:** *[Insert a diagram of the layer and package boundaries: the entry-point layer, the cross-cutting modules, the feature internals, and the direction of every allowed dependency. The shared layers must be shown never importing from features.]*
- **Class contracts (exemplar — one feature; every feature replicates this shape with its own recorded behaviour):** *[Insert a diagram of one feature's presenter/view-model, its data module, and the session, entitlement, progress, and analytics contracts it depends on.]*
- **Runtime interaction (the critical path — an anonymous user hits gated content):** *[Insert a sequence diagram: user opens a gated item → the server operation resolves the principal → the entitlement check returns "not entitled" → the gated surface with the registration prompt is shown → the user registers → a session is created → the approved analytics event is logged → the item is reloaded → the entitlement check returns "entitled" → content and progress are returned.]*
- **Surface state machine (content status, with action statuses noted; per-entry-point transitions follow the state matrix):** *[Insert a state diagram: start → idle → loading → success / empty / error; error → loading on retry; success → refreshing → success, or "failed, keeps content"; success → loading-more → success, or "failed, keeps content"; loading → gated when an entitlement decision denies access; gated → loading when the principal changes; idle → connectivity check → idle for actions that need the network.]*

**Traceability — every design decision to its source**

| Design decision | Derived from |
|---|---|
| Server-first execution, thin route entries | The layers above; the entry-point specs in 3.3 |
| Entitlement enforced server-side only | Phase 1 entitlement model; Phase 1 security requirements |
| Anonymous pending collection merge on sign-in | The linked persona stories (`US-P1-xxx`, `US-P2-xxx`) |
| Session contract with explicit "absent = anonymous" | Phase 1 personas; the session model in 3.3 |
| Content-status / action-status model | Phase 4 item 9 (1 content state + N action states); the state model in 3.3 |
| Error taxonomy → surface mapping | State matrix; the error branches in 3.3 |
| `logic/` holds pure rules, unit-tested | The layers above; unit-test baseline |
| Official copy in one designated module only | Phase 1 content governance; Phase 1 content inventory |
| Captured-fixture integration client | Phase 2/3 fixtures; Phase 5 contract replay |
| Analytics hooks in one layer only, approved names | 3.1 event taxonomy; Phase 5 analytics diff |
| Boundary import bans enforced in CI | The quality baseline; Phase 5 verification |
| Numeric budgets gate CI | Phase 1 performance targets; the CI performance job |

#### 3.3 Per-feature technical specification

For every `FEAT-xxx`, a section in this document:

1. **Entry points & access** — address, grouping, how the surface is produced ([prebuilt / on-demand / streamed]), persona access (`public` / persona 2 / `trial`), guards, and what persona 1 sees where persona 2 sees a different surface.
2. **Data & domain model** — entities and fields ([list every entity]), their relationships, and the ownership of each field (copy vs personal data vs transactional data).
3. **Server contracts** — server operations / handlers / backend endpoints with request shape, response shape, error shape, and the authorisation rule applied to each.
4. **Session & entitlement model** — how a session is created, stored, refreshed and revoked; how an anonymous user is identified; exactly how "gated" is enforced server-side (never only in the UI).
5. **Integration contracts** — for each selected provider: request/response, timeouts, retries, idempotency, and failure behaviour.
6. **State model per entry point** — content state, action states, and the error taxonomy for each (feeds the Phase 4 state matrix).
7. **Content & copy sources** — which module or system holds each piece of copy; the single-source-of-truth rule.
8. **Gaps and conflicts** — where the approved stories are silent, ambiguous, or contradict one another. Each one becomes a `Needs confirmation` → `INT-xxx` and is resolved before implementation. **Gaps are never filled silently.**

**Output rules:** every statement traces to a story, a requirement, or a recorded decision; no invented behaviour; facts separated from assumptions; gaps routed, never filled silently.

**Exit criteria:** every `FEAT-xxx` has a `SPEC-xxx` section; the entity and entry-point inventories reconcile with Phase 1; every gated capability has a named server-side enforcement point; the stack, licences, and version pins are recorded and compliance-checked; zero unexplained gaps.

---

## Decision Intake & Routing (cross-cutting, applies from Phase 2 onward) → `intake/INTAKE-LOG.md`

**Purpose:** a disciplined build lives or dies by what it refuses to do. This section is the **single door** for every request to add, change, drop, or improve anything. Every request gets asked the same questions, lands in exactly one destination, and gets a log line in **`intake/INTAKE-LOG.md`**. Engineers never decide product behaviour; requesters always get an answer with a cost attached.

**Principles**
- **Default answer is "backlog."** The approved story set is the definition of done; a "yes" must justify itself against the wave it delays.
- **Closed-set routing.** Every request lands in exactly one of six destinations. "Park it" is not a destination.
- **No decision without cost.** Any "yes" states what slips — which wave, which date.
- **One intake, one log.** Requests arrive via a [30-minute weekly intake review (PO + TL + requester)], not as ad-hoc interruptions.

**Intake form (every request, 4 lines):** what · why now · requester · cost of *not* doing it.

### Question trees by request type

**A — "Add a new capability" (feature, surface, service)**
1. Is it already covered by an approved story? → **Yes** → it is not new; route to B.
2. Is it required to make an approved story work (a persona path, a provider, an accessible focus order)? → **Yes** → platform/expectation conformance item → Phase 2 spec, allowed.
3. Can the release ship without it? → **Yes** → **Backlog** (post-release).
4. No (business-blocking)? → **Approved scope change**: written PO + TL approval, the Phase 1 scope baseline updated, affected waves re-estimated, slip stated.
5. Does it touch payments, personal data, or authentication? → security owner reviews regardless of destination.

**B — "Modify approved behaviour"**
1. Is it required so the implementation can match the approved story as written? → **Yes** → that is conformance, not a change: proceed under the Phase 2 spec.
2. Visual or copy change? → **Backlog** (visual changes require written approval per Phase 4).
3. Forced by platform, provider, or law (provider requirement, platform deprecation, privacy regulation)? → **Forced change**: minimal compliance, the difference versus approved behaviour is documented, PO approves. No ride-along improvements.
4. "Better but not necessary"? → **Backlog**. Always.
5. Otherwise → **Approved scope change**: written PO + TL approval, the Phase 1 scope baseline updated, affected waves re-estimated, slip stated.

**C — "What to build" (scope selection)**
1. Is it described by an approved story? → **No** → it is not in scope: **Backlog** (or route to A).
2. Commercially or contractually required? ([paid features, advertised items, and live commitments are]) → check before proposing.
3. Credible integration path? (Phase 1 integration column) → `none` + business-critical is already a Phase 1 exit blocker.
4. Effort class S/M/L (Phase 2.4 sizing) → wave assignment.
- **Default: everything in the approved inventory is built, and nothing else.** Adding or removing is a product decision with a traceability entry, never an engineering one.

**D — "Improve/refactor while building" (the engineer temptation)**
1. Does it change observable behaviour? → **Yes** → it is request type B. Stop.
2. Pure internal restructure, behaviour-identical, tests green, inside the feature already being built? → **Allowed**; the reviewer confirms behaviour-identical and notes it in the pull request.
3. Cross-feature refactor? → **Backlog**.
4. Needs a new dependency to feel nicer? → **Phase 3 change control** (mandated stack rule).

**E — "Fill a gap" (the product has no defined behaviour)**
→ `Needs confirmation` per Phase 4 item 9: propose the answer from the decision rules plus the Phase 1 audience/goal → product approves → logged. Gap-filling is a recorded decision, never a silent assumption.

**F — "Access / entitlement change" (between personas / privilege levels)** *(the persona question)*
1. Does this change what **persona 1** can do? → **Yes** → product owner decides, explicitly, with the commercial impact stated; the Phase 1 entitlement model and every affected story are updated in the same change.
2. Does it change what **persona 2** can do? → as above, same rule.
3. Is it forced by a provider (one that only serves authenticated or paying users)? → **Forced change**, documented.
4. Does it affect prices, refunds, or access to already-granted entitlements? → **never decided here** — PO + finance, recorded, and existing entitlements are protected (grandfathering rule).

**G — "Content or copy change"**
1. Does it alter an official statement ([identity, mission, legal notices])? → **the official source is updated by the content owner only**, and the change is recorded; the product never hardcodes a second copy.
2. Does it change a user-visible message referenced by an acceptance criterion? → the story's criterion is updated in the same change; the criterion and the message must not diverge.
3. Translation/terminology change? → content owner + technical reviewer for layout-direction correctness; recorded.

### Routing destinations (closed set)

| # | Destination | Owner | Artifact |
|---|---|---|---|
| 1 | Conformance — proceed | Tech lead | Phase 2 spec |
| 2 | Conformance gap-fill | PO | `INTAKE-LOG.md` + updated story |
| 3 | Backlog (default) | PO | `INTAKE-LOG.md` |
| 4 | Approved scope change | PO + TL (written) | Phase 1 scope-baseline diff + re-estimate |
| 5 | Forced change (external) | PO | Diff record |
| 6 | Dependency change → Phase 3 | Tech lead | Change-control log |

### Governance rules
- **Freeze gates:** after the Phase 4 design proof, only **forced changes** may enter. Everything else waits for the next release.
- **One line per decision:** `INT-xxx | date | requester | type (A–G) | destination | approver | rationale | cost`.
- **Phase 5 check:** zero orphan requests — every intake line has a destination, every "yes" has an approval and a stated slip.

### Wiring into the other phases
- Phase 1 §8 (change-control note) → points here.
- Phase 2 "Open questions" → unresolved items become `INT-xxx` entries.
- Phase 3 "Gaps and conflicts" → routed through **this** section — it is the front door; Phase 3 remains the specialist back end for dependency and contract changes.

**Exit criteria:** every request logged with exactly one destination; zero unclassified; freeze respected; every approved scope change has an updated Phase 1 scope baseline and a re-estimate.

---

### Phase 4 — UI/UX & Design System → `phase-4/DESIGN-SYSTEM.md`

**Purpose:** define a single design layer that faithfully expresses the product's visual identity across the support matrix, and settle the presentation decisions the platform forces on us — [the themes the product supports], layout direction, [dense vs. compact, desktop-first vs. mobile-first], page chrome vs. content density — explicitly and once, grounded in the product's idea, goal, and target users.

**Scope note:** this phase does **not** decide *what* the product's visual identity is. The approved [brand / visual identity] is the source of truth; audience/goal analysis decides only *how* that identity is expressed per viewport and theme. Changes to the identity itself go to the backlog and require written approval.

1. **Identity audit** — inventory the approved [brand / visual identity]: colours, typography, spacing, icons, shapes, elevation, motion, and asset formats. List what it does **not** yet define — empty/loading/error states, [each supported theme], layout-direction behaviour, layouts, component variants, permission/notification prompts, transaction states, and offline states. Every gap becomes a design decision recorded in this phase. [Where a tooling script generates or verifies part of the system (e.g., the type scale), that script is the backbone, not a starting point.]
2. **Audience & goal alignment** — the personas and the product's purpose (Phase 1). Used **only** to pick presentation strategy: one consistent system, or persona-specific density (a visitor browsing vs. a user working). Record the decision with rationale.
3. **Theming strategy** — the token system (design tokens + [the styling system's theme mechanism]): colour roles, type scale, component variants, and [each theme the product supports]. The theme set is fixed here and enforced by a token-level switch, not per-component conditionals.
4. **Design tokens** — single source of truth for colour, typography scale, spacing, radii, elevation, iconography, and motion. No hardcoded style values in components; the type scale is generated and diff-checked in CI.
5. **Component mapping** — the shared component set to be built (in the shared component layer): buttons, inputs, selects, dialogs, drawers, lists, cards, app bars, navigation (header + [secondary navigation]), tabs, toasts/banners, skeletons, media, and [the playback component, if any]. Flag anything needing a custom component.
6. **Platform adaptation rules** — breakpoint behaviour, layout-direction mirroring rules, safe-area handling, sticky navigation, keyboard handling and focus order, file-picker and share flows, [redirect-and-return flows for external providers], and the scroll/anchor behaviour of long pages.
7. **Assets & fonts** — the [font families] and image assets to be used: licensing check, format/size parity, and the budget each asset must fit into.
8. **Accessibility & localisation** — contrast, target sizes, screen-reader labels, layout-direction correctness, typography for the script(s) in use (including numerals and foreign fragments), and the string externalisation rule.
9. **Surface states and how errors are shown (state-machine thinking)**
   - **Why:** every entry point has states. Most UX surprises in a build come from states nobody specified. "Loading → error" on a content surface and on a personal-account surface must look different on purpose — because the surface type is different — not by accident.
   - **The model (one shared vocabulary):**
     - Each entry point has: `idle / loading / success (with content | with no content) / error / offline`, plus the `gated` state for anonymous access to authenticated content.
     - Loading has 4 real types — **first load**, **submit**, **refresh**, **load more**. Each can fail, and each failure belongs in a different place.
     - Split the **content state** (the entry point's data) from **action states** (a submit, a refresh, a field check). One entry point = 1 content state + many action states. This one split tells you where an error belongs.
     - The state is kept in one status value. The view switches on it: 1 state value → 1 look. No hidden states from null checks (keeps the Phase 3 layer rule and contracts).
   - **What to define for every entry point** (source: Phase 3 `SPEC-xxx` + the story catalogue):
     - For every entry point: `what triggers the state → which UI shows (component, approved text, position) → what comes next`. Mock up each state where possible.
     - Record the **4 error places** per entry point: **field error**, **submit error**, **content error**, **background error** — and the widget used: inline text / toast / banner / dialog / full-page / *nothing*.
     - Record the loading look per type: where the progress indicator is, button progress, skeletons, and whether the user can still interact.
     - Decide the **network check** once: does an entry point check connectivity before calling, or call and show the failure? Record timeouts, retries, and the exact offline message. Where entry points differ, the difference must be deliberate and recorded.
     - Decide the empty case: what shows when a call succeeds with zero items.
     - Decide the **gated case** for every authenticated-only surface: the lock treatment, the registration call to action, and where the anonymous user lands afterwards.
   - **Decision rules (the default answer wherever no behaviour has been decided, and as the reason for backlog ideas):**
     - **Error belongs to one field** → show it at that field, with the exact approved message.
     - **Submit was rejected** (validation, payment refusal, provider error) → show it at the form level: an inline summary or a dialog. Never a toast for a blocked submit.
     - **First load fails** → the error fills the main content area: message + retry, keeping the page chrome. Same rule everywhere; only the shell differs.
     - **Refresh or load-more fails with content on screen** → do not block: keep the content, show the recorded banner.
     - **Background failure** → invisible or a minimal note.
     - **Offline:** one rule for the whole product, decided once — the connectivity service says whether we are online; the entry point checks it before actions that need the network and shows the recorded offline message. For data that loads on its own, let it fail into the normal error state.
     - **Empty result** → a success type with its own layout, text, and action.
   - **Conformance rules:**
     - The rules apply uniformly: where two entry points differ, the difference must be deliberate and recorded in the state matrix — never an accident.
     - A state with no decided behaviour → mark `Needs confirmation`, propose the answer from these rules and the Phase 1 goal, and let the product owner approve. Filling a gap is a recorded decision, never a quiet assumption.
     - "Better idea" notes go to the backlog only.
   - **Implementation notes (with Phase 3):** the shared state widgets and the content/action status contracts come from the Phase 3 contracts; states are built from the tokens and components of items 4–5, never hardcoded. Every state text is an approved string in one constants module.
10. **Design proof** — 3–4 representative surfaces built with the theme: a listing surface, a content/detail surface, the sign-in form, and a personal-account surface, plus **one gated state and one loading/error/empty variant**. Reviewed against the approved [brand / visual identity] at the reference viewports, in every theme, in every layout direction. Extended: automated accessibility checks plus visual snapshots for the proof surfaces with pinned fonts. The per-feature accessibility audit starts here and becomes a gate in Phase 5.

**Exit criteria:** token layer implemented; proof surfaces match the approved [brand / visual identity] within the approved visual tolerance and are correct in every layout direction and theme; tokens and component map approved; **every entry point in the inventory has a complete state × error-place × persona row, and every gap marked `Needs confirmation`**; the shared state components are built.

---

### Phase 5 — Verification & Acceptance → `phase-5/VERIFICATION-REPORT.md`

**Purpose:** prove that the built product matches the requirements documents this plan produced — nothing more, nothing less. This phase verifies against the **final requirements `.md` files**; it never re-opens scope.

**Sources of truth — what this phase verifies**

| Document | Produced by | What is verified |
|---|---|---|
| `phase-1/REQUIREMENTS.md` | Phase 1 | every `REQ-xxx` is implemented; the entitlement model is enforced where it must be; the non-functional targets are met; the scope baseline is respected |
| `phase-2/USER-STORIES.md` | Phase 2 | every story's acceptance criteria pass, for every persona; the traceability matrix has no orphans |
| `phase-3/TECHNICAL-SPEC.md` | Phase 3 | every `SPEC-xxx` contract is implemented; every gated capability has its server-side enforcement point; the stack, licences, and version pins hold |
| `phase-4/DESIGN-SYSTEM.md` | Phase 4 | tokens, component map, and the surface state matrix are honoured on every surface |
| `intake/INTAKE-LOG.md` | Decision Intake | zero orphan requests; every approved scope change is reflected in the requirements documents |

- **Conformance matrix:** each `REQ-xxx`, `US-xxx`, and `SPEC-xxx` in the documents above — behaviour per persona, on every environment and configuration in the support matrix. An item passes only when every criterion passes in every required combination.
- **Definition of Done per feature:** all acceptance criteria for every linked story pass on the support matrix, **for every persona**; the state matrix row is honoured; the Phase 1 non-functional requirements are met; **no unapproved change**; only mandated/approved dependencies are used; unit tests for logic and state adapters pass; the accessibility check passes; the visual diff is reviewed; the traceability matrix is updated.
- **Machine-checked evidence (diffs, not only checklists):**
  - **Story-driven E2E:** one automated end-to-end spec per `US-xxx`, tagged with the story id, so a failing story names itself.
  - **Persona matrix test:** for every gated capability, an explicit persona 1 expectation test and a persona 2 expectation test; a persona 1 test that accidentally succeeds because the gate leaked is a failure, not a pass.
  - **Contract replay:** captured provider fixtures replayed against the server layer; assert identical request shape, response shape, and error bodies; cross-environment crypto/signature test vectors where a provider signs anything.
  - **Analytics diff:** scripted core flows run on [both builds/stages]; event names, parameters, and ordering diffed against the approved taxonomy; drift fails.
  - **Accessibility gate:** automated scan on every entry point in CI plus the manual keyboard/screen-reader pass on the core journeys.
  - **Visual regression:** snapshots at the reference viewports in every theme and layout direction, with pinned fonts.
  - **Performance gate:** the Phase 1 numeric budgets measured on the built artefacts, not on a development server.
- **Dependency verification:** the lockfile matches the mandated stack plus approved selections exactly; no extra, undeclared, or substituted packages; no unresolved advisories; the toolchain version matches the pinned version.
- **Capability verification:** every integration in the Phase 1 list ([e.g., authentication and session, one-time codes, email, payments including failure and refund paths, media playback and entitlement gating, analytics, error monitoring, search/filtering]) — each confirmed in a production-like environment.
- **State-transition verification per entry point:** load→error, error→retry→success, refresh failure keeps content, gated→(sign-up)→success, and the offline path.
- **Security and privacy verification:** session fixation and expiry, rate limiting on sign-in/verification/public forms, cross-site request forgery on state-changing operations, no secrets or personal data in the client bundle, security headers applied, and the account-deletion/export path exercised.
- **Discoverability verification:** per-entry-point metadata, canonical addresses, [sitemap, crawler rules, structured data, link previews].
- **Content verification:** every official statement renders from its single source; no duplicated copy in components; all user-facing strings externalised.
- **Accessibility conformance review** ([the target standard and level]); any non-conformance is a release blocker (Phase 1), and anything beyond the target is an **enhancement request** (backlog).
- **Intake check:** zero orphan requests — every `INT-xxx` line has a destination; every approved scope change is reflected in the Phase 1 requirements document.

**Exit criteria:** every requirement, story, and specification in the requirements documents is verified with machine-checked evidence; the traceability matrix has no orphans; every release blocker is clear; the intake log has no unclassified request.

---

### Roles & Risk Register (summary)

- **Roles:** Technical lead (architecture + conformance authority), senior engineers, requirements analyst (Phase 1–3 owner), **product owner + tech lead (Phase 1 scope baseline + Decision Intake)**, **security owner (Phase 1 security requirements)**, **content owner (Phase 1 content governance and content readiness)**, designer or design-minded engineer (Phase 4 owner), QA (Phase 5 owner).
- **Top risks:**
  - Scope creep disguised as "cleanup" → change-control rule.
  - **Carrying a security exception forward** → explicit security exception policy.
  - **Behaviour for different personas drifting apart** → the Phase 1 entitlement model plus the Phase 5 persona matrix test.
  - **Building on an assumption instead of a decision** → Phase 3 contracts, the Phase 4 state matrix, and `Needs confirmation` for every gap.
  - **Mandated technology cannot meet an approved story** → escalate as `Needs confirmation`; never substitute silently.
  - **Provider version conflicts** (third-party libraries versus the runtime, language, and framework) → the Phase 3 compatibility matrix and a pinned lockfile.
  - **Provider behaviour differs per environment** → Phase 3 wrappers + Phase 5 capability verification.
  - **Licence or commercial-tier limits on a selected dependency or provider** → the Phase 3 top-3 audit with a total-cost column; escalate anything free-tier-limited.
  - **Transaction or entitlement failure reaching production** → the Phase 1 release blockers + Phase 5 conformance gates.
  - **Personal data exposure** → the Phase 1 security requirements, server-side-only handling, and the Phase 5 security verification.
  - **Content duplicating or contradicting the official copy** → Phase 1 content governance and the Phase 5 content verification.
  - **Layout-direction regressions** (mixed-direction text, numerals, mirrored icons) → Phase 4 platform-adaptation rules + visual snapshots in every direction.
  - **Visual drift between viewports and themes** → Phase 4 tokens + proof surfaces, then the Phase 5 visual gate.
  - **Theming late → rework** → Phase 4 gates implementation via the design proof.
  - **Theming drifting into redesign** → explicit scope note; visual changes require written approval.
  - **Conformance verified by humans only** → machine-checked evidence (Phase 5 story-driven E2E, analytics diff, visual and a11y gates).
  - **A provider with no credible path found late** → the Phase 1 integration column as an exit blocker.
  - **Content not ready or lost at seeding** → Phase 1 content readiness, the Phase 3 seeding design + rehearsal harness, and a CI destructive-operation gate.
  - **Requests bypassing scope control** → Decision Intake & Routing + freeze gates + the Phase 5 orphan check.
  - **Spec and code disagree** → Phase 3 specification + the Phase 5 conformance matrix.
  - **Codebase drift** (structure diverging from the Phase 3 design) → boundary lint rules in CI + the Phase 5 review checklist.
  - **Process heavier than the product** → a per-phase "N/A with recorded justification" rule, and S/M/L sizing from Phase 2.4.

---

**Phase 1 analyses the idea and specifies what the product must do; Phase 2 turns the requirements into the canonical stories with acceptance criteria; Phase 3 fixes the engineering contract — stack, architecture, and per-feature specifications; Decision Intake guards the scope between phases; Phase 4 settles the design system and the surface state model; Phase 5 verifies the built product against the final requirements documents for every persona on the full support matrix with numeric gates and machine-checked evidence — none of them change the product scope.**
