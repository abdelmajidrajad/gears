# Software Development Phases — A Generic Process Guide

| Document control | |
|---|---|
| Version | 1.0 |
| Status | Template — reuse per product |
| Owner | Technical lead |
| Last updated | 25 November 2026 |
| Scope | Any new software product: web, mobile, backend, service, or internal tool |
| Change history | 1.0 — Generic edition. Product-specific content removed: no codebase, no business rules, no story catalogue, no named technologies, no copy. Phase structure, gates, decision intake, and policy models preserved. |

> **Purpose:** a clear, ordered path for taking new software from an idea to a released product, where every step is checkable — what you produce, who signs it off, and what must be true before you move on.
>
> **What this document deliberately does not contain:** no programming code, no business specification for any particular product, no user-story catalogue, no named frameworks or services, and no implementation or infrastructure detail. Technologies, packages, and services are **decisions made inside the phases** and recorded as outputs — they are the *result* of the process, not the process itself.
>
> **How to use it:** the phases are ordered by *dependency*, not by calendar. Each phase answers one question, produces named artifacts, and ends with a gate — a written exit criterion, not a meeting. Work passes through all phases once to reach a first release. From then on the process **loops**: every later release re-enters at Phase 2 with its own scope and re-opens a later phase only where that scope invalidates one of its decisions. A phase whose outputs are already current is closed `Reused`; a phase with nothing to produce is closed `Not applicable` with a written justification. Neither is skipped silently.
>
> **It is written for new software.** Nothing is copied from an earlier product. From the second release onward the product itself is the reference: before an approved behaviour is changed, what it does today is recorded first (Phase 3).

---

## 1. Principles the process rests on

1. **The definition of done is written before work starts.** Scope is a signed document, not an understanding.
2. **Each phase answers exactly one question and ends with a gate.** A phase that answers two questions produces two half-answers.
3. **Behaviour is specified before it is built.** The specification is derived from approved stories. Once a release exists, the product is the reference: before an approved behaviour is changed, what it does today is recorded first. Assumptions are recorded as questions, never absorbed silently.
4. **One door for change.** Every request to add, alter, drop, or improve something is logged, routed, and answered with a cost. The default answer is "backlog".
5. **Improvements are logged, not silently applied.** An unapproved change is a defect in the process, not a bonus.
6. **Quality thresholds are numbers, not adjectives** — and each one names the instrument that measures it.
7. **Ambiguity is escalated, not decided by the builder.** The team delivering the work does not decide product behaviour.
8. **Ambition is not scope.** Simplify what can be simplified; never simplify away a requirement, a validation, or an accessibility commitment.
9. **Every audience is first-class.** Who can do what is decided, written down, and verified — not left to each screen.
10. **Every decision states what it costs.** A decision without a cost is not a decision.

---

## 2. The phase map

| # | Phase | The question it answers | Principal outputs | Gate |
|---|---|---|---|---|
| 1 | Product & platform baseline | Why are we building this, for whom, what is the starting point, and what is out of scope? | Signed scope baseline; requirement index; audience, stakeholder, surface, and data inventories; quality targets; integration path classification | Baseline signed; every target names an instrument |
| 2 | User stories & feature requirements | What must the product do, from the user's point of view? | Canonical user-story document, access matrix, journey maps, per-feature requirement specs, release plan | Every requirement covered; every story testable; first release defined |
| 3 | Technical specification | How will each behaviour actually be implemented and enforced? | Per-feature technical specifications, data and contract model, discrepancy list | Every capability specified; zero unexplained discrepancies |
| — | **Decision Intake & Routing** | How does any change request get answered? | Intake log, decision log | Every request has exactly one destination |
| 4 | Technology, dependencies & licensing | What do we build on, and how do we know it is fit and lawful? | Dependency baseline, selection records, licence and cost audit, compatibility matrix | Every capability decided, licensed, and supported |
| 5 | Quality, security & content policy | What is the bar, and who decides when it is not met? | Quality handbook, security and privacy policy, content policy, issue register, issue decision log | Every known issue registered, classified, and decided |
| 6 | Architecture & foundations | What is the shape of the solution, and does one journey work end to end? | Architecture decision records, layer and contract model, working vertical slice, seeding/import design | Slice works for every audience; foundations testable |
| 7 | Codebase design | How is the structure expressed in modules, contracts, and data flow so it stays consistent? | Module and boundary rules, contract set, state model, review checklist | Boundaries enforceable; contracts implementable without invention |
| 8 | Experience & design system | How does it look, feel, and behave in every state? | Design tokens, component map, adaptation rules, route-state matrix, design proof | Every surface has a complete state row; proof reviewed |
| 9 | Implementation | Do we build it in a way that can be verified? | Delivered features in waves | Per-feature definition of done met |
| 10 | Verification & acceptance | Does the delivered product do what it promised, for everyone? | Conformance matrix, test report, sign-off | Stories verified and accepted; release candidate stable |
| 11 | Release, rollout & operations | How does it reach users safely, and who owns it afterwards? | Release plan, go-live checklist, rollout gates, rollback plan, operational ownership | Rollout promoted on numbers, not opinion |

**Reading the map.** Phases 1–3 define *what* and *how it behaves*. Phase 4 fixes *on what*. Phase 5 fixes *against which bar*. Phases 6–8 settle the structure, the codebase shape, and the experience before code is written at scale. Phases 9–11 deliver, verify, release, and operate. Decision Intake runs across all of them.

**The release loop.** The first release passes through every phase. Each later release re-enters at Phase 2 with its own scope. Phase 3 is re-run for every changed behaviour. Phases 4–8 are re-opened only where the new scope invalidates a recorded decision — a new dependency, a new quality target, a new contract, a new component — and are otherwise closed `Reused`. Phases 9–11 run for every release.

---

## 3. The phases in detail

### Phase 1 — Product & platform baseline → `phase-1/`

**Answers:** what are we building, for whom, starting from what state, and what is explicitly not being built?

**Inputs:** the idea, the request, the organisational constraints the product must respect, and — where an existing codebase or service is the starting point — read-only access to it.

**Activities**

1. **Problem and goal statement** — the problem in the user's words, what success looks like, and the constraint success is judged against.
2. **Audience register** — every group of people who will use the product, separated by what they can do, not by demographics. The first split is usually between someone who has *not yet* committed (visitor) and someone who has (member); a product may have further audiences, including internal or administrative ones. Each audience gets a short code used in story identifiers.
3. **Scope boundary** — what is in, what is out, and what is "later". Out-of-scope is written down, not implied.
4. **Platform and support matrix** — the devices, environments, locales, and usage contexts the product must work in, plus the fallback for anything older. Where accessibility applies, the assistive-technology pairs to support are listed too. Every later phase is judged against this matrix.
5. **Current-state baseline** *(only when starting from something that exists)* — a factual record, never a spec: the reachable surfaces, the modules and their state, the data entities and where they live, the integrations that do and do not work, the known-issue sources, and the measurements available today. Differences between this baseline and the intended product are recorded as discrepancies (Phase 3) and routed — never silently absorbed.
6. **External relationship inventory** — every outside party the product depends on, and the way each relationship will work at a high level. Each gets an **integration path classification**: first-party library, embedded widget, API through our own backend, server-side only, or none. A "none" on a business-critical relationship (payment, identity, delivery of core content) is an **exit blocker**, escalated immediately, never discovered late.
7. **Quality targets, not baselines** — new software has nothing to measure, so Phase 1 sets targets. For each quality attribute (speed, responsiveness, resource use, reliability, accessibility level, data handling): a number, a measurement method, the instrument that will measure it, and a tolerance. The first release turns each target into a measured baseline; later releases are judged against the better of the two. Targets are approved here and change only through Decision Intake.
8. **Outcome metrics** — for each goal: one metric, its definition, its target, and where it is measured.
9. **Stakeholder register** — everyone who decides, contributes, or must be told: what they decide, what they need, and how often.
10. **Data classification** — every data entity the product will hold is classed public, internal, personal, or sensitive. This drives dependency choice (Phase 4), policy (Phase 5), and tests (Phase 10).
11. **Compliance obligations** — every law, standard, and contract that applies, each with the named person who confirmed it and the date. Unknowns are listed as questions, never assumed away.
12. **Surface inventory** — every page, screen, view, or destination a user can reach.
13. **Spikes** — each technical unknown that could invalidate the plan gets a time-boxed experiment and a written finding. A spike ends in a decision, not in code.
14. **Assumptions and constraints log** — what is being taken for granted, and what cannot be changed.
15. **Scope baseline document** — one page, signed: definition of done, delivery unit, explicit non-goals, the approved targets, and the commercial or legal constraints that must not be broken.

