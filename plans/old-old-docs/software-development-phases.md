# Software Development Phases — A Reusable Walkthrough for Building New Software

| Document control | |
|---|---|
| Version | 2.1 |
| Status | In use |
| Owner | Technical lead |
| Last updated | 25 November 2026 |
| Change history | 1.0 — first issue. 2.0 — phases ordered by dependency with a release loop; written for new software; Phase 1 targets and inventories; Definition of Ready; service requirements before provider contracts; risk-based verification; maintenance phase; communication plan; domain-notes annex. 2.1 — generalized the remaining product-specific content: the worked story example and the content-versioning annex note now describe any product, not one domain. |

> **Purpose of this document:** show a **clear, ordered path** for taking new software from an idea to a released product, and make every step checkable — what you produce, who signs it off, and what must be true before you move on.
>
> **What this document deliberately does not contain:** no programming code, no business specifications for any particular product, and no implementation or infrastructure detail. Tools, packages and services are **decisions made inside the phases**, recorded as outputs — they are the *result* of the process, not the process itself. The one exception is the **annex** at the end, which is optional guidance for specific platforms and domains.
>
> **How to use it:** the phases are ordered by *dependency*, not by calendar. Each phase answers one question, produces named artifacts, and ends with a gate — a written exit criterion, not a meeting. Work passes through all the phases once to reach a **first release**. From then on the process **loops**: every later release re-enters at Phase 2 with its own scope, and re-opens a later phase only where that scope invalidates one of its decisions. A phase whose outputs are already current is closed `Reused`; a phase with nothing to produce is closed `Not applicable` with a written justification. Neither is skipped silently.
>
> **It is written for new software.** Nothing is copied from an earlier product. From the second release onward the product itself is the reference: before an approved behaviour is changed, what it does today is recorded first (Phase 3).

---

## 1. The principles the process rests on

1. **The definition of done is written before work starts.** Scope is a signed document, not an understanding.
2. **Each phase answers exactly one question and ends with a gate.** A phase that answers two questions produces two half-answers.
3. **Behaviour is specified before it is built.** The specification is derived from the approved stories. Once a release exists, the product is the reference: before an approved behaviour is changed, what it does today is recorded first. Assumptions are recorded as questions, never absorbed silently.
4. **One door for change.** Every request to add, alter, drop, or improve something is logged, routed, and answered with a cost. The default answer is "backlog".
5. **Improvements are logged, not silently applied.** An unapproved change is a defect in the process, not a bonus.
6. **Quality thresholds are numbers, not adjectives** — and each one names the instrument that measures it.
7. **Ambiguity is escalated, not decided by the builder.** The team delivering the work does not decide product behaviour.
8. **Ambition is not scope.** Simplify what can be simplified; never simplify away a requirement, a validation, or an accessibility commitment.
9. **Every audience is first-class.** Who can use what is decided, written down, and verified — not left to each screen.
10. **Every decision states what it costs.** A decision without a cost is not a decision.

---

## 2. The phase map

| # | Phase | The question it answers | Principal outputs | Gate |
|---|---|---|---|---|
| 1 | Purpose, audience & boundaries | Why are we building this, for whom, and what is out of scope? | Signed scope baseline; requirement index; audience, stakeholder and surface inventories; quality targets | Scope baseline signed; every target names an instrument |
| 2 | User stories & requirements | What must the product do, from the user's point of view? | Canonical user-story document, access matrix, journey maps, per-feature requirement specs, release plan | Every requirement covered; every story testable; first release defined |
| 3 | Behaviour specification | How will each behaviour actually work, step by step? | Per-feature behaviour specifications, state model, service requirements | No unexplained contradiction |
| — | **Decision Intake & Routing** | How does any change request get answered? | Intake log, decision log | Every request has one destination |
| 4 | Technology & dependency decisions | What do we build on, and how do we know it is fit? | Dependency baseline, selection records, provider due diligence, instrument map | Every capability decided and supported; every service requirement confirmed |
| 5 | Quality, issue & content policy | What is the bar, and who decides when it is not met? | Quality and compliance handbook, issue register, issue decision log | Every known issue registered and decided |
| 6 | Solution design | What are the shape and the structure of the solution, and does one journey work end to end? | Architecture, structure, contracts, decision records, working slice | Shape proven; structure enforceable |
| 7 | Experience design | How does it look, feel, and behave in every state? | Design tokens, component map, adaptation rules, state matrix, design proof | Every surface has a complete state row; proof passed with users |
| 8 | Implementation | Do we build it in a way that can be verified? | Delivered features in waves | Per-feature definition of done met |
| 9 | Verification & acceptance | Does the delivered product do what it promised, for everyone? | Conformance matrix, test report, pilot findings, sign-off | Stories verified and accepted; release candidate stable |
| 10 | Release & operations | How does it reach users safely, and who owns it? | Release plan, go-live checklist, rollout gates, rollback plan, operational ownership | Rollout promoted on numbers, not opinion |
| 11 | Operate & maintain | How is it kept healthy, compliant, and useful? | Service levels, runbooks, governance cadences | Ownership accepted; cadences running |

**Reading the map:** Phases 1–3 define *what* and *how it behaves*. Phases 4–5 define *on what* and *against which bar*. Phases 6–7 define *how it is built and experienced*. Phases 8–11 deliver, verify, release, and operate. Decision Intake runs across all of them.

**The release loop.** The first release passes through every phase. Each later release re-enters at Phase 2 with its own scope. Phase 3 is re-run for every changed behaviour. Phases 4–7 are re-opened only where the new scope invalidates a recorded decision — a new provider, a new quality target, a new contract, a new component — and are otherwise closed `Reused`. Phases 8–11 run for every release.

---

## 3. The phases in detail

### Phase 1 — Purpose, audience & boundaries → `phase-1/`

**Answers:** why are we building this, for whom, and what is explicitly not being built?

**Inputs:** the idea, the request, the context, and the brand or organisational constraints the product must respect.

**Activities**
1. **Problem and goal statement** — the problem in the user's words, what success looks like, and the constraint success is judged against.
2. **Audience register** — every group of people who will use the product, separated by what they can do, not by demographics. The first split is between someone who has *not yet* committed (visitor) and someone who has (member); a product may have further audiences. Each audience gets a short code, used in story identifiers.
3. **Scope boundary** — what is in, what is out, and what is "later". Out-of-scope is written down, not implied.
4. **Platform and support matrix** — the devices, environments, and usage contexts the product must work in, and the fallback for anything older. Where accessibility applies, the assistive-technology pairs to support are listed too. Every later phase is judged against this matrix.
5. **External relationship inventory** — every outside party the product depends on, and the way each relationship will work at a high level. Anything with no credible path is escalated immediately, not discovered later.
6. **Quality targets, not baselines** — new software has nothing to measure, so Phase 1 sets targets. For each quality attribute (speed, responsiveness, resource use, reliability, accessibility level, data handling): a number, a measurement method, the instrument that will measure it, and a tolerance. The first release turns each target into a measured baseline; later releases are judged against the better of the two. Targets are approved here and change only through Decision Intake.
7. **Outcome metrics** — for each goal in activity 1: one metric, its definition, its target, and where it is measured.
8. **Stakeholder register** — everyone who decides, contributes, or must be told: what they decide, what they need, and how often.
9. **Data classification** — every data entity the product will hold is classed public, internal, personal, or sensitive. This drives provider choice (Phase 4), policy (Phase 5), and tests (Phase 9).
10. **Compliance obligations** — every law, standard, and contract that applies, each with the named person who confirmed it and the date. Unknowns are listed as questions, never assumed away.
11. **Surface inventory** — every page, screen, view, or destination a user can reach.
12. **Spikes** — each technical unknown that could invalidate the plan gets a time-boxed experiment and a written finding. A spike ends in a decision, not in code.
13. **Assumptions and constraints log** — what is being taken for granted, and what cannot be changed.
14. **Scope baseline document** — one page, signed: definition of done, delivery unit, explicit non-goals, the approved targets, and the commercial or legal constraints that must not be broken.

**Outputs:** `SCOPE-BASELINE.md` (signed), `REQUIREMENTS-INDEX.md` (numbered requirements + glossary), `AUDIENCE-REGISTER.md`, `STAKEHOLDER-REGISTER.md`, `SUPPORT-MATRIX.md`, `QUALITY-TARGETS.md`, `OUTCOME-METRICS.md`, `DATA-CLASSIFICATION.md`, `COMPLIANCE-OBLIGATIONS.md`, `SURFACE-INVENTORY.md`, `SPIKE-LOG.md`, `ASSUMPTIONS-LOG.md`.

