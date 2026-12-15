# FEAT-07 — Contact & enquiry — user stories

**4 stories.** All for persona 1 (the visitor) — and the signed-in student gets exactly
the same behaviour, so no cross-persona split is needed. 3 `Implemented` (frontend as
built) · 1 `Planned` (needs the backend).
**Derived from:** `plans/phase-2/USER-STORIES.md` §2.2 · `plans/phase-1/REQUIREMENTS.md` §9

```
US-P1-025
Story:      As a visitor, I want to see how to reach the academy, so that I can choose a channel.
Rules:      1 capability per story
Acceptance: Given I am on /contact-us, When the page has rendered, Then the e-mail, phone, working hours, address, map and social links are all shown.
Links:      REQ-053 · FEAT-07 · 🔧 tests/unit/features/contact/contactPage.test.tsx › renders every contact channel
Priority:   P0 must-ship
Status:     Implemented
```

```
US-P1-026
Story:      As a visitor, I want my enquiry checked before it is sent, so that it does not arrive incomplete.
Rules:      1 capability per story
Acceptance: Given I submit an enquiry with an invalid field, When the form is validated, Then the offending field shows its approved message — for example "الرجاء كتابة رسالتك" for a message under ten characters — and nothing is handed to the mail client.
Links:      REQ-054 · FEAT-07 · 🔧 tests/unit/features/contact/contactForm.test.tsx › validates the enquiry before it is handed off
Priority:   P0 must-ship
Status:     Implemented
```

```
US-P1-027
Story:      As a visitor, I want obvious bot submissions to be dropped silently, so that the academy's inbox stays usable.
Rules:      1 capability per story
Acceptance: Given a submission fills the hidden website field, When it is submitted, Then the form reports success and nothing is handed to the mail client.
Links:      REQ-055 · FEAT-07 · 🔧 tests/unit/features/contact/contactForm.test.tsx › drops a honeypot submission silently
Priority:   P1 should-ship
Status:     Implemented
```

```
US-P1-033
Story:      As a visitor, I want my enquiry to reach the academy and to receive an acknowledgement, so that I know someone got it.
Rules:      1 capability per story
Acceptance: Given I submit a valid enquiry, When it is sent, Then it is stored and delivered to the academy's inbox, and I receive an acknowledgement e-mail. (Needs FEAT-11 and an e-mail provider — INT-005.)
Links:      REQ-057, REQ-077 · FEAT-07, FEAT-11 · 🔧 tests/unit/features/contact/enquiryDelivery.test.tsx › stores, delivers and acknowledges an enquiry
Priority:   P0 must-ship
Status:     Planned
```

## Cross-feature awareness

| This unit's story | Touches | The sibling story it must stay consistent with |
|---|---|---|
| `US-P1-025` (the channels) | **FEAT-10 Content pipeline** | `US-X-012` — the social links must resolve to the one source |
| `US-P1-026` (validation) | **FEAT-09 Theming** | `US-X-013` — the field errors use the shared error placement (Phase 3 §3.4.3) |
| `US-P1-027` (honeypot) | **FEAT-11 Platform** | `US-X-016` — the client-side honeypot is the first line; the platform's rate limiting is the second |
| `US-P1-033` (delivery + acknowledgement) | **FEAT-11**, **FEAT-08 Institutional** | `US-O-002` (the e-mail provider), `US-P1-029` (the privacy policy that must be linked from the form) |

**Inbound:** FEAT-08's privacy policy and FEAT-10's channel list both feed this page;
the academy's address appears on both, and they currently disagree.

## Coverage

| REQ | Story | Test | Table |
|---|---|---|---|
| REQ-053 | US-P1-025 | 🔧 contactPage | — |
| REQ-054 | US-P1-026 | 🔧 contactForm | `enquiries` |
| REQ-055 | US-P1-027 | 🔧 contactForm | — |
| REQ-056 | US-X-012 (FEAT-10) | 🔧 socialLinks | — |
| REQ-057 | US-P1-033 | 🔧 enquiryDelivery | `enquiries` |
| REQ-077 | US-P1-033 | 🔧 enquiryDelivery | `enquiries` |

**Database tables touched:** `enquiries` — defined in
`plans/phase-3/DATABASE-DESIGN.md` §3.7.

## Open questions

`INT-005` — a real delivery path and an e-mail provider · `INT-012` — the consent gate
and the link to the privacy policy · `INT-028` — which contact address is the
academy's · `INT-029` — whether an operator inbox exists · `INT-025` — the duplicated
`SOCIAL_LINKS` export and the inline validation messages.
