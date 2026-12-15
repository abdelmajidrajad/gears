# Development Plan — Gheras Academy · FEAT-07 Contact & enquiry (Next.js 16 App Router)

> **Scope.** `FEAT-07` only: `/contact-us` and what it mounts. Template: `docs/development-plan-template.md`, headings and order unchanged.
> **Inputs.** INVENTORY = `.kilo/plans/1796217979258-feature-inventory.md` §7 (including its built-not-mounted note). PLANS = `plans/old-old-docs/`, current generation.
> **As-built basis.** The working tree on 2026-12-13: HEAD `2115212` plus uncommitted changes, listed in `FEAT-11`.
> **As-built rule.** Mounted → `Implemented`. Built but not mounted, or not implemented → `Draft` + an `INT-xxx`. `Verified` only with test evidence. Code decides as-is, PLANS decides approved intent, INVENTORY decides scope; every disagreement becomes an `INT-xxx`.

| Alias | File |
|---|---|
| PH1 / PH2 / PH3 / PH4 / PH5 / LOG | `plans/old-old-docs/`: `REQUIREMENTS.md 16-50-00-381.md` · `USER-STORIES.md 16-50-00-386.md` · `TECHNICAL-SPEC.md` · `DESIGN-SYSTEM.md 16-50-00-388.md` · `VERIFICATION-REPORT.md` · `INTAKE-LOG.md` |
| F-REQ / F-SPEC / F-US | `plans/old-old-docs/{REQUIREMENTS,SPECIFICATION,USER-STORIES}.md 16-50-00-41{5,5,6}.md` |
| F-DESIGN | `plans/old-old-docs/DESIGN.md 16-50-00-412.md` |

**Interpretation / assumptions (confirm before execution):** The contact page is built and mounted. Its enquiry form works as designed and delivers nothing: it opens the visitor's own mail client. Its channel list shows four of the six channels the approved requirement names, and the map is not on the page. None of the gaps is decided here.

**Guardrails (non-negotiable, apply to every phase)**
- Product guardrails unchanged — PH1 L69–97.
- No account is required to contact the academy, and none may be (F-SPEC L13; F-DESIGN L123–124).
- A blocked submit shows an inline summary, never a toast (F-SPEC L68–69).
- The honeypot's success must look identical to a real one (F-DESIGN L94–95).
- The success panel must not claim more than happened (F-DESIGN L89–92).

**ID conventions** — PH1 L101–113. Next free when written: `INT-060`. This document raises `INT-060` and `INT-061` and no `REQ`, `US`, `FEAT`, `SPEC` or `DEC`.

---

### Phase 1 — Requirements Analysis & Specifications (the WHAT & WHY) → `phase-1/REQUIREMENTS.md`

Owning documents: PH1 and F-REQ.

*Analysis*

**1. Project overview.** The contact page gives a visitor every way to reach the academy — channels, hours, address, map, social links — and takes an enquiry through the academy's only public submission form.
- **Success criterion:** `REQ-053`…`REQ-056` pass for both personas; `REQ-057` and `REQ-077` once the backend and an e-mail provider exist. None is shown to pass today (PH5 §2.1).
- **Out of scope until decided:** a real delivery path (`INT-005`); a backend inside this app (`DEC-007`, `DEC-010`).

**2. Starting point — the product as built** (PH1 L161–325)

*Entry-point inventory* (PH1 L167–198; F-REQ L13–15). No new entry point requested.

| # | Address | Purpose | Persona access | Data dependency | Rendering |
|---|---|---|---|---|---|
| 17 | `/contact-us` | Channels, community band, enquiry form | Public, identical | `contact/data/contact.ts` | server shell → client; `metadata` + `robots: index/follow` |

*Feature inventory* — INVENTORY §7 rows with as-built status.