**Exit criteria:** every audience, stakeholder, capability, surface, dependency, and data entity is identified and numbered — and data is classified; compliance obligations are confirmed or listed as questions; every target and outcome metric names its instrument; every spike has a written finding; out-of-scope is written; the scope baseline is signed.

---

### Phase 2 — User stories & requirements (the WHAT) → `phase-2/`

**Answers:** what must the product do, from the user's point of view, and how will we know it did it?

**Inputs:** the Phase 1 outputs.

**Activities**
1. **Journey map per audience** — the end-to-end path each audience takes to reach its goal, step by step, including the moments where it is likely to stop or drop out. The map is the input that finds missing stories.
2. **The canonical user-story document** — one story per capability, in one format, for every audience. This is the centre of the whole process; the format, the Definition of Ready, the consistency rules, and the method for handling several user types are in **Section 5**.
3. **Feature, story, task hierarchy** — a feature is a coherent slice of the product; a story is one capability for one audience, small enough to finish within one work cycle; tasks are how a story is built. Stories are vertical slices (each delivers something valuable end to end) and are written to be independent, negotiable, valuable, estimable, small, and testable.
4. **Access and visibility matrix** — one row per capability, one column per audience (as many as the product has), with the rule each cell states. This matrix is the single source of truth for *who can do what*, enforced in exactly one place in the solution (Phase 6) and verified in exactly one place (Phase 9).
5. **Per-feature requirement specifications** — for each feature: purpose, related stories, business rules and validations, flows (main, alternate, exception) with pre- and postconditions, data touched and its class, dependencies, what is out of scope for the feature, non-functional notes, known issues, and open questions.
6. **Non-functional requirements traced** — accessibility, performance, privacy, localisation, and reliability requirements get requirement identifiers like any other, and each one reaches the quality criteria of at least one story. A quality target with no story behind it is not built.
7. **Sizing** — each feature is classified small, medium, or large, by surface area, audience coupling, and dependency weight. Sizing drives wave assignment in Phase 8.
8. **Prioritisation and release slicing** — P0 stories form the first release; P1 and P2 go to later releases unless Decision Intake moves them. Every story is assigned to a release.
9. **Traceability matrix** — requirement (functional and non-functional) → story → feature → specification → issue → decision → test, so nothing is orphaned in either direction.
10. **Open questions** — every unknown is listed, marked `Needs confirmation`, and becomes an entry in Decision Intake.

**Outputs:** `USER-STORIES.md` (canonical), `JOURNEY-MAPS.md`, `ACCESS-MATRIX.md`, `FEAT-SPEC-xxx.md` per feature, `FEATURE-INDEX.md` (with sizing), `RELEASE-PLAN.md` (story → release), `TRACEABILITY-MATRIX.md`.

**Exit criteria:** every requirement, functional or not, maps to at least one story; every surface in the Phase 1 inventory is covered by at least one story, and every journey step has stories or a recorded gap; every story has at least one acceptance criterion and one verification method; the access matrix states behaviour for every audience; every story is assigned to a release, and every P0 story either satisfies the Definition of Ready or is listed with what it lacks; all ambiguities are logged.

---

### Phase 3 — Behaviour specification (the HOW it will behave) → `phase-3/`

**Answers:** for each capability, what will actually happen — step by step, state by state?

**Inputs:** the Phase 2 outputs.

**Activities**
1. **Entry points and navigation** — every surface, how it is reached, what can reach it directly, and how navigation behaves in each direction.
2. **The data behind each capability** — the entities, their fields, who owns each field, and the class Phase 1 assigned to each (public, internal, personal, sensitive).
3. **Rules as they will be enforced** — every validation, permission, entitlement, calculation, and threshold, written as the rule, not as the mechanism.
4. **External service requirements** — for each outside relationship, stated without naming any provider: what we request, what we expect back, and how the product must behave on timeout, on refusal, on partial failure, and on a repeated notification. These requirements become the selection criteria in Phase 4.
5. **State model per surface** — the states each surface can be in and how they follow one another, written as behaviour. `STATE-MODEL.md` is produced here; Experience design (Phase 7) later assigns each state its appearance in `STATE-MATRIX.md`. The model never changes there — only its treatment is decided.
6. **Error behaviour** — for each state, what the user is told, in what form, and where it appears.
7. **Accessibility behaviour** — for every surface: the keyboard path, the focus order, what is announced to assistive technology and when, how timed content can be extended, and what alternative exists for media.
8. **Measurement points** — the events that record the behaviour, using names and parameters from the approved analytics taxonomy, so that every outcome metric from Phase 1 can be computed.
9. **Content change behaviour** — what a user who is in the middle of something sees when the content underneath changes, following the versioning rule in the Phase 5 handbook.
10. **Degraded-connectivity behaviour** — what still works on a slow or interrupted connection, what waits, and what the user is told.
11. **Content and message sources** — which single place holds each piece of official wording, and the rule that stops it being written twice.
12. **Contradictions and gaps** — where a specification cannot satisfy a story, or two stories contradict each other. Each is routed: to a decision, to the issue register, or to intake. **Contradictions are never silently resolved.**

**Contract confirmation (after Phase 4).** Once providers are selected, every external service requirement is checked against the chosen provider's actual contract and the result is recorded. A requirement the provider cannot meet returns to Decision Intake.

**Outputs:** `SPEC-xxx.md` per feature, `STATE-MODEL.md`, `SERVICE-REQUIREMENTS.md`, `OPEN-CONTRADICTIONS.md`.

**Exit criteria:** every feature has a specification; the surface and entity inventories reconcile with Phase 1; every access rule has a named enforcement point; accessibility behaviour, measurement points, and content-change behaviour are stated for every surface they affect; every external service requirement is provider-agnostic and complete; contract confirmation is scheduled; no unexplained contradiction remains.

---

### Decision Intake & Routing (cross-cutting, from Phase 2 onward) → `intake/`

**Purpose:** disciplined work lives or dies by what it refuses to do. This is the **single door** for every request to add, change, drop, or improve anything. Every request is asked the same questions, lands in exactly one destination, and gets a log line. Requesters always get an answer with a cost attached.

**Principles**
- **The default answer is "backlog."** The approved story set for a release is its definition of done; a "yes" must justify itself against the wave it delays.
- **Closed-set routing.** Exactly seven destinations. "Park it" is not a destination.
- **No decision without cost.** Any "yes" states what slips — which wave, which release.
- **One intake, one log.** Routine requests are reviewed in a fixed recurring slot, not as ad-hoc interruptions.

**Never routed:** conformance with an accessibility or privacy requirement is never an intake item. It is always destination 1.

**Decision service levels**
- **Blocking** — a question that stops work is answered within one business day.
- **Routine** — everything else waits for the recurring slot.
- **Urgent security or privacy matter** — handled immediately (type H).

**Intake form (every request, four lines):** what · why now · requester · cost of *not* doing it.

#### Question trees by request type

**A — Add a new capability**
1. Is it already covered by an approved story? → **Yes** → it is not new; route to B or C.
2. Is it required to make an approved story work for every audience (an access path, a sign-in step, a payment confirmation)? → **Yes** → an expected-completeness item → Phase 2 spec, allowed.
3. Can the release ship without it? → **Yes** → **Backlog**.
4. Otherwise (business-blocking)? → **Approved scope change**: written product + technical approval, scope baseline updated, affected waves re-estimated, slip stated.
5. Does it touch access rights, sensitive data, or payments? → the security reviewer approves regardless of destination.

**B — Modify approved behaviour**
1. Is the current behaviour a defect? → **Yes** → **Phase 5** (the policy classifies it, not the requester).
2. Visual or wording change? → **Backlog** (visual changes require written approval per Phase 7).
3. Forced by an outside party, a platform, or the law? → **Forced change**: minimum compliance, the difference from approved behaviour documented, product approves. No ride-along improvements.
4. "Better but not necessary"? → **Backlog**. Always.

**C — What to build (scope selection)**
1. Does it serve a Phase 1 goal or outcome metric? → **No** → **Backlog**.
2. Is it commercially or contractually required? → if yes, it belongs in the release.
3. Is there a credible way to deliver it? → no path on a critical capability is already a Phase 1 exit blocker.
4. Sizing class → wave assignment (Phase 8).
- **Default: every approved story is built.** Dropping one is a product decision with a traceability entry, never an engineering one.

**D — Improve or restructure while building**
1. Does it change observable behaviour? → **Yes** → it is type B. Stop.
2. Internal restructure only, behaviour identical, tests green, inside the feature already being built? → **Allowed**; the reviewer confirms behaviour is identical and notes it.
3. Cross-feature restructure? → **Backlog**.
4. Does it need a new dependency to feel nicer? → **Phase 4** change control.

