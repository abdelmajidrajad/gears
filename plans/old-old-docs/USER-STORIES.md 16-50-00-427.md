# FEAT-10 — Content pipeline — user stories

**1 story.** Cross-persona — the promise that the academy's official statements are
published from one place. `Implemented`.
**Derived from:** `plans/phase-2/USER-STORIES.md` §2.2 · `plans/phase-1/REQUIREMENTS.md` §9

```
US-X-012
Story:      As a user, I want to reach the academy's community channels, so that I can join its community.
Rules:      1 capability per story
Acceptance: Given I am on /contact-us, When the community band has rendered, Then the فتيات غراس channel links are shown, and every social link resolves to the account recorded in the single-source channel module. For a visitor and for a signed-in student the outcome is the same.
Links:      REQ-056, REQ-067 · FEAT-07, FEAT-10 · 🔧 tests/unit/features/contact/socialLinks.test.tsx › renders the community channels from the single-source module
Priority:   P2 nice-to-have
Status:     Implemented
```

## Cross-feature awareness

The pipeline has no surface of its own, so its story is a **consistency contract** that
every consuming unit must honour. The two failure modes are already realised: a
duplicated export name, and a duplicated copy of the goals.

| This unit's story | Touches | The sibling story it must stay consistent with |
|---|---|---|
| `US-X-012` (the community channels) | **FEAT-07 Contact** | `US-P1-025` — the same links are rendered by the contact page |
| `US-X-012` (the single source of URLs) | **FEAT-01 Landing** | `US-X-001` — the footer renders the same channel list, with 5 channels instead of 4 |
| `US-X-012` (one source for official content) | **FEAT-08 Institutional**, **FEAT-09 Theming** | `US-P1-028`, `US-P1-030`, `US-X-013` — the same discipline, applied to copy and to tokens |

**Inbound:** every unit draws its content from here.

## Coverage

| REQ | Story | Test | Tables |
|---|---|---|---|
| REQ-056 | US-X-012 | 🔧 socialLinks | — |
| REQ-067 | US-X-012 | 🔧 socialLinks | — |
| REQ-068 | US-P1-006 (FEAT-02) | 🔧 allPrograms | — |
| REQ-069 | — | ⬜ Deferred (`INT-022`) — 9 components and 3 data modules are never mounted | — |

**Database tables touched:** none — confirmed in `plans/phase-3/DATABASE-DESIGN.md` §4.
The catalogue is content, not user data (`DEC-006`, rule D2).

## Open questions

`INT-022` — mount or delete the unreachable landing surfaces (this also settles whether
the untraced landing copy is an authoring task or a deletion) · `INT-020` — the untraced
strings the content register lists · `INT-025` — the duplicated `SOCIAL_LINKS` export and
the duplicated seven goals · `INT-028` — the academy's contact address, and whether the
`x` channel is hidden or marked.