| INV | Capability | Status | Trace | Key file |
|---|---|---|---|---|
| 7.1 | Contact hero | Implemented | none — `INT-061` | `components/ContactHero.tsx`, `config/contact-config.ts` |
| 7.2 | Contact form with validation | Implemented | `REQ-054`, `REQ-055` · `US-P1-026`, `US-P1-027` | `components/ContactForm.tsx`, `schema/index.ts` |
| 7.3 | Contact channels bento grid | Implemented — **4 of the 6 channels in the data are rendered** | `REQ-053` · `US-P1-025` → `INT-060` | `components/ContactBentoGrid.tsx` L12–15, L40–45 |
| 7.4 | Community band (فتيات غراس) | Implemented | `REQ-056` · `US-X-012` (owned by `FEAT-10`) | `components/ContactCommunityBand.tsx` |
| 7.5 | Social links row | Implemented | `US-X-012` | `components/ContactSocialLinks.tsx`, `SocialIcons.tsx` |
| 7.6 | Reusable contact fields | Implemented | none — `INT-061` | `components/ContactFormField.tsx` |
| — | Embedded map with directions link | **Draft** — built, never mounted | `INT-060` | `components/ContactMap.tsx` L7 |
| — | Channel card | **Draft** — built, never mounted | `INT-060` | `components/ChannelCard.tsx` L14 |

What the page shows, item by item, against `US-P1-025`:

| Promised | As built | Evidence |
|---|---|---|
| E-mail | ✅ shown — `info@gheras-3elm.com` | `data/contact.ts` L59–65 |
| Social links | ✅ shown — four channels from `ACADEMY_SOCIAL_CHANNELS` | `data/contact.ts` L82–97 |
| Working hours | ❌ **in the data, not rendered** — `الأحد – الخميس: 9:00 صباحاً – 6:00 مساءً` | `data/contact.ts` L73–79 |
| Address | ❌ **in the data, not rendered** — `عمّان، الأردن` | `data/contact.ts` L66–72 |
| Map | ❌ **component not mounted** | `ContactPage.tsx`; `ContactMap.tsx` |
| Phone | ❌ **no phone channel exists in the data** | `data/contact.ts` L35–80 |

*Data & content inventory.* No stored data. Reference content: `CONTACT_CHANNELS` (6), `SOCIAL_LINKS` (4 — a second export of that name), `FATAYAT_GHERAS` (4 channels), `MAP_EMBED_URL`, `DIRECTIONS_URL` (`data/contact.ts`). Form copy in `config/contact-config.ts`; validation rules and messages in `schema/index.ts`. Planned table: `enquiries` — anonymous by design (F-REQ L30–36).

*Content readiness* (PH1 L278–291): channel data is present but two of six entries are unreachable; the phone channel has no content; two contact e-mail addresses exist (`INT-028`).

*Planning inputs* — PH1 L293–306.

**3. Audience & goal analysis — personas** (PH1 L329–376)

| | **Persona 1** (`US-P1-xxx`) — زائر | **Persona 2** (`US-P2-xxx`) — مسجّل الدخول |
|---|---|---|
| Primary goal here | Reach the academy, or send an enquiry | **Identical** |
| Capabilities | Channels, community band, form | **Identical** |
| Key question | "How do I reach a human, and did my message arrive?" | Same |

**Persona rules:** identical behaviour; all four stories are persona 1's (F-US L3–5). Persona 3 receives enquiries in a planned operator inbox (`INT-029`).

**4. Support matrix** — by reference: PH1 L380–403. Delta: none specific; the matrix itself is unapproved (`INT-018`).

**5. Constraints** — by reference: PH1 L407–429. Delta: `zod` is imported and undeclared → `INT-016`.

**6. Integration path classification** (PH1 L433–465; PH2 L1136–1142)

| Capability | Path | Provider | As built | Notes |
|---|---|---|---|---|
| Map | external embed | Google Maps | **not rendered** — the embed exists only in an unmounted component | PH2 L1324 counts it as a live integration → `INT-060` |
| Enquiry delivery | e-mail handoff | the **visitor's own** mail client via `mailto:` | live — nothing is stored or sent by the site | real delivery undecided → `INT-005` |

**7. Scope baseline** — by reference: PH1 L469–482. Feature slice: none beyond the global ones.

**8. Change-control note** — by reference: PH1 L486–498. Requests are in the intake table below.

*Specifications*

**9. Requirement catalogue (`REQ-xxx`)** — verbatim from PH1 L601–607 and F-REQ L21–26.

