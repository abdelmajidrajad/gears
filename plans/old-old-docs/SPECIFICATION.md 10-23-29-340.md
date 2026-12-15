# SPEC-05 — FEAT-05 Student profile

**Purpose.** Show a student their learning state, their saved courses, their
certificates and their orders in one place — and, once the backend lands, show **their**
record rather than a sample.
**Layer:** `FE` (frontend, as built) + `BE` (session binding, account data)
**Requirements:** `REQ-034`…`042`, `REQ-082` · **Stories:** `US-P2-006`…`012`, `017`…`020`

## 1. Entry points & access

| Address | Persona access | Rendering | Notes |
|---|---|---|---|
| `/profile` | **Public today** — there is **no session guard** | server → `<Suspense fallback={<ProfileSkeleton/>}>` → `ProfilePage` (client) | A guest and a signed-in student see **the same fixed mock student** |

**Planned change** (`REQ-042`): the page reads the session's own record. A signed-in
student sees their data; a guest is redirected to sign-in (or sees an explicit
"sign in to see your dashboard" state — the exact behaviour is `INT-006`).

**Query parameters** (all three exist today, for demo and testing):

| Parameter | Values | Effect |
|---|---|---|
| `?tab=` | `learning \| wishlist \| certificates \| completed \| orders` | Selects the tab; an unknown value falls back to the default |
| `?variant=` | `full \| no-current \| empty-wishlist \| empty-enrolled \| missing-fields \| no-cert` | Selects one of six mock data shapes |
| `?mockFail=1` | — | Forces the error state |

## 2. Data & domain model

| Type | Source | Notes |
|---|---|---|
| `ProfileData` | `src/features/profile/types/index.ts` | `student`, `currentCourse`, `enrolled[]`, `completed[]`, `wishlist[]` |
| `CurrentCourse` | same | `id, titleAr, instructorAr?, progressPct, attendancePct, nextMilestone, lastAccessedAt, resumeUrl, thumb?` |
| `EnrolledCourse` / `CompletedCourse` | same | `id, titleAr, instructorAr?, progressPct, resumeUrl, thumb?` / `+ completedAt` |
| `Certificate` | same | `previewUrl, downloadUrl, fileName` |
| `WishlistItem` | same | `id, titleAr, descriptionAr?, status ('open'\|'coming_soon'\|'fully_booked'), catalogUrl` |
| `FetchStatus` | same | `'loading' \| 'error' \| 'ready'` — one of the app's eight status vocabularies |

**Data source** (`profile/data/mockProfile.ts`): `fetchProfile(variant, fail)` — an async
function with a **400 ms** latency that can be told to fail. The wishlist override is
persisted to `localStorage` `mock.profile.v1`; everything else is a module constant.

**Formatting** (`profile/utils/`): `format.ts`, `initials.ts`, `relativeTime.ts` — the
last one formats with `ar-EG-u-nu-latn`, i.e. **Western digits in an RTL layout**.

## 3. Server contracts

**None as built.** Planned (`REQ-042`, `REQ-082`):

| Contract | Purpose |
|---|---|
| `GET /api/profile` | the signed-in student's own dashboard record |
| `PATCH /api/profile` | persist a profile edit (`US-P2-018`) |
| `DELETE /api/account` | delete or anonymise the account (`REQ-082`) |
| `GET /api/account/export` | return the principal's personal data (`REQ-082`) |

## 4. Session & entitlement

**As built:** the page does **not** read the session at all. `useCurrentUser()` exists
in the app but is not used here. The dashboard renders the same fixed student
("سارة الفهد", `student@gheras.academy`) to everyone — a deliberate demo choice
recorded in `.kilo/plans/1791030937373-student-profile-page-plan.md` decision D4.

**Planned** (`REQ-042`): the dashboard is bound to the session's principal, and the
profile edit persists.

## 5. Integration contracts

**None as built** — but the page **mounts the e-shop providers a second time**
(`ProfilePage.tsx:229-236`), so the cart state can desync between `/shop` and
`/profile`. This is the one place where two features' providers overlap.

## 6. State model

| State | Where | Shape |
|---|---|---|
| Data status | `useProfileData` | `loading → ready \| error`, with a `reloadKey` retry counter and a cancellation flag on unmount |
| Active tab | `ProfilePage` | read from `?tab=`, written back with `router.replace` so the back button behaves |
| Wishlist removal | `useProfileData` | **optimistic** — the item disappears immediately and is **restored** if persistence fails |
| Edit modal | `ProfileEditModal` | open/closed + a draft copy; **the edit is not persisted today** |

## 7. Content & copy sources

| What | Source |
|---|---|
| The whole copy surface, including `PAGE_META` | `src/features/profile/labels.ts` — one of only two centralised copy modules in the app |
| Names, dates, numbers | `profile/utils/{format,initials,relativeTime}.ts` |
| The academy's identity on the identity card | `src/lib/academy.ts` (via FEAT-10) |

## 8. Gaps & conflicts

| Gap | Impact | Intake |
|---|---|---|
| The dashboard is **not bound to the session** | The persona-2 promise — "what do I own?" — is answered in form only | `INT-006` / `REQ-042` |
| The profile edit modal does not persist | The academy's record of a student can never be corrected by the student | `REQ-042` / `US-P2-018` |
| Orders live in the e-shop's component state | The orders tab is empty after a reload | `INT-007` / `REQ-052` (owned by FEAT-06) |
| The e-shop providers are mounted twice | Cart state can desync between `/shop` and `/profile` | `INT-008` |
| The **completed** list is fixed mock data, not derived from recorded progress | The dashboard can contradict what the player recorded | `INT-008` / `REQ-076` |
| No account export or deletion | The student cannot take or withdraw their data | `REQ-082` / `INT-011` |
| `?variant=` and `?mockFail=1` are demo affordances in a production route | Demo switches exposed to visitors | `INT-029` (surface scope) |

## Cross-feature links

| Direction | What |
|---|---|
| Reads from `FEAT-04` | The principal to bind to (`REQ-042`) |
| Reads from `FEAT-03` | The progress it displays (`US-P2-007`) |
| Reads from `FEAT-06` | The orders it lists (`REQ-039`) and the providers it mounts |
| Reads from `FEAT-10` | The academy identity strings on the identity card |
| Will consume `FEAT-11` | The account store, the profile endpoints and the export/delete path |
| Consumes `FEAT-09` | Tokens and both theme axes |