**Outputs:** `SCOPE-BASELINE.md` (signed), `REQUIREMENTS-INDEX.md` (numbered requirements + glossary), `AUDIENCE-REGISTER.md`, `STAKEHOLDER-REGISTER.md`, `SUPPORT-MATRIX.md`, `QUALITY-TARGETS.md`, `OUTCOME-METRICS.md`, `DATA-CLASSIFICATION.md`, `COMPLIANCE-OBLIGATIONS.md`, `SURFACE-INVENTORY.md`, `INTEGRATION-PATHS.md`, `SPIKE-LOG.md`, `ASSUMPTIONS-LOG.md`, and (if a starting point exists) `CURRENT-STATE-BASELINE.md`.

**Exit criteria:** every audience, stakeholder, capability, surface, dependency, and data entity is identified and numbered — and data is classified; compliance obligations are confirmed or listed as questions; every target and outcome metric names its instrument; every spike has a written finding; every business-critical relationship has a viable integration path; out-of-scope is written; the scope baseline is signed.

---

### Phase 2 — User stories & feature requirements (the WHAT) → `phase-2/`

**Answers:** what must the product do, from the user's point of view, and how will we know it did it?

**Inputs:** the Phase 1 outputs.

**Activities**

1. **Journey map per audience** — the end-to-end path each audience takes to reach its goal, step by step, including the moments where it is likely to stop or drop out. The map is the input that finds missing stories.
2. **The canonical user-story document** — one story per capability, in one format, for every audience. This is the centre of the whole process. The format, the Definition of Ready, and the consistency rules are in **Section 5**.
3. **Feature, story, task hierarchy** — a feature is a coherent slice of the product; a story is one capability for one audience, small enough to finish within one work cycle; tasks are how a story is built. Stories are vertical slices (each delivers something valuable end to end) and are written to be independent, negotiable, valuable, estimable, small, and testable.
4. **Access and visibility matrix** — one row per capability, one column per audience, with the rule each cell states. This matrix is the single source of truth for *who can do what*, enforced in exactly one place in the solution (Phase 6) and verified in exactly one place (Phase 10). A gated capability must state what the other audience sees instead — a dead end is a defect.
5. **Per-feature requirement specifications** — for each feature: purpose, related stories, rules and validations, flows (main, alternate, exception) with pre- and postconditions, data touched and its class, dependencies, what is out of scope for the feature, non-functional notes, known issues, and open questions.
6. **Non-functional requirements traced** — accessibility, performance, privacy, localisation, and reliability requirements get requirement identifiers like any other, and each one reaches the quality criteria of at least one story. A quality target with no story behind it is not built.
7. **Sizing** — each feature is classified small, medium, or large, by surface area, audience coupling, and dependency weight. Sizing drives wave assignment in Phase 9.
8. **Prioritisation and release slicing** — P0 stories form the first release; P1 and P2 go to later releases unless Decision Intake moves them. Every story is assigned to a release.
9. **Traceability matrix** — requirement (functional and non-functional) → story → feature → specification → issue → decision → test, so nothing is orphaned in either direction.
10. **Open questions** — every unknown is listed, marked `Needs confirmation`, and becomes an entry in Decision Intake.

**Outputs:** `USER-STORIES.md` (canonical), `JOURNEY-MAPS.md`, `ACCESS-MATRIX.md`, `FEAT-SPEC-xxx.md` per feature, `FEATURE-INDEX.md` (with sizing), `RELEASE-PLAN.md` (story → release), `TRACEABILITY-MATRIX.md`.

**Exit criteria:** every requirement, functional or not, maps to at least one story; every surface in the Phase 1 inventory is covered by at least one story, and every journey step has stories or a recorded gap; every story has at least one acceptance criterion and one verification method; the access matrix states behaviour for every audience; every story is assigned to a release, and every P0 story either satisfies the Definition of Ready or is listed with what it lacks; all ambiguities are logged.

---

### Phase 3 — Technical specification (the HOW it will be built) → `phase-3/`

**Answers:** for each capability, how will it actually be implemented and enforced?

**Inputs:** the Phase 2 outputs.

**Purpose:** record how each feature will actually be implemented, with evidence. For capabilities that already exist, the specification cites the current behaviour so it describes reality, not intention; for new work, it states the contract to be built and labels it *to build*. Phase 2 is the behavioural source of truth; this phase expresses it and never invents behaviour of its own.

**Per-feature specification**

1. **Entry points and navigation** — every surface, how it is reached, what can reach it directly, how navigation behaves in each direction, and the rendering mode for each surface (pre-rendered, on-demand, streamed, or client-driven).
2. **Data and domain model** — the entities and fields the feature touches, their relationships, and the ownership of each field (published content vs personal data vs transactional data).
3. **Server contracts** — the actions, handlers, or endpoints the feature uses, each with request shape, response shape, error shape, and the authorisation rule applied to it.
4. **Session and access model** — how a session is created, stored, refreshed, and revoked; how an unidentified visitor is tracked; and exactly how access is enforced server-side (never only in the interface).
5. **Integration contracts** — for each external service: request/response, timeouts, retries, idempotency, and the behaviour when the service is unavailable.
6. **State model per surface** — content state, action states, and the error taxonomy for each (feeds the Phase 8 state matrix).
7. **Content and copy sources** — which file, content system, or source of truth holds each piece of published text; the single-source-of-truth rule for anything official.
8. **Discrepancy list** — where current behaviour differs from the approved story. Each discrepancy becomes a `Needs confirmation`, a Phase 5 issue, or an intake entry. **Discrepancies are never silently resolved.**

**Output rules:** every claim cites a file, surface, or component; no assumptions; discrepancies routed, never absorbed.

**Exit criteria:** every feature has a specification; the entity and surface inventories reconcile with Phase 1; every gated capability has a named server-side enforcement point; every discrepancy has a destination; zero unexplained discrepancies.

---

### Decision Intake & Routing (cross-cutting, from Phase 2 onward) → `intake/`

**Purpose:** a disciplined build lives or dies by what it refuses to do. This section is the **single door** for every request to add, change, drop, or improve anything. Every request gets asked the same questions, lands in exactly one destination, and gets a log line. Engineers never decide product behaviour; requesters always get an answer with a cost attached.

**Principles**
- **Default answer is "backlog."** The approved story set is the definition of done; a "yes" must justify itself against the wave it delays.
- **Closed-set routing.** Every request lands in exactly one of seven destinations. "Park it" is not a destination.
- **No decision without cost.** Any "yes" states what slips — which wave, which date.
- **One intake, one log.** Requests arrive via a scheduled intake review (product owner + technical lead + requester), not as ad-hoc interruptions.

**Intake form (every request, 4 lines):** what · why now · requester · cost of *not* doing it.

**Question trees by request type**

**A — "Add a new capability" (feature, surface, service)**
1. Does it already exist in the current product? → **Yes** → it is not new; route to B or C.
2. Is it required to make an existing approved story work (a visitor path, a payment provider, an accessible focus order)? → **Yes** → platform/expectation conformance item → Phase 2 specification, allowed.
3. Can the release ship without it? → **Yes** → **Backlog** (post-release).
4. No (business-blocking)? → **Approved scope change**: written product-owner + technical-lead approval, `SCOPE-BASELINE.md` updated, affected waves re-estimated, slip stated.
5. Does it touch payments, personal data, or authentication? → security owner reviews regardless of destination.