| ID | Statement | Layer | Pri | Personas | Story | PLANS status | As-built status |
|---|---|---|---|---|---|---|---|
| REQ-053 | `/contact-us` publishes the academy's contact channels, working hours, address, map and social links | FE | P0 | P1, P2 | US-P1-025 | Approved | **Draft** — hours, address and map are not rendered (`INT-060`) |
| REQ-054 | An enquiry validates name, e-mail, optional phone, subject and message before it is handed to the mail client | FE | P0 | P1 | US-P1-026 | Approved | Implemented |
| REQ-055 | A filled honeypot makes the enquiry succeed silently without handing anything to the mail client | FE | P1 | P1 | US-P1-027 | Approved | Implemented |
| REQ-056 | The contact page publishes the فتيات غراس community channels | FE | P2 | P1, P2 | US-X-012 (owned by FEAT-10) | Approved | Implemented |
| REQ-057 | An enquiry is delivered to the academy's inbox and acknowledged to the sender | **BE** | P0 | P1 | US-P1-033 | Planned | **Draft** (`INT-005`) |
| REQ-077 | An enquiry is stored, delivered to the academy's inbox, and acknowledged to the sender by e-mail | **BE** | P0 | P1 | US-P1-033 | Planned | **Draft** (`INT-005`) |

*Glossary* (PH1 L679–699): **Enquiry** — a message from the public form; anonymous by design. **Honeypot** — the hidden `website` field; a filled value means a bot. **فتيات غراس** — the academy's women's community, with its own four channels.

**10. Access & entitlement model** (PH1 L703–763)

| # | Capability | Persona 1 | Persona 2 | Gate |
|---|---|---|---|---|
| 1 | Read every channel, the map and the community band | Full | Full | Public |
| 2 | Send an enquiry | Full | Full | Public |

**11. Non-functional requirements** — targets by reference PH1 L767–861. Feature state:
- **Accessibility:** the success panel is `role="status"` with `aria-live="polite"` (`ContactForm.tsx` L108–110). Open: focus-first-error, `autocomplete` tokens, a visible character count, the honeypot hidden from assistive tech (F-DESIGN L128–162). No scan → `INT-009`.
- **Performance:** static page; the map embed, were it mounted, would be a third-party iframe.
- **Discoverability & content:** `metadata` with `robots: index/follow` ✅; no canonical (`INT-038`).
- **Security & privacy:** no consent is captured; the privacy policy is not linked from the form (`INT-012`).
- **Content governance:** form copy centralised; validation messages inline (`INT-025`).

**12. Traceability rules** — PH1 L865–876. Here: 4 FE + 2 BE `REQ` → 4 `US` → `FEAT-07` → `SPEC-07` → tests (all 🔧).

**Exit criteria:**

| Criterion | State |
|---|---|
| Every requirement ID'd, prioritised, planned or deferred | ✅ 6 of 6; `REQ-053` is approved and four of its items are absent (`INT-060`) |
| Personas and access model defined | ✅ |
| Support matrix and non-functional targets approved | ❌ Unmet — `INT-018` |
| Integration classification complete, no unresolved `none` on a business-critical integration | ❌ Unmet — the lead channel has no real delivery (`INT-005`) |
| Scope baseline signed | ❌ Unmet — `INT-016`, `INT-017`, `INT-024` |

---

### Phase 2 — User Stories & Feature Requirements (the WHAT) → `phase-2/USER-STORIES.md`

#### 2.1 Canonical story format (every story, no exceptions)
By reference: PH2 L33–78.

#### 2.2 Story catalogue (baseline — extended only through approved intake)
Four stories, verbatim from F-US.

**Persona 1 — `US-P1-xxx`**

| ID | Story | Acceptance (Given / When / Then) | Pri | Links | Test | As-built |
|---|---|---|---|---|---|---|
| US-P1-025 | As a visitor, I want to see how to reach the academy, so that I can choose a channel. | G: on /contact-us / W: the page has rendered / T: the e-mail, phone, working hours, address, map and social links are all shown | P0 | REQ-053 · FEAT-07 | 🔧 contactPage | **Draft** — only the e-mail and the social links are shown (`ContactBentoGrid.tsx` L40–45; `ContactMap.tsx` unmounted) → `INT-060` |
| US-P1-026 | As a visitor, I want my enquiry checked before it is sent, so that it does not arrive incomplete. | G: I submit an enquiry with an invalid field / W: the form is validated / T: the offending field shows its approved message — for example "الرجاء كتابة رسالتك" for a message under ten characters — and nothing is handed to the mail client | P0 | REQ-054 · FEAT-07 | 🔧 contactForm | Implemented — `ContactForm.tsx` L16–27, L44–57, L67–77 |
| US-P1-027 | As a visitor, I want obvious bot submissions to be dropped silently, so that the academy's inbox stays usable. | G: a submission fills the hidden website field / W: it is submitted / T: the form reports success and nothing is handed to the mail client | P1 | REQ-055 · FEAT-07 | 🔧 contactForm | Implemented — `ContactForm.tsx` L62–65 |
| US-P1-033 | As a visitor, I want my enquiry to reach the academy and to receive an acknowledgement, so that I know someone got it. | G: I submit a valid enquiry / W: it is sent / T: it is stored and delivered to the academy's inbox, and I receive an acknowledgement e-mail | P0 | REQ-057, REQ-077 · FEAT-07, FEAT-11 | 🔧 enquiryDelivery | **Draft** — `mailto:` opens the visitor's mail client (`ContactForm.tsx` L88) → `INT-005` |