**E — Fill a gap** (no behaviour was ever defined)
→ `Needs confirmation`: propose the answer from the decision rules and the Phase 1 goal, let the product owner approve, log it. Gap-filling is a recorded decision, never a quiet improvement.

**F — Access or entitlement change** (who can do what)
1. Does this change what an audience that is *not yet* a member can do? → **Yes** → the product owner decides explicitly, with the commercial effect stated; the access matrix and every affected story are updated in the same change.
2. Does it change what an existing member can do? → same rule.
3. Is it forced by an outside party? → **Forced change**, documented.
4. Does it affect prices, refunds, or access to something already sold? → **never decided here** — product plus commercial owner, recorded, and existing access is protected (grandfathering rule).

**G — Content or wording change**
1. Does it alter an official statement? → the single official source is updated **only by its content owner**, and the change is recorded; the product never holds a second copy.
2. Does it change a message that an acceptance criterion depends on? → the criterion is updated in the same change; criterion and message must never diverge.
3. Translation or terminology change? → content owner plus a technical reviewer for presentation correctness; recorded.

**H — Urgent security or privacy matter**
→ A suspected vulnerability, a data incident, or a legal obligation with a deadline skips the recurring slot. The product owner and security reviewer are informed immediately, containment is decided the same day, and the decision log line is written before the work starts.

#### Routing destinations (closed set)

| # | Destination | Owner | Artifact |
|---|---|---|---|
| 1 | Conformance — proceed | Technical lead | Phase 2 specification |
| 2 | Conformance gap-fill | Product owner | Intake log + updated story |
| 3 | Defect → Phase 5 policy | Product + technical lead / security reviewer | Issue decision log |
| 4 | Backlog (default) | Product owner | Intake log |
| 5 | Approved scope change | Product + technical lead (written) | Scope baseline diff + re-estimate |
| 6 | Forced change (external) | Product owner | Difference record |
| 7 | Dependency change → Phase 4 | Technical lead | Change-control log |

#### Governance rules
- **One line per decision:** identifier · date · requester · type (A–H) · destination · approver · rationale · cost · **status** (open or closed) · **link** to the story or issue the request produced.
- **Verification check (Phase 9):** zero orphan requests — every intake line has a destination, every "yes" has an approval and a stated slip.

**Exit criteria:** every request logged with exactly one destination; nothing unclassified; every approved scope change has an updated baseline and a re-estimate.

---

### Phase 4 — Technology & dependency decisions → `phase-4/`

**Answers:** what do we build on, and how do we know each choice is fit, supported, and safe?

**Inputs:** the capability list from Phases 2–3, the Phase 1 quality targets and outcome metrics, and the Phase 3 service requirements.

**Activities**
1. **The mandated baseline** — the technologies the project commits to, recorded once, not swapped without a recorded decision. **Review trigger:** the baseline is re-examined when a major version of any part is released, when a mandated choice fails an approved story, or at a set interval — whichever comes first.
2. **Compliance check for each** — licence terms and whether they permit the intended use, support across the Phase 1 support matrix, maintenance health and release cadence, community size and activity, security status including transitive dependencies, and total cost of ownership.
3. **Top-three selection for significant choices** — for a capability that is hard to replace, touches personal data or money, or couples more than a few days of work: three candidates evaluated against the same criteria, ranked, with a recommended choice, the reason it beat the others, a fallback, and the cost of leaving later. Every other capability gets one recorded choice with its reason.
4. **Provider due diligence** — for every external service: processing terms and sub-processors, data location, availability commitment and support, rate limits and price at the expected scale, export and exit plan, how closely the test environment matches production, and the semantics of notifications and retries. A provider that fails a Phase 3 service requirement is not selected.
5. **Version pinning and compatibility** — exact versions, a compatibility matrix across the toolchain, the support matrix, and the providers, and an upgrade policy fixed for the project.
6. **Configuration parity** — the environment, capability, and permission configuration each platform needs so that the product behaves identically to the approved specification.
7. **Capabilities the gates depend on** — the release gate needs traffic splitting; the quality targets need measurement. Each Phase 1 target and outcome metric is mapped to the capability that measures it (error monitoring, real-user measurement, product analytics, traffic splitting). A target with no instrument returns to Phase 1.
8. **Ongoing dependency governance** — the policy is fixed here: a recurring review of advisories and updates, a maximum age for security patches, and a yearly re-check of provider terms. Phase 11 executes it.
9. **Contract confirmation** — with providers selected, every Phase 3 service requirement is checked against the chosen provider's actual contract and the result is recorded. A requirement the provider cannot meet returns to Decision Intake.
10. **Fallback rule** — if no acceptable option exists for a capability, document the alternative approach. **Never** change the specified behaviour and never substitute a mandated choice silently.

**Outputs:** `DEPENDENCY-BASELINE.md` (with compliance columns and pinned versions), `SELECTION-RECORDS.md`, `PROVIDER-DUE-DILIGENCE.md`, `LICENCE-AUDIT.md`, `COMPATIBILITY-MATRIX.md`, `CONFIGURATION-PARITY.md`, `INSTRUMENT-MAP.md`, `DEPENDENCY-GOVERNANCE.md`.

**Exit criteria:** the baseline is fixed, pinned, compliance-checked, and mapped to capabilities; every significant choice has three evaluated candidates and one selection; every provider passed due diligence; licences and support coverage confirmed; security screening complete; every target and outcome metric has an instrument; every Phase 3 service requirement is confirmed against a chosen provider or routed; the dependency-governance policy is written.

---

### Phase 5 — Quality, issue & content policy → `phase-5/`

**Purpose:** "no unapproved changes" is only workable if there is a **written, decided policy** for issues, quality thresholds, security, privacy, and content. Decide it before building, so nobody improvises a judgement call mid-flight.

**Inputs:** issues found so far, per-feature issue references, dependency security screening, the Phase 1 quality targets.

**1. Issue register** — one entry per issue: description, severity, reproduction steps, affected requirement and story, user impact, workaround, and state. Issues come from building, from verification, from the pilot, and from use after release.

**Reproduce, then decide.** Reproduction evidence is **required before** any decision is recorded — a conformance failure is never confused with a deliberate improvement.

**2. Severity and resolution times** — a fixed scale is defined before the first issue is filed. For example: **critical** — a core journey is broken or data is at risk; **serious** — a journey is impaired with no workaround; **moderate** — impaired with a workaround; **minor** — cosmetic. Each level has a resolution target. Issues are triaged on a fixed recurring occasion, not as they arrive.

**3. Classification**
- **Conformance defect** — the product does not do what an approved story says. Default: **fix**.
- **Integration-induced defect** — caused by an outside dependency or platform. Action: **always fixed**; it is a regression, not a "fix".
- **Content defect** — incorrect or outdated content or wording. Routed to the content owner (item 8), never patched quietly in place.
- **Out-of-scope defect** — real, but in behaviour no approved story covers. Recorded, and either becomes a story through Decision Intake or waits in the backlog.

**4. Fix-or-defer matrix (defaults written down)**
- **Fix now** — anything violating an approved story, blocking access, a purchase, or a core journey; any data-loss defect.
- **Fix and document** — cosmetic, low severity, non-blocking, no data-integrity or security effect.
- **Defer** — out of scope, low impact, and not touched by the current wave.
- **Block until decided** — anything unclassifiable is `Needs confirmation` and escalated.

**5. Quality policy** — the Phase 1 targets are the contract and a build gate; the supported environment matrix is a release obligation; and the release blockers are defined up front (for example: sign-up, sign-in, payment, access to paid content, or playback broken; the error rate above target; an accessibility failure on a core journey; any data loss).

**6. Accessibility policy**
- **Target:** WCAG 2.2 Level AA for web surfaces, confirmed manually. For non-web surfaces, the equivalent accessibility standard is named in Phase 1.
- **Automation is necessary and not sufficient.** Automated checks run in the build; a manual keyboard and screen-reader pass is done by someone other than the author of the surface.
- **Assistive-technology pairs** to support are listed in the support matrix.
- **Design input:** accessibility is specified at design time (Phase 7), not tested in afterwards.
- **Resolution times:** critical and serious barriers follow the issue resolution times; moderate in the next release; minor by agreement.
- **Exceptions** are recorded with a reason, a compensating measure, and an expiry date.
- **Content:** material the product displays or distributes meets the same target — captions, transcripts, text alternatives, readable documents.
- **Statement:** an accessibility statement with a contact route is published at launch.