**B — "Modify approved behaviour"**
1. Is the current behaviour a defect? → **Yes** → **Phase 5** (classify: spec-conformance / implementation / integration-induced — the policy decides, not the requester).
2. Visual or copy change? → **Backlog** (visual changes require written approval per Phase 8).
3. Forced by platform, provider, or law (provider requirement, deprecation, privacy regulation)? → **Forced change**: minimal compliance, the difference versus approved behaviour is documented, product owner approves. No ride-along improvements.
4. "Better but not necessary"? → **Backlog**. Always.

**C — "What to build" (scope selection)**
1. Is it reachable and used? (Phase 1 traffic baseline) → **Dead surface** (no traffic, no entry point) → flag to product: retirement is a **recorded scope change** — never silently dropped, never silently kept.
2. Commercially or contractually required? (paid features, advertised offerings, live campaigns are not) → check before proposing.
3. Credible integration path? (Phase 1 integration column) → `none` on a business-critical relationship is already a Phase 1 exit blocker.
4. Effort class S/M/L → wave assignment (Phase 9).
- **Default: everything in the inventory ships.** Removal is a product decision with a traceability entry, never an engineering one.

**D — "Improve/refactor while building" (the engineer temptation)**
1. Does it change observable behaviour? → **Yes** → it is request type B. Stop.
2. Pure internal restructure, behaviour-identical, tests green, inside the feature already being built? → **Allowed**; the reviewer confirms behaviour-identical and notes it in the change record.
3. Cross-feature refactor? → **Backlog**.
4. Needs a new dependency to feel nicer? → **Phase 4 change control**.

**E — "Fill a gap" (the product has no defined behaviour)**
→ `Needs confirmation`: propose the answer from the decision rules plus the Phase 1 audience and goal → product owner approves → logged. Gap-filling is a recorded decision, never a silent improvement.

**F — "Access change" (who may do what)**
1. Does this change what an unidentified visitor can do? → **Yes** → product owner decides, explicitly, with the commercial impact stated; the access matrix and every affected story are updated in the same change.
2. Does this change what a registered member can do? → as above, same rule.
3. Is it forced by a provider (a service that only sells to identified users)? → **Forced change**, documented.
4. Does it affect prices, refunds, or access to already-paid content? → **never decided here** — product owner + finance, recorded, and existing entitlements are protected (grandfathering rule).

**G — "Content or copy change"**
1. Does it alter an official statement (brand identity, published policy, legal text, key messaging)? → **the official source file is updated by the content owner only**, and the change is recorded; the product never hardcodes a second copy.
2. Does it change a user-visible message referenced by an acceptance criterion? → the story's criterion is updated in the same change; the criterion and the message must not diverge.
3. Terminology or translation change? → content owner + technical reviewer for directionality and layout correctness; recorded.

**Routing destinations (closed set)**

| # | Destination | Owner | Artifact |
|---|---|---|---|
| 1 | Conformance — proceed | Technical lead | Phase 2/3 specification |
| 2 | Conformance gap-fill | Product owner | `INTAKE-LOG.md` + updated story |
| 3 | Defect → Phase 5 policy | Product owner + technical lead / security owner | `DEFECT-DECISION-LOG.md` |
| 4 | Backlog (default) | Product owner | `INTAKE-LOG.md` |
| 5 | Approved scope change | Product owner + technical lead (written) | `SCOPE-BASELINE.md` diff + re-estimate |
| 6 | Forced change (external) | Product owner | Diff record |
| 7 | Dependency change → Phase 4 | Technical lead | Change-control log |

**Governance rules**
- **Freeze gates:** after the Phase 8 design proof, only **forced changes** and **Phase 5 items** may enter. Everything else waits for the next release.
- **One line per decision:** `INT-xxx | date | requester | type (A–G) | destination | approver | rationale | cost`.
- **Phase 10 check:** zero orphan requests — every intake line has a destination, every "yes" has an approval and a stated slip.

**Wiring into the other phases**
- Phase 1 scope-baseline note → points here.
- Phase 2 open questions → unresolved items become intake entries.
- Phase 9 "any newly needed fix or dependency" → routed through **this** section — it is the front door; Phases 4 and 5 remain the specialist back ends.

**Exit criteria:** every request logged with exactly one destination; zero unclassified; freeze respected; every approved scope change has an updated baseline and a re-estimate.

---

### Phase 4 — Technology, dependencies & licensing → `phase-4/`

**Objective:** decide what the product is built on, prove each choice is fit and lawful, and keep the decision set small.

**Rules for every technology choice**

- **Recorded, not assumed.** Each capability the product needs — rendering, routing, language, styling, data fetching, validation, unit and component testing, end-to-end and accessibility testing, icons, motion, media playback, and anything else the product needs — has a decision: which technology, which version, and why.
- **No substitution without a decision.** If a technology genuinely cannot satisfy an approved story, it is escalated as `Needs confirmation` with a written decision — never swapped silently.
- **Compliance check applies to every choice**, not just the ones under scrutiny: licence (must permit commercial use if the product is commercial), maintenance cadence, release activity, community evidence, security screening, and total cost of ownership.
- **Exact version pinning** in the dependency manifest plus a committed lockfile, with a compatibility matrix: runtime versions, toolchain, browser or platform targets, and provider SDK requirements.
- **Everything is capability-based, never brand-based.** A capability is stated as a need ("a component test runner that runs in CI on every merge"); the technology that satisfies it is the output of this phase. Nothing in this document assumes a particular vendor, and no framework is mandated by the process itself.
- **Configuration parity** — security headers, content policy, robots and sitemap behaviour, environment variables and secret handling, analytics and consent configuration, and the root locale/directionality configuration, all recorded once here and applied identically across environments.
- **Behavioural conformance requirements captured once:** analytics event names and parameters, error-reporting behaviour, consent behaviour, authentication and session behaviour, and payment and entitlement behaviour — identical to the approved story set.

**Selection process (three candidates, required)**
For every capability not already fixed, evaluate and document **three candidates** on:

- **Licensing** — commercial-use permission; restricted licences, paid licences, and free-tier-limited services are flagged `Needs confirmation`.
- **Coverage** — confirmed support for the full support matrix (platforms, browsers, locales, assistive technologies).
- **Maintenance cadence** — last release date and typical interval between releases.
- **Popularity & community** — usage, issue activity, and community presence.
- **Stability & fit** — stable public interface, minimal transitive dependencies, and the smallest surface that satisfies the capability.
- **Security screening** — no unresolved advisories in the package or its transitive dependencies.
- **Total cost of ownership** — for paid services: pricing model, behaviour at the product's scale, data export and portability, and exit cost.
- **Alternatives** — a ranked top 3 with a recommended choice and rationale.

**Required artifacts**
1. **Dependency baseline** — capability → chosen technology → version → licence → role, with the compliance-check columns filled in.
2. **Per-capability shortlist (top 3)** — capability | rank | technology | version | licence | coverage | release cadence | community evidence | cost | risk notes.
3. **Selection decision table** — capability | chosen option | why it beat the alternatives | fallback | exit cost.
4. **Capability-to-feature map** — feature → capability → technology → version; confirms every feature's needs are met and nothing extra is pulled in.
5. **Licence audit** — covering every chosen technology, including transitive and asset licences.
6. **Integration path table** — capability → integration path (library / widget / API via our backend / server-side only) → provider → confirmed platform support.
7. **Version pinning and compatibility matrix**, plus the upgrade policy fixed for the build and the toolchain version pinned per wave in CI.
8. **Fallback rule** — if no acceptable option exists for a capability, document the server-side or backend approach — never change the story's behaviour and never substitute a technology already fixed for another capability.

**Exit criteria:** every capability decided, version-pinned, compliance-checked, and mapped to features; every non-mandated capability has a top 3 documented and one selected; licences and coverage confirmed; security screening done; traceability updated; every `none` integration has its effort spike completed.

---

### Phase 5 — Quality, security & content policy → `phase-5/`

**Purpose:** "no unapproved improvements" is only workable if there is a **written, decided policy** for known issues, quality thresholds, security, and content. Before code is written, decide what happens with the issues already found, what the quality bar is, and who may change published content — so nobody improvises a judgement call mid-build.