**Persona 2 — `US-P2-xxx`** — N/A — no persona-2 story; behaviour is identical.

**Cross-persona — `US-X-xxx`** — N/A — the one cross-persona story on this page, `US-X-012`, is owned by `FEAT-10`.

#### 2.3 Per-feature specification
- **Purpose.** Give a visitor every way to reach the academy and let them send an enquiry (PH2 L1114).
- **Related stories.** `US-P1-025`…`027`, `US-X-012` (and the planned `US-P1-033`).
- **Business rules and validations.** Name 2–100 characters; a valid e-mail; an optional phone matching `/^[\d\s\-\+\(\)]{7,20}$/`; a subject from `INQUIRY_TYPES`; a message of 10–2000 characters; the honeypot must be empty; field errors appear only after a field is touched; a successful submit hands the message to the visitor's mail client (PH2 L1118–1126).
- **Application flows.** *Main:* `/contact-us` → channels → form → validate → `mailto:` → success panel → "send another". *Alternate:* honeypot filled → success, nothing handed off. *Exception:* validation fails → approved messages, submit stays idle (PH2 L1128–1134).
- **Interfaces and dependencies.** Entry point `/contact-us`; data `contact/data/contact.ts`; copy `contact/config/contact-config.ts`; validation `contact/schema/index.ts`. *Integrations:* PH2 L1141 lists a Google Maps embed — as built no map is on the page.
- **Behaviour per persona:** identical.
- **Non-functional notes.** Error banner `role="alert"`; success panel `role="status"` with `aria-live="polite"`; form `aria-label="نموذج التواصل"`.
- **Open questions.** `INT-005`, `INT-012`, and `INT-060`, `INT-061` raised here.

#### 2.4 Feature index and sizing
`FEAT-07` — 1 entry point · 2 personas (0 delta) · 1 integration bucket (external map, e-mail handoff) · 4 stories · size **S** (PH2 L1324). The bucket's map is not live as built.

#### 2.5 Traceability matrix and coverage

| REQ | Story | FEAT | SPEC | Entry point | Test |
|---|---|---|---|---|---|
| REQ-053 | US-P1-025 | FEAT-07 | SPEC-07 | `/contact-us` | 🔧 contactPage |
| REQ-054 | US-P1-026 | FEAT-07 | SPEC-07 | `/contact-us` | 🔧 contactForm |
| REQ-055 | US-P1-027 | FEAT-07 | SPEC-07 | `/contact-us` | 🔧 contactForm |
| REQ-056, REQ-067 | US-X-012 | FEAT-07, FEAT-10 | SPEC-07, SPEC-10 | `/contact-us`, `/` | 🔧 socialLinks |
| REQ-057 | US-P1-033 | FEAT-07, FEAT-11 | SPEC-07, SPEC-11 | `/contact-us` | 🔧 enquiryDelivery |
| REQ-077 | US-P1-033 | FEAT-07, FEAT-11 | SPEC-07, SPEC-11 | `/contact-us` | 🔧 enquiryDelivery |

Rows verbatim from PH2 L1389–1392, L1401 and L1408. Coverage: `/contact-us` carries `US-P1-025`…`027`, `US-X-012` (PH2 L1452); no orphan story.

**Output rules:** IDs consistent; facts separated from assumptions; unknowns carry an `INT-xxx`.

**Exit criteria:**

| Criterion | State |
|---|---|
| Every `REQ-xxx` maps to ≥1 story | ✅ |
| Every entry point covered | ✅ |
| Every story has ≥1 acceptance criterion and ≥1 test link | ✅ on paper; **no test written** |
| Every persona's behaviour stated for every capability | ✅ identical and stated; capabilities without a story → `INT-061` |
| All ambiguities listed as `INT-xxx` | ✅ |
| No orphan stories in either direction | ✅ |