**7. Security & privacy policy** — the sensitive surfaces are named (sign-in, sessions, personal data, payments, anything a user submits); a must-fix-regardless list; the rules for collecting, storing, sharing, and deleting personal data according to its Phase 1 class; a rule that a change affecting personal data or access rights is a recorded decision; who approves exceptions and how disclosure is logged.
- **Incident response:** severity definitions, the steps from detection through containment, assessment, notification, and recovery, an owner for each step, and a review after any serious incident.
- **Threat modelling:** required for the sensitive journeys; performed in Phase 6; its findings become requirements or issues.

**8. Content governance policy** — who owns content and official statements; the single-source rule; terminology and translation rules.
- **Lifecycle:** content moves author → subject review → approve → publish → version → retire, with a named approver at each transition.
- **Versioning rule:** a published version is immutable once a user holds progress or a record against it. Changes are classed as **editorial** (no effect on users), **substantive** (a recorded decision: keep user records and flag the change, or reset), or **structural** (changes what is possible afterwards — always a recorded decision). Translations are tied to a source version. Alternative formats such as captions and transcripts are versioned with their content.
- **Content quality check:** before publication and after every change — links, media playback, caption timing, reading order, text alternatives.

**9. Governance** — who decides (product + technical lead for conformance; security reviewer for security; content owner for content), one line per issue, and the rule that anything outside the policy is a scope change.

**Outputs:** `QUALITY-COMPLIANCE-HANDBOOK.md` — one document with five sections: issue policy, quality, accessibility, security & privacy, content — plus `ISSUE-REGISTER.md` and `ISSUE-DECISION-LOG.md`.

**Exit criteria:** every known issue registered, classified, decided, and approved **with reproduction evidence**; severity scale and resolution times defined; release blockers defined; accessibility target and manual-verification rule written; security, privacy, and incident rules written; content ownership, lifecycle, and versioning rule recorded; the handbook is traceable to requirements and stories and wired into the Phase 8 definition of done and Phase 9 verification.

---

### Phase 6 — Solution design → `phase-6/`

**Answers:** what are the shape and the structure of the solution, and does one complete journey work end to end before we scale?

**Inputs:** Phases 2–5 outputs.

The phase has two exits. **Exit A** proves the shape. **Exit B** fixes the structure.

#### Part A — The shape

1. **Layers and responsibilities** — a small number of layers with one job each: the surfaces that render and emit intent; the rules that decide; the boundary that mediates with everything outside the product; and the data the product owns. Every layer depends only downward, and shared modules never reach into feature modules.
2. **Where decisions are enforced** — for each rule that matters (validation, access, calculation, sequencing), name the single place it is enforced, and forbid the same rule being decided twice in two layers.
3. **The audience model** — how the product knows who is asking, what distinguishes an unauthenticated visitor from a member, and how the Phase 2 access matrix is applied consistently.
4. **The environment model** — the environments the product runs in, what varies between them, and the rule that variation is configuration rather than branching logic. **Environment data rules:** no real personal data outside production; each environment uses its own provider test accounts.
5. **Quality scenarios and degradation** — each Phase 1 quality target is turned into concrete scenarios of the form "when this happens under these conditions, the product does that", including what the user sees when each external provider is slow, unavailable, or refuses.
6. **Threat modelling** — the sensitive journeys (sign-in, payment, anything handling personal data) are walked through for abuse cases; findings become requirements or issues.
7. **Launch content and data** — if anything must exist at launch (prepared content, seed data, accounts), it is imported additively, never destructively; rehearsed on realistic snapshots before release; and gated automatically against destructive operations. If nothing must, close this item `Not applicable`.
8. **Design decision records** — each significant decision is recorded with an identifier: the context, the alternatives considered, the decision, and its consequences.
9. **Prove the pattern** — one complete journey, chosen as the smallest that touches the riskiest parts, built end to end and verified **for every audience**, before the feature waves scale.

**Exit A:** the architecture is approved; decision records are written; the vertical slice passes for every audience; the launch-content rehearsal is green or the item is not applicable.

#### Part B — The structure

10. **Module structure and boundaries** — the layout with, for each area: what it owns, what it may use, and what it must never reach for. Plus the rules for shared code: what may be promoted to a shared area and by what decision.
11. **Key contracts** — the small number of agreements the whole product depends on, described in words:
    - **Content state and action states** — one content state per surface, plus one action state per action that surface owns. This single split is what tells you where an error belongs.
    - **The access contract** — one place that answers "may this person do this?", used by every surface, and answered on the server side of the boundary, never only in the interface.
    - **The session contract** — how the current person is identified, including the case where there is no session.
    - **The continuity contract** — how a member's position and history are recorded and resumed.
    - **The error taxonomy** — a small closed set of failure categories, each with a defined presentation per surface.
    - **The analytics contract** — the event taxonomy for what users do, who may emit it, and the rule that exactly one layer owns it. Operational measures (health, errors, speed) are a separate concern and never share this contract.
12. **Data and decision flow** — one flow, the same for every feature: intent → boundary → validation → access check → rule → data → result → status → re-render. Plus the rules for where errors surface (field, form, content area, background) and which failures are silent by design.
13. **Structural models** — the three relationships worth drawing: the dependency structure between areas (so illegal dependencies are visible), the contracts every feature replicates (with one worked exemplar), and the runtime interaction on the most critical journey (which exercises audience, access, state, and measurement at once). They are versioned artifacts with an owner.
14. **Contract changes and exceptions** — changing a shared contract goes through Decision Intake, and every consumer is updated in the same change. A boundary violation is allowed only as a recorded exception with a reason and an expiry date.
15. **Working agreements** — what a review must cover; the branch and merge flow; the largest change that may be reviewed as one unit; and the minimum documentation a new team member needs (how to set up, an overview of the design, and where decisions are recorded).
16. **Traceability** — a table mapping each structural decision to the phase and artifact it came from.
17. **Enforcement** — the automatic checks that make the structure real: boundaries enforced in the build, the definition-of-done checklist item, and the Phase 9 check that behaviour **and** structure both hold.

**Exit B:** the structure is approved and enforceable; every Phase 3 specification can be implemented against it without invention; the exemplar contracts exist; the boundary checks are active; the working agreements are written.

**Outputs:** `ARCHITECTURE.md`, `QUALITY-SCENARIOS.md`, `DECISION-RECORDS.md`, `THREAT-MODEL.md`, `DESIGN-STRUCTURE.md`, `WORKING-AGREEMENTS.md`, the proven vertical slice, the launch-content rehearsal.

---

### Phase 7 — Experience design → `phase-7/`

**Purpose:** create one design layer that expresses the product's identity across every screen size, theme, and language, and settle the presentation decisions a product forces on us — explicitly and once, grounded in the audience and the goal from Phase 1.

**Scope note:** the product is new, so its identity is created here — within the approved brand — and then held. Any visual change after the design proof is approved goes through Decision Intake.