**Inputs:** Phase 1 known-issue sources, Phase 2/3 defect references, Phase 4 security screening, Phase 1 baseline measurements.

**1. Known-issue register — `ISSUE-REGISTER.md`**
ID, description, severity, reproduction evidence (where and how, or a recorded trace), affected feature and story, current user impact, workaround, and how the product behaves today.
Sources: the baseline findings, issue tracker, QA notes, code annotations left as deferred work, dependency advisories, and Phase 1 measurements that miss target.

**Reproduce, then decide:** reproduction evidence on the running product is **required before** any decision is recorded — a conformance failure is never confused with a deliberate improvement.

**2. Classification (drives every decision)**
- **Conformance defect** — the product does not do what an approved story says. Default: **fix**.
- **Pre-existing defect** — present already and unrelated to any story (a broken link, an untranslated string). Default: **fix if in a touched surface, otherwise backlog** — recorded either way.
- **Integration-induced defect** — caused by a chosen provider or platform (platform behaviour, provider API change). Action: **always fixed** — it is a regression, not a "fix".
- **Content defect** — incorrect or outdated published text. Route to the content owner (item 6), never patched silently in a component.

**3. Fix-or-defer decision matrix (defaults written down)**
- **Fix now** — anything violating an approved story, anything blocking an entitlement or a payment, anything a user can hit on a core journey.
- **Fix + document** — cosmetic, low severity, non-blocking, no data-integrity or security impact.
- **Defer to backlog** — out of scope, low impact, not touched by the current wave.
- **Block until decided** — anything unclassifiable is `Needs confirmation` and escalated.

**4. Quality policy — `QUALITY-POLICY.md`**
- **Accessibility:** a stated conformance level (for example WCAG 2.2 AA) is the target; the automated scan is a gate, not a decoration; manual checks cover focus order, keyboard traps, reduced motion, and screen-reader announcement of dynamic content.
- **Performance:** the Phase 1 numeric budgets are the contract; the CI performance job fails a build that breaches them; images, fonts, and media are budgeted assets.
- **SEO & discoverability:** every public surface has unique metadata, a canonical URL, and share preview data; the site map is generated; structured data is added where the surface type supports it.
- **Platform & viewport:** the support matrix is the contract; each supported combination is exercised at least once per release.
- **Release blockers:** broken sign-up, sign-in, payment, entitlement, or core content playback; any error-rate regression; any accessibility regression on a core journey; any data-loss defect.

**5. Security & privacy policy — `SECURITY-POLICY.md`**
- **Personal and sensitive data are the sensitive surface**, per the Phase 1 data classification. Define collection minimisation, retention, deletion and export on account closure, and the consent gate before first submission.
- **Must-fix regardless:** broken authentication or session handling, insecure token storage, injection and cross-site scripting, cross-site request forgery on state-changing routes, missing rate limiting on sign-in and public submission surfaces, unvalidated file uploads, plaintext secrets in the repository or client bundle, and unresolved advisories in dependencies.
- Validate that session, payment, and personal-data handling are **no weaker** than the approved specification; a stronger posture needs a recorded exception.
- If a security fix changes product behaviour, it is raised as an **explicit approved change** — never slipped in under the "security" label.
- Record who approves security exceptions and how disclosure is logged.

**6. Content governance policy — `CONTENT-POLICY.md`**
- Official statements (identity, mission, policy, legal text) live in one source of truth; the product never hardcodes a second copy.
- The content owner approves any change to an official statement; the change is recorded in the intake log (type G).
- Copy rules: terminology consistency, correct directionality and punctuation, correct numeral rendering, no mixed-direction artefacts, and a defined fallback for unmapped strings.
- Content entities — catalogue items, media, and the like — are content data; their source of truth (in-repo data or a content system chosen in Phase 4) is fixed once and referenced by everything else.

**7. Governance — `DEFECT-DECISION-LOG.md`**
- **Who decides:** product owner + technical lead for conformance defects; security owner for security items; content owner for content defects.
- One line per issue: `BUG-xxx | classification | decision (fix / fix+document / defer) | approver | date | rationale`.
- Anything outside the policy is a **scope change** → backlog.
- New issues after approval go through the same matrix — the policy does not expire.

**Outputs:** `ISSUE-REGISTER.md`, `QUALITY-POLICY.md`, `SECURITY-POLICY.md`, `CONTENT-POLICY.md`, `DEFECT-DECISION-LOG.md`.

**Exit criteria:** every known issue registered, classified, decided, and approved — **with reproduction evidence attached**; release blockers defined; security exceptions documented; content ownership recorded; the register is traceable from stories/features and wired into the Phase 9 definition of done and Phase 10 verification.

---

### Phase 6 — Architecture & foundations → `phase-6/`

Target architecture: a **thin, server-first application** kept deliberately simple. Adapt the vocabulary to the product's stack; the shape below is the default.

- **Rendering model** — server-rendered by default; client-side code only where interactivity demands it (forms, media player, cart drawer, theme toggle). No client-side data fetching for data the server already has.
- **Layers**
  - **Content / Data** — the content source of truth and the query/mutation functions over it.
  - **Server layer** — actions and handlers: validation, authorisation, entitlement checks, persistence. **Every gate lives here.**
  - **Domain layer** — plain modules: access rules, progress rules, pricing/total calculation, and the error taxonomy. No UI framework in this layer, so it is unit-testable in isolation.
  - **View layer** — components that render state and emit intent. No business logic, no direct data-source access.
- **Session & authentication** — session strategy chosen in Phase 3 (server-side session with a protected cookie is the default recommendation); unidentified visitors are tracked by an anonymous, non-identifying identifier used only to merge transient state (a cart) on sign-in.
- **Access enforcement** — one domain module answers "may this principal do this?" and is called from the server layer. The interface never decides access; it only renders what the server allowed.
- **Data access** — the backend shape is decided here: our own store behind handlers, or an external provider's API consumed server-side. The client never talks to a third-party API directly when a secret is involved.
- **Structure** — keep the conventions the codebase already has; do not restructure what already works. A conventional split for a feature-oriented codebase: routes and layouts at the top, then one folder per feature holding its pages, components, hooks, pure logic, validation schemas, data access, types, and local helpers, plus shared primitives and cross-cutting modules outside the features. Whichever layout the project uses, it is written down once here and enforced.
- **Cross-cutting specifications** — error/loading/empty conformance per surface, the access-matrix enforcement points, offline behaviour (the product stays usable read-only on a stale connection, with the recorded message), analytics event taxonomy, error reporting, environment configuration (preview/staging/production), and feature flags.
- **Content seeding & import workstream** — the content and any accounts or historical data must exist before the product is useful; if data exists elsewhere, it is imported additively. Same discipline as a data migration: design document here, **automated rehearsal harness** in the test suite, execution before the first production wave, CI gate forbidding destructive operations on imported tables.
- **Quality baseline** — lint rules and strict typing as gates; the project's lint, typecheck, unit-test, and end-to-end commands run on every merge; the accessibility and end-to-end suites are part of CI, not a manual step.
- **Prove the pattern** — one vertical slice end to end, covering **every audience**: an unidentified visitor browses → hits a gated capability → registers → consumes content → progress is recorded → signs out → signs in and finds state intact. This slice proves the rendering model, the session model, the access model, and the test harness before the feature waves scale.

**Exit criteria:** architecture document approved; the skeleton builds and serves; session, access, and error modules exist with unit tests; the vertical slice passes for every audience with CI green; the content seeding/import rehearsal harness is green; passes into Phase 7 codebase design.

---

### Phase 7 — Codebase design → `phase-7/`

**Purpose & placement.** This phase sits immediately after Phase 6 (architecture) and before the design system (Phase 8): the architecture *chooses* the pattern, this phase *concretizes* it into modules, contracts, and data flow, and both the design system and the implementation waves then reference this fixed structure. Nothing here introduces new direction — every rule traces to an earlier decision: the Phase 1 goals and numeric budgets, the Phase 2 stories, the Phase 3 specifications, the Phase 4 dependency set, and the Phase 6 architecture.