---

### Phase 3 — Technical Specification (the HOW we will build) → `phase-3/TECHNICAL-SPEC.md`

#### 3.1 Stack, dependencies & licensing
By reference: PH3 L38–115. Feature delta: `zod` for validation (imported, undeclared → `INT-016`). Selection process and fallback rule: N/A for the as-built feature. For delivery — a capability outside the mandated stack — no provider is selected: `Needs confirmation` → `INT-005`.

#### 3.2 Architecture & codebase design
By reference: PH3 L188–548 and the data design PH3 L883–963. Feature delta, as built:
- **Execution model.** A client page under a server shell with static metadata.
- **Modules.** `src/features/contact/{pages,components,config,data,schema}`.
- **Key abstractions.** `contactSchema` (zod) and `SubmitState` — `'idle' | 'submitting' | 'submitted' | 'error'` (`ContactForm.tsx` L14).
- **State.** Form values, touched flags, per-field errors, submit state — all local `useState`.
- **Deviation P8 (single source).** `SOCIAL_LINKS` is exported here a second time with a different shape; validation messages are inline → `INT-025`.
- **Built, not mounted.** `ContactMap` and `ChannelCard` — nothing imports them.
- **Planned server layer** — `POST /api/enquiries`, `GET /api/enquiries` on the Spring Boot API (F-SPEC L36–44) → **Draft**.
- **Diagrams.** By reference: F-SPEC L92–247 (UML, sequence, ERD).

#### 3.3 Per-feature technical specification (SPEC-07 — PH3 L653–665, F-SPEC)

1. **Entry points & access.** `/contact-us` — public, identical for both personas; no account required.
2. **Data & domain model.** `Enquiry` (the form), `ContactChannel` (6 records), `SocialLink` (4), `FatayatGheras` (4), `SubmitState`. Correction to F-SPEC L20: the channels are two Telegram bots, the website, e-mail, address and hours — **there is no phone channel**.
3. **Server contracts.** None as built; two planned. **Draft.**
4. **Session & entitlement model.** None; no personal data is written anywhere.
5. **Integration contracts.** `mailto:` handoff (live); Google Maps embed (built, not mounted); planned real delivery.
6. **State model per entry point.** Form: `idle → submitting → submitted | error`; no page loading or offline state.
7. **Content & copy sources.** `contact/config/contact-config.ts` (form copy), `contact/schema/index.ts` (rules and messages), `contact/data/contact.ts` (channels, map URLs), `src/lib/academySocial.ts` (social hrefs).
8. **Gaps and conflicts.** The seven rows of F-SPEC L80–90 stand. New in this pass: `INT-060` (four of six promised items absent), `INT-061` (capabilities without a story).

**Output rules:** every statement traces to a story, requirement or decision; gaps routed, never filled.

**Exit criteria:**

| Criterion | State |
|---|---|
| Every `FEAT-xxx` has a `SPEC-xxx` section | ✅ SPEC-07 |
| Entity and entry-point inventories reconcile with Phase 1 | ❌ Unmet — F-SPEC L20 and L56 and PH2 L1141 describe a phone channel and a map that are not on the page (`INT-060`) |
| Every gated capability has a server-side enforcement point | ✅ N/A — nothing gated |
| Stack, licences and version pins recorded and compliance-checked | ⚠️ `zod` undeclared (`INT-016`); `INT-019` open |
| Zero unexplained gaps | ❌ Unmet — seven existing plus two new |

---

## Decision Intake & Routing (cross-cutting, applies from Phase 2 onward) → `intake/INTAKE-LOG.md`

- **Principles.** LOG L23–31. **Intake form:** LOG L50–68.
- **Question trees by request type.** LOG L85–98, project letters (LOG L33–46); the template's trees differ — `INT-033`.
- **Routing destinations.** LOG L33–46. **Governance rules.** Freeze gates LOG L72–81 (none closed); one line per decision; the Phase 5 orphan check. **Wiring into the other phases.** LOG L208–216.
- Design-review additions (➕) in F-DESIGN are backlog candidates under `INT-012`, `INT-018` and `INT-023`.

**Intake table for FEAT-07.** Existing items: IDs, types, destinations and statuses are carried from LOG L127–157; request texts are condensed — the log's wording governs. New items take the next free numbers.

