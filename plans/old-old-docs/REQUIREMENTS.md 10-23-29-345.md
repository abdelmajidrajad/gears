# FEAT-07 — Contact & enquiry

**Unit:** `FEAT-07` · **Directory:** `plans/requirements/FEAT-07-contact/`
**Pages owned:** 1 · **Requirements:** 6 · **Stories:** 4 · **Layer:** `FE` (frontend, as built) + `BE` (1 requirement)

> This is the **requirement file for this unit**. The catalogue rows below mirror
> `plans/phase-1/REQUIREMENTS.md` §9 (FEAT-07) plus the one backend requirement this unit
> owns, which that section keeps authoritative for the global ID set.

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

## Coverage

| Check | State |
|---|---|
| Every requirement maps to ≥1 story | ✅ 6/6 |
| Every story maps to a page this unit owns | ✅ 4/4 |
| Uncovered pages | none |
| Orphan stories | none — `US-X-012` is owned by FEAT-10 and referenced here |

## Sibling units

| Unit | Relationship | Where it shows up here |
|---|---|---|
| `FEAT-10` Content pipeline | **Supplies the social channel URLs** this page renders | `REQ-056` (`US-X-012`) |
| `FEAT-11` Platform | Builds the enquiry store, the delivery and the acknowledgement | `REQ-057`, `REQ-077` |
| `FEAT-08` Institutional | **Shares the academy's e-mail identity** — and currently contradicts it | `INT-028` |

## Where to read next

- `SPECIFICATION.md` — the technical specification for this unit
- `USER-STORIES.md` — this unit's 4 stories plus the cross-feature awareness table
- `../../phase-1/REQUIREMENTS.md` §9 — the catalogue rows
- `../../phase-2/USER-STORIES.md` §2.5.1 — the global story index and traceability matrix
- `../../phase-5/VERIFICATION-REPORT.md` §2 — the conformance matrix for this unit