**Uniform mechanism, per-surface behaviour.** One code-level mechanism for each concern (state handling, access check, error surfaces) — but *what it outputs per surface* is whatever the Phase 3 specification and the Phase 8 state matrix recorded. Where two surfaces behaved differently, the code stays uniform and the behaviour stays different; where no behaviour was ever defined, the gap rules of Phase 8 apply (`Needs confirmation`).

#### 7.1 Design principles and rationale

| # | Principle | How it applies here | Why (traceable to) |
|---|---|---|---|
| P1 | **Separation of concerns** | The layer split is absolute: views render state and emit intent; server/domain modules hold rules; the data layer owns access. One file, one reason to change. | Phase 6 layers; unit-test quality baseline |
| P2 | **Dependency inversion** | Domain and view code depend on small contracts (plain types and functions), never on a provider SDK directly. Implementations are injected as arguments or module exports — no dependency-injection container. | Phase 6 wiring rule; Phase 4 no-substitution rule (the swap point is isolated) |
| P3 | **Interface segregation** | One narrow contract per capability (auth, access, cart, payment, progress, analytics, errors) — no god object holding every service. | Phase 6 capability list |
| P4 | **Layered architecture, strict downward dependencies** | Views → domain → server → data. No upward imports; shared modules never import feature internals. | Phase 6 structure; boundary rules in 7.2 |
| P5 | **Open/closed via features** | New functionality = a new feature folder; shared code grows only through Decision Intake. | Intake default-backlog; guardrails |
| P6 | **Convention over configuration** | Fixed naming and folder conventions so Phase 9 reviews are mechanical. | Phase 9 definition of done |
| P7 | **Behaviour is data, structure is uniform** | Per-surface behaviour differences recorded in the state matrix are configuration of the uniform mechanisms, never structural forks. | Phase 3 specification; Phase 8 state model |
| P8 | **Single source of truth** | Official copy, content data, design tokens, strings, route names, access rules — each has exactly one home. | Phase 3; Phase 8; Phase 5 content policy |
| P9 | **YAGNI / simplicity** | The abstractions in 7.3 are the **complete allowed set**. No base-class hierarchies, no global store beyond the mandated one, no speculative layers. | Guardrails; Phase 6 |
| P10 | **Secure by default** | Secrets and personal data are only touched through the server layer; the client bundle contains no key; access is enforced server-side; sessions use protected cookies; payments are confirmed by the provider before an order is written. | Phase 5 security policy |

#### 7.2 Module & boundary rules

Responsibilities and allowed imports, stated once and enforced mechanically:

| Layer / area | Owns | May import | Must never import |
|---|---|---|---|
| Routing & layout | routing, layout, metadata, handlers, composition | feature modules, shared modules, cross-cutting modules | domain logic |
| Feature pages | screens, orchestration of the feature | its own feature modules, shared modules, cross-cutting modules | other features' internals, provider SDKs |
| Feature components | presentation of the feature | its own feature modules, shared modules, helpers | server layer, provider SDKs |
| Feature hooks | data access and local state | its own logic, data, types | views, provider SDKs |
| Feature logic | pure rules: access, progress, totals, labels | types, helpers | UI framework, data sources, provider SDKs |
| Feature data | content and server data access | cross-cutting modules, types | views, provider SDKs in client code |
| Feature schema | validation schemas | types | views, provider SDKs |
| Shared & cross-cutting | shared infrastructure | types, helpers | feature internals, providers |

**Cross-feature rules:** navigation between features happens through routes and shared primitives; a component needed by two features is promoted to the shared layer via Decision Intake — never imported across feature folders.

**Enforcement:** per-folder import-ban lint rules wired into the Phase 6 CI skeleton; violations fail CI on every merge.

#### 7.3 Key abstractions and contracts

- **Content and action status** — the code-level form of the Phase 8 state model. One content state plus N action states per surface:
  - content: idle, loading, success, empty, error, offline
  - action: idle, busy, failed
  A surface exposes one content status plus one action status per action it owns (submit, refresh, load-more, checkout). The view switches on these values — one state value to one widget configuration; no hidden states from null checks.
- **Access contract** — the single place that answers permission questions: a principal is either an unidentified visitor or an identified member; the service answers what the principal may view, purchase, or proceed with. Every call is server-side; the client receives an already-decided answer.
- **Session contract** — current session (null = visitor), create from credentials, destroy.
- **Progress contract** — read position, record progress, list completed items.
- **Transient state contract** — an unidentified visitor's cart merges into the member account on sign-in and never leaks between principals.
- **Error taxonomy** — a small closed set of domain errors (validation, authentication required, not entitled, payment failed, not found, provider unavailable, unknown) mapped per surface to the recorded surface (inline field error, form-level summary, content-area error, banner, or nothing).
- **Analytics & error reporting** — presenters and server actions log events with names from the approved taxonomy; data modules never log. Errors reach the error monitor with the route and principal kind, never with raw personal data.
- **Repository convention** — feature data modules expose typed functions returning a promise of a result and throw typed domain errors; they import only cross-cutting modules and types.

#### 7.4 Component relations and data flow

One unidirectional flow, the same for every feature:

```
View (user intent) → action/hook → server action or handler
   → validation → access check → domain logic → data access
   → result → status update → re-render
```

- **Error taxonomy mapping** per the state matrix: field-level → inline field error; rejected submit → form-level summary (never a toast for a blocked submit — the user loses sight of their input); first-load failure → content-area error with the recorded retry affordance; refresh/pagination failure → keep content plus the recorded banner; background failure → invisible or a minimal indicator.
- **Audience differences** are handled in exactly two places: the session contract (who the principal is) and the access contract (what the principal may see). No third mechanism, and no client-side gate.
- **Analytics/error hooks**: server actions log events with the approved names and parameters; data modules never log (one layer owns analytics).

#### 7.5 The models, in words

Three models are specified in the design record; each is reviewed against the Phase 8 design proof.

- **Package/dependency structure** — a diagram of the layers and the allowed import directions, making illegal dependencies visually obvious.
- **Class contracts** — an exemplar feature showing its presenter, its access/session/progress contracts, its data access, and its analytics dependency — the shape every feature replicates with its own recorded behaviour.
- **Runtime interaction** — the critical path where an unidentified visitor hits a gated capability: request, session lookup, access decision, gate treatment, registration, session creation, analytics, access decision, content delivery, progress read. It exercises persona, session, access, state model, and analytics in one interaction.
- **Route state machine** — the content-status machine and its transitions, including error → retry → success, refresh failure keeping content, gated → (registration) → success, and the offline path. It drives the shared state widgets and the Phase 10 state-transition tests.

#### 7.6 Traceability — every design decision to its source

| Design decision | Derived from |
|---|---|
| Server-first rendering, thin route entries | Phase 6 layers; Phase 3 surface specs |
| Access enforced server-side only | Phase 2 access matrix; Phase 5 security policy |
| Visitor cart merge on sign-in | Phase 2 stories for cart and checkout |
| Session contract with explicit null = visitor | Phase 2 audiences; Phase 3 session model |
| Content/action status model | Phase 8 state model; Phase 3 state model |
| Error taxonomy → surface mapping | State matrix; Phase 3 error branches |
| `logic/` holds pure rules, unit-tested | Phase 6 layers; unit-test baseline |
| Official copy in one source only | Phase 5 content policy; Phase 1 content inventory |
| Captured-fixture API client | Phase 2/3 fixtures; Phase 10 contract replay |
| Analytics hooks in one layer only, approved names | Phase 4 event taxonomy; Phase 10 analytics diff |
| Boundary import bans enforced in CI | Phase 9 CI; Phase 10 verification |
| Numeric budgets gate CI | Phase 1 tolerances; Phase 9 performance job |

#### 7.7 Enforcement

- Per-folder **import-ban lint rules** registered in the Phase 6 CI skeleton — violations fail the build.
- Phase 9 review checklist item: "implemented exactly per specification and this structure — recorded behaviour, uniform mechanism."

**Exit criteria:** codebase design approved; the exemplar contracts implemented in the Phase 6 scaffold; boundary lint rules active in CI; every Phase 3 specification implementable against this structure without invention; the models reviewed alongside the Phase 8 design proof.