| INT | Origin | Type | Request | Affects | Destination | Status |
|---|---|---|---|---|---|---|
| INT-005 | existing | C | Choose the remaining providers: database host, e-mail provider, session lifetime | the enquiry never reaches the academy; `REQ-057`, `REQ-077` | Phase 1 §6 + Phase 3 §3.1.6 | Open — approach decided (`DEC-007`) |
| INT-012 | existing | D | Close the design-system gaps: radius tokens, spacing scale, safe-area insets | no consent gate; no privacy-policy link on the form | Phase 4 | Open |
| INT-016 | existing | F | Clean the dependency manifest | `zod` used and undeclared | Phase 3 §3.1 | Open |
| INT-023 | existing | E | Adopt one shared state model and one error taxonomy, and enforce the import bans | no textarea component | Phase 3 §3.2 | Open |
| INT-025 | existing | C | Remove the duplication and decide the copy-externalisation rule | second `SOCIAL_LINKS`; inline messages | Phase 3 §3.2.10 | Open |
| INT-028 | existing | G | Confirm the academy's official contact address | two contact e-mail addresses | Phase 1 §2.4 | Open |
| INT-029 | existing | A | Approve or reject the operator surface and the operator persona | no operator inbox for enquiries | Phase 1 §3 + Phase 2 §2.2 | Open |
| INT-060 | **new** | B | Conform `/contact-us` to `REQ-053`, or re-scope it. Of the six items in `US-P1-025`, four are absent: working hours and the address are in the data and never rendered (`data/contact.ts` L66–79), the map is an unmounted component, and no phone channel exists. F-DESIGN L66, L68 and L83 and PH2 L1324 treat the cards and the map as present. | `REQ-053`, `US-P1-025`; INVENTORY 7.3 and its built-not-mounted note | Phase 2 — conformance or re-scope | Open — recommended default: mount the map and render the address and hours; add a phone channel or drop "phone" from the requirement |
| INT-061 | **new** | A | Confirm, or retire, contact-page capabilities that no approved requirement or story describes: the contact hero and the reusable contact field wrappers. | INVENTORY 7.1, 7.6 | Phase 1 §9 + Phase 2 — gap-fill | Open — recommended default: keep as built; add stories at the next free IDs |

**Exit criteria:** every request has exactly one destination ✅; zero unclassified ✅; freeze respected ✅; approved scope changes reflected in Phase 1 — N/A, nothing approved.

---

### Phase 4 — UI/UX & Design System → `phase-4/DESIGN-SYSTEM.md`

Tokens, theme set and component map are product-wide (PH4). Feature delta only.

1. **Identity audit** — PH4 L55–159. Delta: nothing on this page may hard-code a colour (F-DESIGN L176–179).
2. **Audience & goal alignment** — PH4 L161–175. Delta: one system; a visitor must not be asked to sign in to contact the academy.
3. **Theming strategy** — PH4 L177–207. Delta: social links pair `text-accent-green` with `dark:text-green-leaf`.
4. **Design tokens** — PH4 L209–251. Delta: none specific.
5. **Component mapping** — PH4 L253–297. Delta (F-DESIGN L60–75): shared `Input` and `Button`, `ContactFormField` wrappers, `ContactBentoGrid`, `ContactCommunityBand`, `ContactSocialLinks`. `ContactMap` and `ChannelCard` are listed as existing (F-DESIGN L66, L68) but are not mounted. No textarea component and no consent checkbox exist (`INT-023`, `INT-012`).
6. **Platform adaptation rules** — PH4 L299–315. Delta: the bento grid runs one, two, then four columns.
7. **Assets & fonts** — PH4 L317–330. Delta: inline SVG brand icons.
8. **Accessibility & localisation** — PH4 L332–357. Delta (F-DESIGN L128–162, none verified by a scan): focus-first-error missing; `autocomplete` tokens missing; the 2000-character limit has no visible counter; the honeypot is not hidden from assistive tech.
9. **Surface states and how errors are shown** — PH4 L359–402. Field error under the field; form summary above the fields with `role="alert"`; success panel `role="status"` (`ContactForm.tsx` L106–110).
10. **Design proof** — PH4 L405–424. `/contact-us` is a proof surface (form). **No snapshot and no scan exist** → `INT-009`, `INT-014`.

