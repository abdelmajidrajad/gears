# FEAT-07 — Contact & enquiry

**Unit:** `FEAT-07` · **Directory:** `plans/requirements/FEAT-07-contact/`
**Pages owned:** 1 · **Requirements:** 6 · **Stories:** 4 · **Layer:** `FE` (frontend, as built) + `BE` (1 requirement)
**Derived from:** `plans/phase-1/REQUIREMENTS.md` §9 (FEAT-07) · `plans/phase-2/USER-STORIES.md` §2.2 · `plans/phase-3/TECHNICAL-SPEC.md` §3.3 · `plans/phase-3/DATABASE-DESIGN.md` §3.7 · `plans/phase-5/VERIFICATION-REPORT.md` §2.2–§2.3

> The **requirement file for this unit**. This unit carries the academy's **only public
> submission form** — the surface where a visitor becomes a lead. **No implemented code
> changes.**

## Pages owned

| Address | Route file | Renders | Rendering |
|---|---|---|---|
| `/contact-us` | `src/app/contact-us/page.tsx` | `src/features/contact/pages/ContactPage.tsx` | server shell → client; `metadata` + `robots: index/follow` |

## Requirements

| ID | Statement | Layer | Pri | Personas | Story | Status |
|---|---|---|---|---|---|---|
| REQ-053 | `/contact-us` publishes the academy's contact channels, working hours, address, map and social links | FE | P0 | P1, P2 | US-P1-025 | Approved |
| REQ-054 | An enquiry validates name, e-mail, optional phone, subject and message before it is handed to the mail client | FE | P0 | P1 | US-P1-026 | Approved |
| REQ-055 | A filled honeypot makes the enquiry succeed silently without handing anything to the mail client | FE | P1 | P1 | US-P1-027 | Approved |
| REQ-056 | The contact page publishes the فتيات غراس community channels | FE | P2 | P1, P2 | US-X-012 (owned by FEAT-10) | Approved |
| REQ-057 | An enquiry is delivered to the academy's inbox and acknowledged to the sender | **BE** | P0 | P1 | US-P1-033 | **Planned** |
| REQ-077 | An enquiry is stored, delivered to the academy's inbox, and acknowledged to the sender by e-mail | **BE** | P0 | P1 | US-P1-033 | **Planned** |

## Data owned

| Table | What it holds | Requirement | Story |
|---|---|---|---|
| `enquiries` | `id`, `full_name`, `email`, `phone?`, `subject`, `message`, `created_at`, `delivered_at?`, `acked_at?` | `REQ-054`, `REQ-057`, `REQ-077` | `US-P1-026`, `US-P1-033` |

**No `user_id`** — an enquiry may be anonymous, and linking it would make the table's PII
surface depend on whether the visitor happens to be signed in.
Full definition: `plans/phase-3/DATABASE-DESIGN.md` §3.7.

## Coverage

| Check | State |
|---|---|
| Every requirement maps to ≥1 story | ✅ 6/6 |
| Every story maps to a page this unit owns | ✅ 4/4 |
| Uncovered pages | none |
| Orphan stories | none — `US-X-012` is owned by FEAT-10 and referenced here |
| Database tables owned | ✅ 1 — `enquiries` |

## Cross-feature awareness

| This unit | Touches | The sibling stories it must stay consistent with |
|---|---|---|
| `US-P1-025` (the channels) | **FEAT-10 Content pipeline** | `US-X-012` — the social links must resolve to the one source |
| `US-P1-026` (validation) | **FEAT-09** | `US-X-013` — the field errors use the shared error placement |
| `US-P1-027` (honeypot) | **FEAT-11** | `US-X-016` — the client-side honeypot is the first line; the platform's rate limiting is the second |
| `US-P1-033` (delivery + acknowledgement) | **FEAT-11**, **FEAT-08** | `US-O-002` (the e-mail provider), `US-P1-029` (the privacy policy that must be linked from the form) |

**Inbound:** FEAT-08's privacy policy and FEAT-10's channel list both feed this page;
the academy's address appears on both, and they currently disagree.

## Where to read next

- `SPECIFICATION.md` — the technical specification
- `USER-STORIES.md` — this unit's 4 stories plus the awareness table
- `DESIGN.md` — the UI/UX design
- `../../phase-3/DATABASE-DESIGN.md` §3.7 — the table this unit owns
- `../../phase-1/REQUIREMENTS.md` §9 · `../../phase-2/USER-STORIES.md` §2.5.1 · `../../phase-5/VERIFICATION-REPORT.md` §2.2