---

### Phase 8 — Experience & design system → `phase-8/`

**Purpose:** define a single design layer that faithfully expresses the product's identity across the support matrix, and settle the presentation decisions the product forces on us — light/dark and any other modes, text direction, desktop-first vs mobile-first, page chrome vs content density — explicitly and once, grounded in the product's purpose, goal, and audiences.

**Scope note:** this phase does **not** redesign the product. The current visual identity is the source of truth; audience/goal analysis decides *how* that identity is expressed per breakpoint and mode, not *what it should be*. Proposed visual changes go to the backlog and require written approval.

1. **Design audit of the current product** — colours, typography, spacing, icons, shapes, elevation, motion, component variants, layouts, empty/loading/error states, dark mode, any audience-aware modes, directionality behaviour, and asset formats. Include the design of permission/notification prompts, payment states, and offline states (they are part of the existing experience).
2. **Audience & goal alignment** — the audiences and the product's purpose (Phase 1). Used **only** to pick presentation strategy: one consistent system, or audience-specific density (a visitor browsing vs a member working). Record the decision with rationale.
3. **Theming strategy** — the token system: colour roles, type scale, component variants, and every supported mode. The mode set is fixed here and enforced by a token-level switch, not per-component conditionals.
4. **Design tokens** — single source of truth for colour, typography scale, spacing, radii, elevation, iconography, and motion. No hardcoded style values in components; the type scale is generated and diff-checked in CI where the project supports it.
5. **Component mapping** — existing UI components → the shared set: buttons, inputs, selects, dialogs, drawers, lists, cards, app bars, navigation (header + mobile navigation), tabs, toasts/banners, skeletons, media, and the media player. Flag anything needing a custom component.
6. **Platform adaptation rules** — breakpoint behaviour, direction mirroring rules, safe-area handling for mobile browsers, sticky header and bottom navigation, keyboard handling and focus order, file-picker and share flows, payment redirect and return, and scroll/anchor behaviour of long pages.
7. **Assets & fonts** — the existing font families and image assets: licensing check, format/size parity, and the budget each asset must fit into.
8. **Accessibility & localisation** — contrast, touch-target sizes, screen-reader labels, directionality correctness, typography for the product's primary locale (including numerals and Latin fragments), and the string externalisation rule; match or exceed the current level.
9. **Route states and how errors are shown (state-machine thinking)**
   - **Why:** every surface has states. Most UX bugs in a build come from states nobody checked. "Loading → error" on a content page and on an account page must look different on purpose — because the surface type is different — not by accident.
   - **The model (one shared vocabulary):**
     - Each surface has: idle / loading / success (with content | with no content) / error / offline, plus the **gated** state for a visitor reaching member-only content.
     - Loading has 4 real types — **first load**, **submit**, **refresh**, **load more**. Each can fail, and each failure belongs in a different place.
     - Split the **content state** (the surface's data) from the **action states** (a submit, a refresh, a field check). One surface = 1 content state + many action states. This one split tells you where an error belongs.
     - The state is kept in one status value. The view switches on it: one state value to one look. No hidden states from null checks.
   - **What to record from the current product and the approved stories** (source: Phase 3 specifications + the story document + screenshots):
     - For every surface: what triggers the state → which UI shows (component, text, position) → what comes next. Screenshot each state where possible.
     - Record the **4 error places** per surface: **field error**, **submit error**, **content error**, **background error** — and the widget used: inline text / toast / banner / dialog / full-page / *nothing*.
     - Record the loading look per type: where the spinner is, button progress, skeletons, and whether the user can still interact.
     - Record the **network check**: does the surface check connectivity before calling, or call and show the failure? Note timeouts, retries, and the exact offline message. Where surfaces differ, copy each as it is — the mess is the spec.
     - Record the empty case: what shows when the call succeeds with zero items.
     - Record the **gated case** for every member-only surface: the lock treatment, the registration call to action, and where the visitor lands afterwards.
   - **Decision rules (used only where the product shows nothing, and as the reason for backlog ideas):**
     - **Error belongs to one field** → show it at that field, with the exact approved message.
     - **Submit was rejected** (validation, payment refusal, provider error) → show it at the form level: an inline summary or a dialog. Never a toast for a blocked submit.
     - **First load fails** → the error fills the main content area: message + retry, keeping the page chrome. Same rule everywhere; only the shell differs.
     - **Refresh or load-more fails with content on screen** → do not block: keep the content, show the recorded banner.
     - **Background failure** → invisible or a minimal note.
     - **Offline:** one rule for the whole product, decided once — the connectivity service says whether we are online; the surface checks it before actions that need the network and shows the recorded offline message. For data that loads on its own, let it fail into the normal error state.
     - **Empty result** → a success type with its own layout, text, and action.
   - **Conformance rules:**
     - The product is not consistent between surfaces → copy each surface as it is, and send the "make it the same" idea to the **backlog** with these rules as the reason.
     - The product has *no* behaviour for a state → mark `Needs confirmation`, propose the answer from these rules and the Phase 1 goal, and let the product owner approve. Filling a gap is a recorded decision, never a quiet improvement.
     - "Better idea" notes go to the backlog only.
   - **Implementation notes:** the shared state widgets and the content/action status contracts come from Phase 7; states are built from the tokens and components of items 4–5, never hardcoded. Every state text is an approved string in one constants module.
10. **Design proof** — 3–4 representative surfaces built with the theme: a listing, a content/lesson surface, a sign-in form, and an account surface, plus **one gated/visitor state and one loading/error/empty variant**. Reviewed side by side against the current product at the reference widths, in every mode, in the product's primary direction. Extended: automated accessibility checks plus visual snapshots for the proof surfaces with pinned fonts. The per-feature accessibility audit starts here and becomes a Phase 9 definition-of-done gate.

**Outputs:** `DESIGN-AUDIT.md`, `THEME-DECISION.md`, `DESIGN-TOKENS.md`, `COMPONENT-MAP.md`, `PLATFORM-ADAPTATION.md`, `ASSET-PLAN.md`, **`ROUTE-STATE-MATRIX.md`** (surface × state × error place × audience, extracted from the product and the stories, plus the decision rules and state → component mapping).

**Exit criteria:** token layer implemented; proof surfaces match the current product within the approved visual tolerance and are correct in every mode and direction; tokens and component map approved; **every surface in the inventory has a complete state × error-place × audience row, and every gap marked `Needs confirmation`**; the shared state components are built.

---

### Phase 9 — Implementation → `phase-9/`

- **Order:** foundations (config, session, access, error taxonomy, shared components) → content seeding → design-system proof → **the Phase 7 exemplar realised** → features in dependency order. Features run in **waves of 1–3**, ordered low-risk and highly isolated first within the dependency order; a **rolling two-wave lookahead** is reviewed at each wave end; **provider fixtures are re-recorded at wave boundaries** (a provider may have moved).
- **Per-feature workflow:** read the feature specification + technical specification → check the issue register decisions for this feature → implement data → domain logic → server actions → hooks → views (Phase 7 contracts + Phase 8 tokens and mapped components) → self-check against the story acceptance criteria and the issue decisions → peer review. **Every story in the feature is implemented, including its behaviour for every audience.**
- **Per-feature definition of done:** all acceptance criteria for every linked story pass on the support matrix, **for every audience**; the state matrix row is honoured; every Phase 5 decision for this feature is honoured; **no unapproved change**; only approved dependencies are used; unit tests for logic and hooks pass; the accessibility check passes; the visual diff for the feature is reviewed; the traceability matrix is updated.
- Any newly "needed" fix or dependency is routed through **Decision Intake & Routing** into Phase 5/Phase 4 change control — not implemented on the spot.
- **A feature may land across multiple pull requests; the per-feature definition of done is checked at feature completion, not per pull request.**
- **CI gates on every merge:** lint, typecheck, unit tests, the approved dependency list (no undeclared or substituted packages), the Phase 7 boundary import rules, and the performance budget job (build → measure per surface → fail on breach of the Phase 1 tolerances).

---

### Phase 10 — Verification & acceptance → `phase-10/`

- **Conformance matrix:** each story — every audience's behaviour, on every platform and viewport in the support matrix. A story passes only when every criterion passes in every required combination.
- **Machine-checked evidence (diffs, not only checklists):**
  - **Story-driven end-to-end tests:** one automated spec per story, tagged with the story id, so a failing story names itself.
  - **Audience matrix test:** for every gated capability, an explicit visitor-expectation test and a member-expectation test; a visitor test that accidentally succeeds because the gate leaked is a failure, not a pass.
  - **Contract replay:** captured provider fixtures replayed against the server layer; assert identical request shape, response shape, and error bodies; cross-environment signature test vectors where a provider signs anything.
  - **Analytics diff:** scripted core flows run on both builds/stages; event names, parameters, and ordering diffed against the approved taxonomy; drift fails.
  - **Accessibility gate:** automated scan on every surface in CI plus the manual keyboard/screen-reader pass on the core journeys.
  - **Visual regression:** snapshots at the reference widths in every mode and direction, with pinned fonts.
  - **Performance gate:** the Phase 1 numeric budgets measured on the built artefacts, not on a dev server.
- **Defect verification:** for every issue, confirm the outcome matches the issue decision log, is **evidence-backed**, and that **no undocumented fix exists**.
- **Dependency verification:** the lockfile matches the approved dependency set exactly; no extra, undeclared, or substituted packages; no unresolved advisories; the toolchain version matches the wave pin.
- **Capability verification:** authentication and session, one-time codes, email, payments (including failure and refund paths), media playback and entitlement gating, analytics, error reporting, and search/filtering — each confirmed in a production-like environment.
- **State-transition verification per surface:** load → error, error → retry → success, refresh failure keeps content, gated → (registration) → success, and the offline path.
- **Security and privacy verification:** session fixation and expiry, rate limiting on sign-in and public submission surfaces, cross-site request forgery on state-changing routes, no secrets or personal data in the client bundle, security headers applied, and the account-deletion/export path exercised.
- **Discoverability verification:** per-surface metadata, canonical URLs, site map, robots, structured data, and share previews.
- **Content verification:** every official statement renders from its single source; no duplicated copy in components; all user-visible strings externalised.
- **Accessibility conformance review** with issues triaged as **conformance defects** (always fixed), **pre-existing defects** (per the Phase 5 matrix), or **enhancement requests** (backlog).
- **Intake check:** zero orphan requests — every intake line has a destination; every approved scope change has an updated scope baseline.

---

### Phase 11 — Release, rollout & operations → `phase-11/`

- **Environments:** preview per pull request → staging (production-like data, production-like provider configuration) → production. The toolchain version is pinned per wave.
- **Release builds:** production build for every supported platform from the same source; no environment-specific code paths inside feature modules (configuration is data, not branches).
- **Rollout gates (feature-flag and deploy based):** production traffic 5% → 25% → 100%, promoted only after the agreed minimum hours at each stage **and**: error-free session rate ≥ baseline − 1pt; performance metrics within the Phase 1 budgets; the key funnel within the agreed percentage of baseline. **Baselines are the Phase 1 numbers, approved before Phase 9 ends.** Gate breach → halt the rollout → fix as an integration-induced defect (always fixed, per Phase 5) → resume at the same stage.
- **Rollback:** a deploy revert is the primary rollback (no data migration to undo; the data model is additive); feature flags can disable a new surface without a deploy. If a rollback is not sufficient, the offending surface is disabled by flag first and the defect is fixed forward.
- **Content and data cutover:** the content seeding/import runs before the first production wave; the rehearsal harness result is attached to the release record; any duplicate surface is redirected, not deleted, with the redirect recorded.
- **Discoverability readiness:** site map submission, robots rules, canonical tags, social previews, and structured data where the surface type supports it.
- **Post-release watch** against the Phase 5 register and the error/performance thresholds for the first wave window; incident runbook for the top three failure modes (for example payment failure, message-delivery failure, media playback failure).
- **Operations baseline:** error monitoring dashboards and alert thresholds defined; analytics events verified in production; a backup/restore procedure for the data store if one is in scope; an owner named for each alert.

---

## 4. Cross-cutting mechanisms

**ID conventions**

| Prefix | Meaning | Example |
|---|---|---|
| `REQ-xxx` | Requirement (capability or rule) | `REQ-014` |
| `US-<A>-xxx` | User story — audience code `<A>` (e.g. `V` visitor, `M` member) | `US-M-004` |
| `FEAT-xxx` | Feature (a coherent slice of the product) | `FEAT-07` |
| `SPEC-xxx` | Technical specification for a feature | `SPEC-07` |
| `BUG-xxx` | Known issue / defect | `BUG-012` |
| `INT-xxx` | Intake request (Decision Intake log) | `INT-031` |
| `DEC-xxx` | Recorded decision (baseline, entitlement, exception) | `DEC-004` |

**Artifact roots:** `phase-1` … `phase-11`, plus `intake/` for the Decision Intake log. Every artifact is traceable: requirement → story → feature → specification → issue → dependency → token → module → test.

**Definition of Ready (a story may enter a wave only when all are true)**
1. It has at least one acceptance criterion that is observable and automatable, or an explicit `manual:<reason>` marker.
2. It links to at least one requirement, one feature, and one planned test.
3. Its audience and access behaviour are stated, including what a non-entitled audience sees.
4. Every acceptance criterion referencing a user-visible message points at the approved message in the constants module.
5. Its open questions are logged, not silently decided.
6. Its priority and target release are assigned.

**Definition of Done (a story is done only when all are true)**
1. All acceptance criteria pass on the full support matrix.
2. Every audience's behaviour is verified.
3. Accessibility checks pass for the surface.
4. The state matrix row is honoured.
5. Analytics events, if any, match the approved taxonomy.
6. No unapproved behaviour change.
7. The story is marked `Verified` with an evidence link, and the traceability matrix is updated.

**Status vocabulary:** `Draft → Review → Approved → Implemented → Verified → Released`. Only `Approved` stories may enter an implementation wave. A retired story keeps its id, moves to `Retired`, and records the intake entry that retired it. Ids are never reused.

**Per-phase log formats**
- Intake: `INT-xxx | date | requester | type (A–G) | destination | approver | rationale | cost`
- Defect decision: `BUG-xxx | classification | decision | approver | date | rationale`
- Issue register: `BUG-xxx | severity | reproduction evidence | affected feature/story | impact | workaround | decision`
- Decision record: `DEC-xxx | date | decision | alternatives rejected | cost | approver | affected artifacts`

**Guardrails (non-negotiable, apply to every phase)**
- **Conformance is the definition of done** — an approved story's acceptance criteria pass on every platform, viewport, and audience in the support matrix. Not "it renders".
- Preserve approved rules, validations, messages, routing, permissions, and data models verbatim once approved.
- Ambiguity → logged as `Needs confirmation` and escalated; engineers do not decide product behaviour.
- Licensing: every dependency must permit commercial use if the product is commercial and must support the full support matrix. Restricted, paid, or free-tier-limited options are flagged `Needs confirmation`.
- **Every technology decision recorded in Phase 4 is fixed.** No substitution without a recorded change-control decision.
- **Keep it simple:** plain functions and components, server rendering by default, no dependency-injection container, no state library beyond the mandated one, no speculative abstraction layer.
- **Every audience, always.** Every capability decision states what each audience gets. A capability with no decided behaviour for an audience is a gap, not an accident.
- **Every addition, modification, retirement, or improvement passes through Decision Intake & Routing.** The default destination is the backlog.

---

## 5. The user-story document

**Purpose:** the canonical statement of what the product must do, written from the user's point of view, testable, and traceable to code. It is maintained as the file of record and is never edited in place without an intake entry.

**Canonical story format (every story, no exceptions)**

```
US-<A>-<nnn>          A = audience code from the audience register
Story:      As a <audience>, I want <capability>, so that <benefit>.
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
2. **One capability per story.** "Sign up and receive a confirmation" is two stories.
3. **No implementation wording** — no framework, API, component, query, or cookie names in the story sentence. Behaviour only.
4. **Copy fidelity** — acceptance criteria reference the exact user-visible message where copy is visible; the message lives in one constants module, never inline in a component.
5. **Testability** — every story links to at least one test id before it can be `Approved`. A story with no automatable criterion carries `manual:<reason>`.
6. **Traceability** — story → at least one feature → at least one requirement → at least one test. A story with no requirement link is not ready.
7. **No silent audience drift** — if a story's behaviour differs between audiences, it is split into one story per audience, or one story with two explicit outcomes. Never one story describing both vaguely.
8. **Id hygiene** — ids are never reused. A retired story keeps its id, moves to `Retired`, and records the intake entry that retired it.
9. **Coverage** — every surface in the Phase 1 inventory maps to at least one story; every story maps to at least one surface. Orphans are a Phase 2 exit failure in both directions.
10. **Definition of Done per story** — see Section 4.

**Handling more than one type of user**
1. Give each audience a code in the audience register and use it in every story id for that audience.
2. Keep the access matrix as the single source of truth for who can do what; the matrix is enforced in one place and verified in one place.
3. Access is additive by default: a member's capability set is a superset of a visitor's. Any exception is a recorded decision.
4. When a gated capability has no defined behaviour for the non-entitled audience, that is a defect in the story set — not an implementation detail to improvise.

---

## 6. Roles, communication, risks, and the one-page checklist

### Roles

| Role | Owns |
|---|---|
| Product owner | Scope baseline, story approval, intake decisions, prioritisation, sign-off |
| Technical lead | Architecture, technical specification, conformance authority, dependency decisions |
| Engineers | Implementation, unit tests, self-checks against acceptance criteria |
| Requirements analyst | Phases 1–3 artefacts, traceability, glossary |
| Security owner | Security and privacy policy, security exceptions, security review of intake |
| Content owner | Official copy and published content, terminology, content governance |
| Designer / design-minded engineer | Phase 8 — tokens, component map, state matrix, design proof |
| QA | Phase 10 — conformance matrix, test evidence, accessibility and performance gates |
| Operations owner | Environments, rollout, monitoring, alerting, runbooks, incident response |

### Communication

- Weekly intake review (product owner + technical lead + requester) is the only route for scope requests.
- Per-phase gate review at each phase end: outputs presented, exit criteria checked in writing.
- Wave review at each wave end: rolling two-wave lookahead confirmed or changed.
- Release readiness review before the first production wave and before each later release.
- One source of truth per artefact; status lives in the artefacts, not in people's heads or in chat.

### Risks to the process itself

| Risk | Control |
|---|---|
| Scope creep disguised as "cleanup" | Change-control rule and the closed-set intake destinations |
| Silent fixes disguised as conformance | Issue decision log plus the Phase 10 no-undocumented-fix check |
| Carrying a security issue forward | Explicit security exception policy |
| Audience behaviour drifting apart | The access matrix plus the audience matrix test |
| Defect calls made ad hoc | The written default matrix and named approvers |
| A fixed technology cannot meet an approved story | Escalate as `Needs confirmation`; never substitute silently |
| Provider version conflicts | Phase 4 compatibility matrix and a pinned lockfile |
| Provider behaviour differs per platform | Phase 6 wrappers plus Phase 10 capability verification |
| Licence or commercial-tier limits on a dependency or service | Phase 4 audit with a total-cost column; escalate anything restricted |
| Payment or entitlement defect reaching production | Phase 5 release blockers plus Phase 11 rollout gates |
| Personal-data exposure | Phase 5 privacy policy, server-side-only handling, security gate |
| Content duplicating or contradicting the official copy | Phase 5 content governance and the Phase 10 content verification |
| Directionality or typography regressions | Phase 8 adaptation rules plus visual snapshots |
| Visual drift between breakpoints and modes | Phase 8 tokens and proof surfaces, then the Phase 10 visual gate |
| Theming late → rework | Phase 8 gates implementation through the design proof |
| Theming drifting into redesign | Explicit scope note; visual changes require written approval |
| Conformance verified by humans only | Machine-checked evidence (story-driven e2e, analytics diff, visual and accessibility gates) |
| Rollout promoted on opinion instead of numbers | Phase 11 gates fed by the Phase 1 baselines |
| A provider with no credible path found late | The Phase 1 integration column as an exit blocker |
| Content or data lost at seeding | The Phase 6 seeding design, rehearsal harness, and CI destructive-operation gate |
| Requests bypassing scope control | Decision Intake & Routing, freeze gates, and the Phase 10 orphan check |
| Docs and code disagree | Phase 3 specification plus discrepancy routing |
| Codebase drift from the Phase 7 design | Boundary lint rules in CI plus the Phase 9 review checklist |
| Process heavier than the product | A per-phase "not applicable with recorded justification" rule, and S/M/L wave sizing from Phase 2 |

### One-page checklist

- [ ] Scope baseline signed; out-of-scope written; definition of done agreed
- [ ] Audiences, stakeholders, surfaces, data entities identified and classified
- [ ] Support matrix and numeric quality targets approved, each naming its instrument
- [ ] Integration paths classified; no unresolved "none" on a business-critical relationship
- [ ] Every requirement mapped to a story; every story has criteria and a test link
- [ ] Access matrix states behaviour for every audience
- [ ] Every feature has a technical specification; discrepancies routed
- [ ] Every technology decision recorded, version-pinned, licence-checked
- [ ] Every known issue registered, classified, decided, with reproduction evidence
- [ ] Architecture approved; vertical slice works for every audience; CI green
- [ ] Codebase boundaries enforced by lint; contracts implemented
- [ ] Every surface has a complete state row; design proof reviewed
- [ ] Per-feature definition of done met, per audience
- [ ] Conformance matrix complete; machine-checked evidence attached
- [ ] Rollout gates defined with baselines; rollback rehearsed; owners named

---

## Annex — Optional domain notes

These notes are **optional** and apply only when the product has the matching characteristic. They add detail to a phase; they never add scope.

### A. Accessibility — WCAG 2.2 Level AA
- Perceivable: text contrast 4.5:1 (3:1 for large text), non-text contrast 3:1, visible focus indicators, text alternatives for images and media, correct labelling.
- Operable: all functionality reachable by keyboard, no keyboard traps, focus order matching the visual order, no time limits without extension, target size sufficient, motion can be reduced.
- Understandable: consistent navigation, error identification and correction, labels and instructions, no content in unexpected languages.
- Robust: name, role, value exposed for every control; status changes announced.
- Manual passes still required: focus order, traps, reduced motion, dynamic announcements. Automated scans catch roughly a third of issues.

### B. Versioned content
Products that publish versioned material (courses, documentation, media) need a content-version model: immutable published versions, a pointer to the current version, entitlement tied to a version, and a decision on whether earlier enrolments keep access to older versions (the grandfathering rule in intake type F).

### C. Cross-platform compatibility
Define the support matrix from real usage data, not from the widest possible list. For each supported combination: the features expected to differ, the acceptable degradation, and the oldest version that still receives security fixes. Feature-detect rather than sniff user agents.

### D. Web front-end with third-party services
When the product embeds services (payments, identity, messaging, media, analytics, support), each gets: an integration path from Phase 1, a contract in Phase 3, a licence and cost audit in Phase 4, a failure behaviour in Phase 5, a wrapper module in Phase 6, and a capability verification in Phase 10. Secrets never reach the client bundle; server-side calls are the default; where a client-side widget is unavoidable, the failure state is designed in Phase 8 like any other state.

---

**In one sentence:** Phases 1–3 pin down what the product must do (requirements, canonical stories, and the technical contract); Decision Intake guards scope between phases; Phase 4 fixes the technology and licensing set; Phase 5 turns "no unapproved changes" into an explicit policy for issues, quality, security, and content; Phases 6–8 settle the architecture, the codebase shape, the design system, the state model, and content seeding before code is written at scale; Phases 9–11 deliver and verify conformance for every audience on the full support matrix with numeric gates and machine-checked evidence — none of them change the product scope.