**Copy as built, against the design.** The success panel says `تم فتح تطبيق البريد` / `أكمل إرسال الرسالة من تطبيق البريد لديك.` (`config/contact-config.ts` L37–38) — it states exactly what happened and honours the rule at F-DESIGN L89–92. The design's sketch shows `تم استلام رسالتك` (F-DESIGN L87), which would overstate it. One loading string uses three ASCII dots: `جارٍ الإرسال...` (`contact-config.ts` L36) where the rule asks for `…`.

**Exit criteria:**

| Criterion | State |
|---|---|
| Token layer implemented | ✅ (`INT-012`) |
| Proof surfaces correct in every theme and direction | ⚠️ built; unreviewed |
| Tokens and component map approved | ❌ Unmet — `INT-012` |
| Every entry point has a state × error-place × persona row, every gap marked | ✅ row exists; the map failure state is undecided (`INT-060`) |
| The shared state components are built | ❌ Unmet — `INT-023` |

---

### Phase 5 — Verification & Acceptance → `phase-5/VERIFICATION-REPORT.md`

- **Sources of truth.** PH5 L39–52; F-REQ, F-SPEC, F-US, F-DESIGN; the implementation; the backend does not exist.
- **Conformance matrix** (PH5 §2.2 and §2.3, with this pass's corrections):

| REQ | Story | Verdict | Evidence | Gap |
|---|---|---|---|---|
| REQ-053 | US-P1-025 | 🔴 **Not as approved** | `ContactPage.tsx`, `ContactBentoGrid.tsx` L40–45, `data/contact.ts` | four of six items absent (`INT-060`) |
| REQ-054 | US-P1-026 | 🟡 Implemented, unverified | `components/ContactForm.tsx`, `contact/schema/index.ts` | no test |
| REQ-055 | US-P1-027 | 🟡 Implemented, unverified | `components/ContactForm.tsx` L62–65 | no test |
| REQ-056 | US-X-012 | 🟡 Implemented, unverified | `data/contact.ts` L99–125, `ContactCommunityBand.tsx` | no test |
| REQ-057 | US-P1-033 | 🔧 Planned | — | `INT-005` |
| REQ-077 | US-P1-033 | 🔧 Planned | — | `INT-005` |

- **Definition of Done for FEAT-07** (PH5 §3): lint ✅ · typecheck ✅ · unit ❌ · visual ❌ · accessibility scan ❌ · licence ✅ · migration n/a → **Not done**.
- **Machine-checked evidence.** Story-driven E2E: none. Persona matrix test: N/A. Contract replay: none. Analytics diff: N/A. Accessibility gate: none. Visual regression: none. Performance gate: none.
- **Dependency verification.** `zod` undeclared (`INT-016`); advisory record absent (`INT-019`).
- **Capability verification.** The validation and honeypot paths are confirmed by reading the code only.
- **State-transition verification.** `idle → submitting → submitted`, `idle → error → idle` by inspection.
- **Security and privacy verification.** No consent captured; the message leaves through the visitor's mail provider (F-SPEC L88).
- **Discoverability verification.** Static metadata with `robots: index/follow` ✅; no canonical (`INT-038`).
- **Content verification.** Form copy from one module ✅; two channels in the data are unreachable.
- **Accessibility conformance review.** Not performed.
- **Intake check.** All `INT-xxx` cited here have a destination.

**Exit criteria:**

| Criterion | State |
|---|---|
| Every requirement, story and specification verified with machine-checked evidence | ❌ Unmet — 0 of 6 |
| Traceability matrix has no orphans | ✅ |
| Every release blocker clear | ❌ Unverified — the lead channel has no delivery (`INT-005`) |
| Intake log has no unclassified request | ✅ |

---

### Roles & Risk Register (summary)

- **Roles.** All roles collapse onto the human owner (LOG L102–117; `INT-016`); the content owner owns the channel data (`INT-028`).
- **Top risks for FEAT-07:**
  - Spec and code disagree — the plan says channels, hours and map are published; four of six items are not on the page (`INT-060`).
  - A provider with no credible path found late — no delivery, no e-mail provider (`INT-005`).
  - Building on an assumption — the plan lists a phone channel that has no data (`INT-060`).
  - Security and privacy — no consent captured, no policy link (`INT-012`).
  - Conformance verified by humans only — a proof surface with no snapshot or scan (`INT-009`, `INT-014`).

**For FEAT-07 the enquiry form is built and mounted and behaves as approved, down to honest success copy; the page around it publishes half of what `REQ-053` promises and no enquiry reaches the academy. Each is routed, with seven existing and two new intake items; none is decided here.**