1. **Design inputs** — the brand assets and constraints that exist (logo, fixed colours, tone), references the stakeholders agree on, and the platform conventions to respect. Where no brand exists, the inputs are the Phase 1 goals and audience.
2. **Direction** — a small number of alternative visual directions explored within a time-box. One is approved before any tokens are built.
3. **Audience and goal alignment** — used **only** to choose a presentation strategy: one consistent system, or different density per audience. The decision is recorded with its rationale.
4. **Design tokens** — one source of truth for colour roles, type scale, spacing, radii, elevation, iconography, and motion. No hardcoded values in surfaces; the token set is generated where a scale exists and diff-checked in the build.
5. **Component inventory and mapping** — every element the product needs is mapped to a shared component. Each component is specified with all its states, its keyboard behaviour, where focus lands and how it is shown, its accessible name, and its colour pairs with their contrast checked at token level. Target sizes meet the accessibility target. Anything purpose-built is flagged with the reason.
6. **Adaptation rules** — behaviour per screen size, per theme, per language direction, plus safe areas, keyboard and focus behaviour, the header and navigation patterns, and the rules for long-content pages and interrupted journeys.
7. **Assets and fonts** — what is needed, its licensing, its format and size budget, and what each asset must fit into.
8. **Accessibility and language** — contrast, target sizes, screen-reader labelling, focus order and visibility, reduced motion, language direction, text expansion, and string externalisation. Each is a design decision recorded against the component it belongs to.
9. **Content design** — microcopy, error messages, empty states, labels and helper text: written at design time, in the product's tone, at a readability level suited to the audience, and kept in one place per language.
10. **Task and learning design** — for products that teach or guide: how content is navigated, how progress is made clear, how assessments and feedback are presented, and how a user returns to where they stopped. For other products, the equivalent: the core task designed end to end.
11. **The state model per surface (state-matrix thinking)**
    - **Why:** every surface has states, and most experience defects come from states nobody designed. "Loading then error" on two different surfaces should differ on purpose, because the surfaces differ — not by accident.
    - **The model (one shared vocabulary):**
      - Each surface has: idle, loading, success (with content or with none), error, and unavailable-connection — plus the access case (a visitor at a member-only surface), session expiring in the middle of a task, and content retired or no longer available.
      - Loading has four real types — **first load**, **submit**, **refresh**, **load more**. Each can fail, and each failure belongs in a different place.
      - The **content state** (the surface's data) is separate from the **action states** (a submit, a refresh, a field check). One surface = one content state + many action states. This one split tells you where an error belongs.
      - The state is kept as one status value. The surface switches on it: one state value → one look. No hidden states from null checks.
    - **Two artifacts, one model.** `STATE-MODEL.md` (Phase 3) says which states a surface has and how they follow one another. `STATE-MATRIX.md` (here) assigns each state its appearance, message, and next step, per audience.
    - **What to define, for every surface, from the approved stories:**
      - What triggers the state → what is shown (component, exact message, position) → what comes next.
      - The **four error places**: field, submit, content, and background — and which presentation each uses: inline, transient message, banner, dialogue, full surface, or nothing.
      - The loading appearance per type: where the indicator sits, whether the surface stays interactive, whether skeletons are used.
      - The **connection check**: whether the surface checks before acting or acts and shows the failure; the timeouts, the retries, and the exact message.
      - The empty case; the access case (what is withheld, what the visitor is shown instead, where they land next); session expiry mid-task; content retired.
    - **Decision rules** — the default for every surface:
      - An error that belongs to one field is shown at that field, with the exact approved message.
      - A rejected submit is shown at the form level — an inline summary or a dialogue. Never a transient message for a blocked submit; the user loses sight of their input.
      - A first-load failure fills the main content area: message plus retry, keeping the page chrome.
      - A refresh or load-more failure with content already on screen does not block: the content stays and a notice appears.
      - A background failure is invisible or a minimal note.
      - The connection check is one rule for the whole product, decided once; data that loads on its own is allowed to fail into the normal error state.
      - An empty result is a success type with its own layout, message, and action.
      - A session that expires mid-task keeps the user's input and returns them to the task after they sign in again.
      - One rule per state applies across all surfaces unless a story records a different behaviour for one of them.
    - **Rules for gaps and ideas:**
      - Where no story defines a state, mark it `Needs confirmation`, propose the answer from the decision rules and the Phase 1 goal, and let the product owner approve. Filling a gap is a recorded decision, never a quiet improvement.
      - "Better idea" notes raised after the design is approved go to Decision Intake. This section sets the standard; it does not license later change.
12. **The design proof** — representative surfaces built with the tokens and components: one browsing surface, one detail surface, one form, one member surface, plus **one access/visitor state and one loading/error/empty variant**. Reviewed at the reference sizes, in every theme and language direction.
    - **Pass criteria:** every state on the proof surfaces has an approved design; the automated accessibility checks pass; a manual keyboard and screen-reader pass is done; the built surface matches the approved design within the agreed visual tolerance — a numeric threshold set before the review.
    - **Usability test:** three to five people per audience attempt their main task on the proof surfaces. Findings are triaged through Decision Intake, and barriers are fixed before approval.
    - **Who approves:** the design owner and the product owner.

**Outputs:** `DESIGN-DIRECTION.md`, `DESIGN-TOKENS.md`, `COMPONENT-MAP.md`, `ADAPTATION-RULES.md`, `ASSET-PLAN.md`, `CONTENT-DESIGN.md`, **`STATE-MATRIX.md`** (surface × state × error place × audience, plus the decision rules and the state-to-component mapping).

**Exit criteria:** the token layer is in place; the proof surfaces pass their pass criteria in every theme and direction; tokens and component map approved; **every surface in the inventory has a complete state × error-place × audience row, and every gap is marked `Needs confirmation`**; the shared state components are built; the usability findings are triaged.

---

### Phase 8 — Implementation → `phase-8/`

**Order:** foundations first (shared configuration, session, access checks, error model), then launch content if any, then the shared components approved in the design proof, then **the Phase 6 exemplar realised**, then features in dependency order.

**Waves.** Features are delivered in waves of one to three, ordered low-risk and highly isolated first within the dependency order. A rolling two-wave lookahead is reviewed at each wave end. External fixtures are re-captured at wave boundaries, because the other side may have moved.

**Per-feature workflow:** read the requirement spec and the behaviour spec → check the issue register's decisions for this feature → build in layer order (data, rules, boundary, orchestration, surfaces) → self-check against every acceptance criterion and every issue decision → peer review. **Every story of the feature is implemented, including its behaviour for every audience.**

**Per-feature definition of done**
- Every acceptance criterion for every linked story passes, **for every audience**, at the tier the test strategy assigns it.
- The state matrix row is honoured, including the access case.
- Every Phase 5 decision for this feature is honoured; **no unapproved change**.
- Only mandated or approved dependencies are used.
- Tests pass for the rules and the boundary; the accessibility check passes; the visual difference for the feature is reviewed.
- The traceability matrix is updated.

**Change control.** Any newly needed fix or dependency is routed through Decision Intake into Phase 5 or Phase 4 — never applied on the spot.

**Continuous integration gates on every merge:** static checks, type checks where the stack supports them, tests, the approved-dependency list (no undeclared or substituted entries), the Phase 6 boundary checks, and the size/performance budget job against the Phase 1 tolerances.

**A feature may span several changes; the definition of done is checked at feature completion, not per change.**

---

### Phase 9 — Verification & acceptance → `phase-9/`

- **Conformance matrix, in tiers.** **Tier 1** — critical journeys and every access-controlled path — is verified across the full support matrix, with an expectation per audience: a visitor test that succeeds because access leaked is a **failure**. **Tier 2** — every other story — is verified on the primary environment, with visual snapshots on the remaining engines.
- **Test strategy (risk-based).** Every story names how it is verified; automation is spent where failure would hurt most.
  - **Unit and component** — rules, validations, calculations. Run on every change.
  - **Integration** — each third-party contract against a recorded fixture, including timeout, refusal, retry, and repeated-notification paths. Run on every change.
  - **End-to-end** — only critical journeys and every access-controlled path, tagged with the story identifier so a failure names the requirement it breaks.
  - **Accessibility** — automated scan in the build; a manual keyboard and screen-reader pass on every new surface; a manual audit of the core journeys before public release.
  - **Visual** — snapshots at the reference sizes, in every theme and language direction, on at least two engines.
  - **Performance** — measured on the built product under stated conditions: device profile, network throttling, data volume, and the percentile that counts. After release, real-user measurement replaces laboratory numbers as the gate.
  - **Privacy and security** — session handling and expiry, rate limiting on sensitive actions, protection of state-changing requests, no secrets or personal data reaching the client, consent behaviour before consent is given, and the account-deletion or export path.
- **Pilot before public rollout.** A small group of real users — from each audience the product has — uses the release candidate in a production-like environment and attempts their main tasks. Findings are triaged through the Phase 5 matrix. The rollout is not promoted while a critical or serious finding is open.
- **Release-candidate stability.** A release candidate may not be proposed while a critical or serious issue is open. Moderate and minor issues are accepted or deferred through the Phase 5 matrix and recorded.
- **Issue verification:** for every registered issue, the outcome matches the decision log, is evidence-backed, and **no undocumented fix exists**.
- **Dependency verification:** the recorded dependency set matches the baseline plus approved selections exactly; nothing extra, undeclared, or substituted; no unresolved advisories; the toolchain matches the wave pin.
- **Capability verification:** each external relationship and each platform capability confirmed in a production-like environment, including its failure path.
- **State-transition verification per surface:** load→error, error→retry→success, refresh failure keeps content, access-gated→(membership)→success, session expiry mid-task, and the unavailable-connection path.
- **Discoverability verification:** per-surface metadata, canonical addresses, sitemaps, and sharing previews, for the surfaces that are public.
- **Content verification:** every official statement renders from its single source; no wording is duplicated in place; all user-facing strings are externalised; the content quality check from the handbook has been run.
- **Intake check:** zero orphan requests; every approved scope change has an updated scope baseline.
- **Test report.** One report per release: issues found after the previous release (escapes), the share of critical journeys covered by automation, the accessibility trend, and the performance results against targets.
- **Acceptance and sign-off.** Stories are *verified* by the team and *accepted* by the product owner, both on evidence. Sign-off: product and technical lead, with defects triaged as conformance defects (always fixed), out-of-scope defects (per the Phase 5 matrix), or enhancement requests (backlog).

---

### Phase 10 — Release & operations → `phase-10/`

- **Environments:** a review environment per change, a staging environment that mirrors production, then production. The toolchain version is pinned per wave.
- **Release readiness:** the production build is produced from one source for every supported environment; no environment-specific logic inside feature areas — configuration is data.
- **Go-live compliance checklist** — before the first public release: the required notices published, the consent mechanism active, the terms for paid content published (prices, refunds), the accessibility statement published, and the provider agreements signed. Each item has an owner and is confirmed once, in writing.
- **Rollout gates:** production traffic moves in stages (5% → 25% → 100%), promoted only after the agreed minimum time at each stage **and**: the reliability measure within the Phase 1 target, the measured performance within the Phase 1 budgets, and the key journey conversion within the agreed margin of its outcome-metric target. **The first release is judged against targets; each later release against the previous release's measured baseline, whichever is stricter.** A breach halts the rollout, is fixed as a conformance or integration-induced defect (always fixed, per Phase 5), and the rollout resumes at the same stage.
- **Rollback:** revert to the previous release as the primary mechanism; a switch that disables a new surface without a release as the secondary. **Compatibility rule:** until the rollback window has closed, no release includes a change the previous release cannot tolerate — data, formats, and shared contracts are only changed in a way the previous release still accepts.
- **Launch content:** any content or data that must exist at launch is loaded before the first production wave, with the rehearsal result attached to the release record.
- **User communication:** release notes for every release, and a notice ahead of any change that alters how users work, what they pay, or what they can access.
- **Backup, recovery, export:** what the product owns is backed up on a stated schedule; recovery objectives (how much data may be lost, how long recovery may take) are agreed and tested by a restore drill; data held by providers is exported on a stated schedule, so the product is never dependent on one provider's continued goodwill.
- **Discoverability readiness:** search and sharing metadata published and verified for public surfaces.
- **Operational ownership:** who is alerted, who responds, what the first-response expectation is, and the runbook for the three most likely failure modes.
- **Post-release watch:** against the Phase 5 register and the reliability and performance targets for the first release window, with a written decision to continue, hold, or roll back.

---

### Phase 11 — Operate & maintain → `phase-11/`

**Answers:** how is the product kept healthy, compliant, and useful after release?

- **Service levels** — for each critical journey: target availability, response time, and error rate; who is alerted; first-response and resolution times by severity, using the Phase 5 scale.
- **Incident management** — detection, escalation, communication to users, resolution, and a written review after every serious incident. The review's actions enter the backlog.
- **Problem management** — recurring incidents are investigated for a root cause; the cause is fixed or recorded.
- **Dependency governance** — executes the Phase 4 policy: a recurring review of advisories and updates, security patches within the maximum age, planned platform upgrades, and a yearly re-check of provider terms and prices.
- **Content operations** — scheduled publishing, the content quality check on every change, translation synchronisation, and retirement of outdated material, following the lifecycle in the handbook.
- **Compliance operations** — accessibility re-audited each release (automated) and at a set interval (manual); the privacy rules re-checked against what the product actually does; exceptions renewed or closed before they expire.
- **User feedback** — support requests and accessibility complaints feed Decision Intake; trends are reviewed on a fixed recurring occasion.
- **Sustainability** — a fixed share of capacity for technical debt, the minimum documentation kept current (the Phase 6 working agreements), and a periodic decision to continue, change, or retire each part of the product.

**Outputs:** `SERVICE-LEVELS.md`, `RUNBOOKS.md`, the governance cadences in operation.

**Exit criteria:** service levels agreed; runbooks exist for the most likely failure modes; each cadence has an owner and has run at least once.

---

## 4. Cross-cutting mechanisms

**Traceability chain (the spine of the whole process).**
Goal → requirement (functional and non-functional) → story → feature → specification → issue → decision → dependency → token → surface → test. Every artifact points to the one before it, and every one of them points to a test. Anything that cannot be traced is either orphaned work or an undocumented decision — both fail the Phase 9 check.

**Identifier conventions (consistent so they can be referenced from anywhere).**

| Prefix | Meaning |
|---|---|
| `REQ-nnn` | A requirement or rule, functional or non-functional |
| `US-<AUD>-nnn` | A user story, tagged with the audience code from the audience register |
| `FEAT-nnn` | A feature (a coherent slice of the product) |
| `SPEC-nnn` | The behaviour specification for a feature |
| `BUG-nnn` | A registered issue or defect |
| `INT-nnn` | An intake request |
| `DEC-nnn` | A recorded decision, including design decisions |

**Governance**
- Every phase has a named owner and a written exit criterion; the exit criterion is the gate, not a meeting.
- No phase may be closed on opinion — the evidence is the artifact.
- A phase that produces nothing for your project is closed `Not applicable`, and a phase whose outputs are already current is closed `Reused`, both with a written justification in the decision log.
- One line per decision applies to intake, issues, and approvals alike. An intake line carries its status and the link to what it produced, so the whole project's history is one readable file per category.
- **Document control:** every named artifact carries a version, an owner, and a change history.

**Artifact catalogue (minimum contents of each).**

| Phase | Artifact | Minimum contents |
|---|---|---|
| 1 | `SCOPE-BASELINE.md` | Definition of done; delivery unit; non-goals; approved targets; constraints; signatures |
| 1 | `REQUIREMENTS-INDEX.md` | Identifier; statement; type (functional or non-functional); source; status; glossary |
| 1 | `AUDIENCE-REGISTER.md`, `STAKEHOLDER-REGISTER.md` | Audience, code, goals, restrictions — and who decides what, needs what, how often |
| 1 | `SUPPORT-MATRIX.md` | Environments; versions; tiers; assistive-technology pairs; fallback |
| 1 | `QUALITY-TARGETS.md`, `OUTCOME-METRICS.md` | Attribute, target, method, instrument, tolerance — and goal, metric, definition, target, where measured |
| 1 | `DATA-CLASSIFICATION.md`, `COMPLIANCE-OBLIGATIONS.md` | Entity, fields, class, purpose, retention — and obligation, why it applies, confirmed by, date |
| 1 | `SURFACE-INVENTORY.md` | Surface; audience; purpose; entry points |
| 1 | `SPIKE-LOG.md`, `ASSUMPTIONS-LOG.md` | Question, time-box, finding, decision — and assumption or constraint, impact if wrong |
| 2 | `JOURNEY-MAPS.md` | Audience; steps; drop-out points; stories per step |
| 2 | `USER-STORIES.md` | The canonical format (Section 5) |
| 2 | `ACCESS-MATRIX.md` | Capability × audience; rule per cell; enforcement point; story |
| 2 | `FEAT-SPEC-xxx.md` | Purpose; stories; rules; flows; data touched; out of scope; open questions |
| 2 | `FEATURE-INDEX.md`, `RELEASE-PLAN.md` | Feature, size, release — and story → release |
| 2 | `TRACEABILITY-MATRIX.md` | Requirement → story → feature → specification → issue → decision → test |
| 3 | `SPEC-xxx.md` | Entry points; data; rules; state model; error, accessibility, and measurement behaviour |
| 3 | `STATE-MODEL.md` | Surface; states; transitions |
| 3 | `SERVICE-REQUIREMENTS.md`, `OPEN-CONTRADICTIONS.md` | Service, request, expected response, failure behaviour — and item, stories affected, destination |
| — | `INTAKE-LOG.md`, `DECISION-LOG.md` | The one-line format (Decision Intake) |
| 4 | `DEPENDENCY-BASELINE.md`, `SELECTION-RECORDS.md` | Capability, choice, version, licence, review trigger — and candidates, ranking, reason, fallback, exit cost |
| 4 | `PROVIDER-DUE-DILIGENCE.md` | Provider; terms; data location; availability; limits; exit plan |
| 4 | `INSTRUMENT-MAP.md`, `DEPENDENCY-GOVERNANCE.md` | Target or metric, capability that measures it — and review cadence, patch maximum age, re-check interval |
| 5 | `QUALITY-COMPLIANCE-HANDBOOK.md` | Five sections: issues, quality, accessibility, security & privacy, content |
| 5 | `ISSUE-REGISTER.md`, `ISSUE-DECISION-LOG.md` | Issue fields — and the one-line decision format |
| 6 | `ARCHITECTURE.md`, `QUALITY-SCENARIOS.md` | Layers; enforcement points; degradation scenarios |
| 6 | `DECISION-RECORDS.md` | Context; alternatives; decision; consequences |
| 6 | `DESIGN-STRUCTURE.md`, `WORKING-AGREEMENTS.md` | Boundaries; contracts; flow — and review, merge flow, documentation minimum |
| 7 | `STATE-MATRIX.md` | Surface × state × error place × audience → treatment |
| 7 | `COMPONENT-MAP.md`, `DESIGN-TOKENS.md` | Component, states, keyboard, focus, name, contrast — and the token set |
| 8 | Per-feature records | Acceptance results; issue decisions honoured; traceability updated |
| 9 | Test report, pilot findings | Escapes; automation coverage; accessibility trend; performance results; pilot triage |
| 10 | `RELEASE-CHECKLIST.md`, `RUNBOOKS.md` | Gates; owners; rollback steps; failure modes |
| 11 | `SERVICE-LEVELS.md` | Journey; availability; response; alerting |

---

## 5. The user-story document

**Why it is the centre of the process.** Everything downstream is a translation of it: the specifications (Phase 3) say how it behaves, the design (Phase 7) says how it looks in each state, the implementation (Phase 8) builds it, and the verification (Phase 9) proves it. If a story is vague, everything after it is vague in the same way. That is why this document has one format, enforced.

**The canonical format — every story, no exceptions.**

```text
ID:          US-<AUD>-nnn     Feature: FEAT-nnn     Requirement: REQ-nnn
Audience:    <code from the audience register>
Story:       As a <role>, I want <capability>, so that <benefit>.
Acceptance:  1. Given … / When … / Then …
             2. Given … / When … / Then …
Quality:     <performance, accessibility, privacy or language criteria, or "none">
Data:        <personal data touched: none | list, class, purpose>
Depends on:  <stories, services, decisions>
Verified by: <automated: … | manual: … | design review: …>
Release:     <first | later>
Design:      <link, or "to design">
Status:      Draft → Ready → In progress → Verified → Accepted → Released
```

**Definition of Ready** (agreed by the product owner and the technical lead before a story enters a wave): acceptance criteria are complete and testable; the design is linked; dependencies are resolved; the verification approach is agreed; the story is small enough to finish within one work cycle.

**Who moves each state.** Draft → Ready: the product owner and technical lead at the Ready review. In progress: the team pulls the story. Verified: the team, on evidence. Accepted: the product owner, on evidence. Released: at release.

**Consistency rules (enforced, not aspirational).**
1. **One format.** The block above, in this order, with these fields. No free-form stories.
2. **One capability per story.** Two capabilities in one sentence are two stories. The *want* is single; the acceptance criteria may list several conditions.
3. **No implementation wording.** The story describes behaviour and outcome, never the mechanism.
4. **Exact wording where it is user-visible.** A message referenced by a criterion has one home; it is never written twice.
5. **Verification named.** A story carries at least one verification method before it can be `Ready`; a criterion that cannot be automated says so and why.
6. **Traceability.** Every story points to at least one requirement, one feature, and one verification method.
7. **No audience drift.** If behaviour differs between audiences, the story is split, or it explicitly states every outcome. One story never describes two audiences vaguely.
8. **Identifier hygiene.** Identifiers are never reused; a retired story keeps its identifier, is marked retired, and names the decision that retired it.
9. **Bidirectional coverage.** Every surface in the Phase 1 inventory maps to at least one story, every journey step has stories or a recorded gap, and every story maps to at least one surface. Orphans fail the Phase 2 exit.
10. **Definition of done per story:** criteria pass at the tier the test strategy assigns; behaviour verified for every affected audience; the accessibility check passes for the surface; any analytics event matches the approved taxonomy; no unapproved behaviour change; the story is marked `Verified`, then `Accepted`, with an evidence link.

### Handling more than one type of user

This is where most products go wrong, because a feature built for the committed user is quietly unusable for the visitor, and a feature built for the visitor quietly gives away what should require commitment.

**Method.**
1. **Name the audiences by what they can do**, not by who they are. The first split is almost always between someone who has not yet committed and someone who has; a product may have more audiences, and each gets a column.
2. **Build one access matrix and treat it as the single source of truth.** One row per capability, one column per audience, one rule per cell: allowed, limited to a subset, not allowed, or decided later. The matrix is what Phase 6 enforces and Phase 9 verifies.
3. **Every restricted capability states the visitor's alternative.** A wall with no next step is a defect, not a policy. The alternative is stated in the story, designed in Phase 7, and checked in Phase 9.
4. **Write the story once per audience where the behaviour differs.** A shared story that says "members can X, visitors see Y" is acceptable only when every outcome is written explicitly in the same criteria.
5. **Write shared behaviour once.** Surface-level behaviour that is identical for everyone is one story, tagged for every audience it applies to.
6. **Decide upgrades deliberately.** When someone becomes a member, state what happens to their session, their saved items, and anything they were holding as a visitor — continuity is part of the story, not an implementation detail.
7. **Changes to the matrix are intake type F.** Any change to what an audience can do is a recorded decision with its commercial effect stated, and the matrix, the affected stories, and the specification are updated together.

**The matrix template** (fill one row per capability; add or remove audience columns to match the audience register).

| Capability | Visitor | Member | `<further audience>` | Enforcement point | Story |
|---|---|---|---|---|---|
| `<public capability>` | Full | Full | Full | Public | `US-…` |
| `<restricted capability>` | Limited subset + next step | Full | Full | Membership check | `US-…` |
| `<member-only capability>` | Not available + next step | Full | `<decide>` | Membership check | `US-…` |
| `<account capability>` | Not available | Full | `<decide>` | Session | `US-…` |
| `<transaction capability>` | Redirected to sign-up first | Full | `<decide>` | Membership + transaction record | `US-…` |

**A worked example** (a service product with a visitor, a customer, and an operator; structure, not content — replace with your own):

> **US-CUS-nnn — Resume a request.** As a customer, I want to return to the request I submitted, so that I can continue without searching.
>
> *Acceptance:*
> 1. Given I have an open request, when I open my account, then that request is offered first and its current status is shown.
> 2. Given the terms I accepted changed after I submitted it, when I open the request, then the version I accepted is kept and the change is flagged, as the content policy records.
>
> *Quality:* the offer appears within the performance target for the surface; the change of status is announced to assistive technology.
> *Data:* request history — personal — purpose: deliver the service.
> *Depends on:* sign-in, the request list, the status contract.
> *Verified by:* automated journey test (criterion 1); manual announcement check; design review.
> *Release:* first.

Note what the example makes explicit that a vaguer story would hide: what the customer sees when the underlying terms change, the accessibility behaviour, the class of data touched, and how each criterion is verified.

---

## 6. Roles, communication, risks, and the one-page checklist

### Roles

| Role | Owns |
|---|---|
| Product owner | Scope baseline, issue and gap decisions, intake routing, scope-change approval, story acceptance |
| Technical lead | Architecture, structure, dependency decisions, conformance authority |
| Requirements analyst | Phases 1–3, story and specification quality, traceability |
| Content owner | Content and official statements, wording, terminology, the content lifecycle |
| Design owner | Design system, tokens, state matrix, design proof |
| Security reviewer | Security and privacy policy, exceptions, sensitive-surface review, incident response |
| Quality owner | Verification, test report, release gates, sign-off |
| Builders | Delivery within the approved waves, honouring the definitions of done |

**Covering the roles with two or three developers.** A small team merges responsibilities; it never drops one.

| Responsibility | Covered by |
|---|---|
| Product owner: scope, intake, acceptance | One named person; may be part-time |
| Technical lead and conformance authority | One of the developers |
| Delivery | One to two developers |
| Design | A part-time designer, or a developer with design review from outside |
| Quality | A second developer reviews; the product owner accepts |
| Security and privacy review | The product owner with the handbook checklist, or an external reviewer |
| Content ownership | A subject expert |

### Communication and collaboration

| Event | When | Output |
|---|---|---|
| Daily coordination | Each working day, ten minutes | Blockers named |
| Scope planning | At the start of each wave | Work pulled under the Definition of Ready |
| Review | At the end of each wave | Working software shown to stakeholders; stories accepted or returned |
| Retrospective | At the end of each wave | One or two process changes |
| Intake review | The recurring slot | Routed requests |
| Blocking decision | Within one business day | Decision log line |
| Urgent security or privacy matter | Immediately | Decision log line |
| Dependency review | Monthly | Patch plan |
| Handbook review | Each release | Policy kept current |

**Decision service levels:** a question that stops work is answered within one business day; a routine request waits for the recurring intake slot; a security or privacy matter is handled immediately. If a decision owner is unavailable, a named deputy decides — a decision never waits for a person.

### Risks to the process itself

| Risk | Control |
|---|---|
| Scope creep disguised as cleanup | Decision Intake; default destination is backlog |
| Silent fixes disguised as conformance | Issue decision log + Phase 9 check for undocumented fixes |
| Audiences drifting apart | Access matrix + explicit per-audience expectation tests |
| Defect calls made ad hoc | Written default matrix with named approvers |
| A committed technology failing to meet a requirement | Escalate as a confirmation; never substitute silently |
| Commercial or licence limits discovered late | Licence and cost audit in Phase 4, before building |
| Quality gates set after the work | Numeric targets approved in Phase 1, each with its instrument |
| Design decisions made late | Phase 7 gates implementation through the design proof |
| Design drifting into redesign | After the proof, visual changes need written approval |
| Conformance verified by opinion | Machine-checked evidence in Phase 9 |
| Rollout promoted on opinion | Phase 10 gates fed by the Phase 1 targets |
| The process costing more than the product | `Not applicable` and `Reused` rules per phase, with a written justification |
| Launch content lost or incomplete at release | Phase 6 import design + rehearsal + a destructive-operation gate |
| Documentation and reality disagree | Phase 3 contradictions list, routed and never absorbed |
| One person becomes a single point of failure | Working agreements and a documentation minimum (Phase 6); a named deputy for decisions |

### One-page checklist

| Phase | Ask before closing |
|---|---|
| 1 | Do we know why, for whom, and what is out? Is every inventory complete and the data classified? Does every target name an instrument? Is the baseline signed? |
| 2 | Does every requirement have a story? Does every story have a criterion and a verification method? Is every audience's behaviour stated, and the first release defined? |
| 3 | Can every specification be built without inventing behaviour? Is every service requirement provider-agnostic? Is every contradiction routed? |
| Intake | Has every request one destination, one approver, a stated cost, a status, and a link to what it produced? |
| 4 | Is every capability decided, supported, licensed, and safe? Does every provider pass due diligence? Is every service requirement confirmed? |
| 5 | Is every issue registered, reproduced, classified, and decided? Is the severity scale written? Do the accessibility and content rules exist? |
| 6 | Does one complete journey work end to end for every audience? Is the structure enforceable? Are the working agreements written? |
| 7 | Does every surface have a complete state × error-place × audience row? Did the proof pass with users? |
| 8 | Does the feature meet its definition of done for every audience, with no unapproved change? |
| 9 | Does every story pass at its tier? Is the pilot triaged? Is the release candidate stable, and is the test report written? |
| 10 | Is the go-live checklist confirmed? Is the rollout promoted on numbers, rollback compatible, and a restore drill done? |
| 11 | Are service levels agreed, runbooks written, and the governance cadences running with owners? |

---

## Annex — Domain notes (optional)

The main document applies to any software. These notes add what specific platforms and domains need on top. Use the notes that apply and close the rest `Not applicable`.

### A. Accessibility — WCAG 2.2 Level AA

**Thread the target through every phase.**

| Phase | Accessibility deliverable |
|---|---|
| 1 | Target named (WCAG 2.2 AA for web surfaces; the equivalent standard elsewhere); assistive-technology pairs in the support matrix; accessibility requirements in the requirements index |
| 2 | An accessibility quality criterion on every story that renders or controls something |
| 3 | Keyboard paths, focus order, announcements, timing controls, alternatives for media |
| 4 | Components and services screened for accessibility (media players, payment widgets, consent tools) |
| 5 | The accessibility policy section |
| 6 | Where alternatives are served; what degrades gracefully |
| 7 | Component specifications with keyboard behaviour, focus, names, and contrast pairs |
| 8 | The accessibility check in the definition of done |
| 9 | Automated scan, manual pass, and audit of core journeys |
| 10 | Accessibility statement published |
| 11 | Re-audit cadence and a feedback channel |

**Criteria that matter most in a content-heavy product** (from WCAG 2.2): captions, audio description, and media alternatives (1.2.2, 1.2.3, 1.2.5); keyboard operation (2.1.1); timing adjustable, for timed tasks (2.2.1); focus order (2.4.3); focus not obscured by sticky headers (2.4.11); dragging movements with a single-pointer alternative (2.5.7); target size, at least 24 by 24 CSS pixels (2.5.8); contrast for text and for controls (1.4.3, 1.4.11); reflow at 320 CSS pixels (1.4.10); consistent help (3.2.6); error identification and suggestions (3.3.1, 3.3.3); redundant entry (3.3.7); accessible authentication — no puzzles, pasting allowed (3.3.8); status messages announced, for progress and save feedback (4.1.3); language of page, for a multilingual site (3.1.1).

**Automation is not conformance.** Automated checks detect only a portion of accessibility barriers. Conformance is claimed only after manual testing with a keyboard, with a screen reader, and — for a public launch — by people who rely on assistive technology.

**Content is included.** Material the product displays is content: every video has captions and a transcript, every diagram a text alternative, every downloadable document an accessible format. The content quality check in the handbook verifies this per change.

### B. Content versioning — products with versioned content

When the content *is* the product — learning material, documentation, media, regulated text — it changes while users are mid-item. The handbook's lifecycle and versioning rule (Phase 5) are applied as follows.

- **A user's record is pinned to the version they accepted.** Updating an item never rewrites a user's history.
- **Classify every change.** *Editorial* (a typo, a clearer sentence): publish, no notice. *Substantive* (a corrected explanation, a replaced example): publish, flag the item as updated for users who already used it, keep their record. *Structural* (an item removed, a prerequisite added, an assessment changed): a recorded decision on what happens to existing progress, and a notice to affected users.
- **Schedule around the user's workflow.** Publishing is scheduled so that users are not confronted with structural changes in the middle of a session or a deadline period.
- **Translations follow the source version.** A translation records which source version it matches; a source change marks the translation as out of date until it is updated.
- **Alternative formats are versioned with their content.** A new video means new captions and a new transcript, published together.
- **Content quality check on every change:** links, media playback, caption timing, reading order, text alternatives, and readability.

### C. Cross-browser compatibility — web products

- **Tiers and a version policy.** Tier 1 environments (the current and previous versions of the major evergreen engines, and mobile Safari two system versions back) carry the full matrix. Tier 2 environments (older versions, less common engines) get a best-effort guarantee: core journeys work, visual polish is not promised.
- **Assistive-technology pairs** are part of the matrix: one screen reader per major platform, paired with the browser it is most used with.
- **A divergence register.** Keep a list of behaviours known to differ between engines and check it whenever one is used: bidirectional and mixed-direction text; font fallback and line height; viewport units and toolbar behaviour on mobile browsers; autoplay policies for media; redirect and cookie blocking that can break third-party sign-in; pop-up blocking in payment flows; scroll and sticky positioning.
- **Testing practice.** Test on real devices for the engine most different from the development machine. Run visual regression on at least two engines for changed components. Detect features rather than browsers, and define what degrades when a feature is missing.
- **Language direction is a first-class axis.** Every visual check runs in every language direction the product supports.

### D. Web front-end with third-party services (for example a server-rendered React application such as Next.js)

The main document is platform-neutral; these notes keep it practical for a web front-end that depends on external providers for sign-in, payments, email, media, and analytics.

- **Decide rendering and freshness per surface.** For every surface, record whether its content is fixed at build time, refreshed on a schedule, or fetched on each request — and why. This decision is part of the architecture (Phase 6) and is what makes the performance targets achievable.
- **Secrets never reach the browser.** Provider keys and tokens are used only on the server side of the boundary. The client receives results, never credentials.
- **Access is checked at the boundary.** Route protection and the access contract run before a protected surface is rendered; a hidden interface element is never the gate.
- **Every provider has a degraded state.** The quality scenarios (Phase 6) state what the user sees when sign-in, payment, media delivery, or analytics is slow or down, and the state matrix (Phase 7) designs it.
- **Notifications and retries are contract-tested.** Repeated delivery, out-of-order delivery, and forged requests are covered by the integration tests (Phase 9).
- **Redirects are constrained.** After sign-in and payment, the product returns only to destinations it has itself approved.
- **What ships to the browser is budgeted.** Each surface carries a size budget from the Phase 1 targets; media, fonts, and third-party scripts are counted against it.
- **The hosting platform supplies the gate instruments.** Traffic splitting, preview environments, and real-user measurement are selected in Phase 4 and are the reason the release gates can be evaluated at all.
- **Public surfaces carry their own metadata.** Title, description, canonical address, and sharing preview are defined per surface and verified in Phase 9.

---

**In one sentence:** define what you are building and for whom, specify the behaviour in one consistent story format, decide the bar and the tools deliberately, design and build one journey at a time against fixed boundaries, prove every story for every audience on measured evidence, release in stages that stop themselves when the numbers slip — and keep it running.
