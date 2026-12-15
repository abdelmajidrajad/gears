# FEAT-03 — Learning — user stories

**9 stories.** 3 for persona 1, 3 for persona 2, 3 cross-persona.
7 `Implemented` (frontend as built) · 2 `Planned` (need the backend).
**Derived from:** `plans/phase-2/USER-STORIES.md` §2.2 · `plans/phase-1/REQUIREMENTS.md` §9

```
US-P1-010
Story:      As a visitor, I want to watch a lesson, so that I can sample the academy's teaching.
Rules:      1 capability per story
Acceptance: Given I open a lesson of a course, When the player has loaded, Then the video plays from its configured source and the lesson title is shown.
Links:      REQ-014 · FEAT-03 · 🔧 tests/e2e/programs/watch.spec.ts › plays a lesson
Priority:   P0 must-ship
Status:     Implemented
```

```
US-P1-011
Story:      As a visitor, I want to see the lesson list of the course I am watching, so that I know what else is available.
Rules:      1 capability per story
Acceptance: Given I am on a course watch page, When the playlist has rendered, Then every lesson of that course is listed with its number, title and duration, and the active lesson is marked.
Links:      REQ-015 · FEAT-03 · 🔧 tests/unit/features/programs/playlistPanel.test.tsx › lists the lessons with duration and the active marker
Priority:   P0 must-ship
Status:     Implemented
```

```
US-P1-012
Story:      As a visitor, I want every lesson in the course to be playable, so that I can follow the whole course without hitting a wall.
Rules:      1 capability per story
Acceptance: Given a lesson in the course, When it appears in the playlist, Then it is selectable and the player loads it; and no lesson is marked unavailable. (DEC-008 — the lock concept was removed.)
Links:      REQ-017 · FEAT-03 · 🔧 tests/unit/features/programs/playlistPanel.test.tsx › every lesson in the playlist is selectable
Priority:   P0 must-ship
Status:     Implemented
```

```
US-P2-001
Story:      As a signed-in student, I want to consume a lesson, so that I can study.
Rules:      1 capability per story
Acceptance: Given a session exists and I open a lesson, When the player has loaded, Then the video plays and the lesson is marked as the active one in the playlist.
Links:      REQ-014 · FEAT-03 · 🔧 tests/e2e/programs/watch.spec.ts › plays a lesson while signed in
Priority:   P0 must-ship
Status:     Implemented
```

```
US-P2-002
Story:      As a signed-in student, I want my place in a lesson remembered, so that I can resume where I stopped.
Rules:      1 capability per story
Acceptance: Given I watched part of a lesson, When I reload the page and reopen that lesson, Then playback resumes at the offset I left off at.
Links:      REQ-016 · FEAT-03 · 🔧 tests/unit/features/programs/useLessonProgress.test.tsx › restores the saved watch position
Priority:   P0 must-ship
Status:     Implemented
```

```
US-P2-016
Story:      As a signed-in student, I want my progress to follow me to another device, so that my place is where I am, not where my browser is.
Rules:      1 capability per story
Acceptance: Given I watched half a lesson on one device, When I sign in on another device and open that lesson, Then playback resumes at the same offset. (Needs FEAT-11 — progress is browser-scoped today.)
Links:      REQ-076 · FEAT-03, FEAT-05, FEAT-11 · 🔧 tests/e2e/programs/progressCrossDevice.spec.ts › restores progress on a different device
Priority:   P0 must-ship
Status:     Planned
```

```
US-X-005
Story:      As a user, I want a course page to describe itself in the browser tab and in a shared link, so that it is identifiable when shared.
Rules:      1 capability per story
Acceptance: Given I open /programs/gheras-sharia/usul-al-fiqh, When the document head is read, Then the title is "<course> | <programme> | أكاديمية غراس العلم" and the description is the course's Arabic description. For a visitor and for a signed-in student the outcome is the same.
Links:      REQ-019 · FEAT-03 · 🔧 tests/e2e/seo/metadata.spec.ts › publishes the course title and description
Priority:   P1 should-ship
Status:     Implemented
```

```
US-X-006
Story:      As a user, I want a lesson image to load once, so that moving through the playlist stays quick.
Rules:      1 capability per story
Acceptance: Given a lesson image has been retrieved once, When I return to that lesson, Then the image is served from the cache and is not retrieved again.
Links:      REQ-018 · FEAT-03 · 🔧 tests/unit/features/programs/useLessonThumbnail.test.tsx › reuses the cached thumbnail
Priority:   P2 nice-to-have
Status:     Implemented
```

```
US-X-007
Story:      As a user, I want a long lesson list to stay responsive, so that scrolling does not stutter.
Rules:      1 capability per story
Acceptance: Given a course with many lessons, When I scroll the playlist, Then only the lessons near the viewport are mounted, and the scroll position is preserved when the list flips between its vertical and horizontal layouts.
Links:      REQ-020 · FEAT-03 · 🔧 tests/unit/features/programs/playlistPanel.test.tsx › mounts only the lessons near the viewport
Priority:   P2 nice-to-have
Status:     Implemented
```

## Cross-feature awareness

| This unit's story | Touches | The sibling story it must stay consistent with |
|---|---|---|
| `US-P1-010`, `US-P2-001` (playback) | **FEAT-02 Programmes** | `US-P1-008` — the course arrives from the programme detail page |
| `US-P1-011` (the lesson list) | **FEAT-02**, **FEAT-09** | `US-P1-008`, `US-X-013` — the playlist uses the shared tokens |
| `US-P1-012` (every lesson plays) | **FEAT-04** | `US-P1-013` — an account is **not** needed to watch |
| `US-P2-002`, `US-P2-016` (progress) | **FEAT-05 Profile** | `US-P2-007` — the dashboard's progress percentage is derived from what this unit records |
| `US-X-005` (metadata) | **FEAT-09**, **FEAT-11** | `US-X-013`, `US-X-019` — metadata and headers both apply to this route |
| `US-X-006` (thumbnail cache) | **FEAT-11 Platform** | `US-O-004` — the thumbnail fetch is the one outbound call that can fail in production |

**Inbound:** FEAT-02 sends course links here; FEAT-05 reads the progress recorded here;
FEAT-11 owns the store this unit writes to.

## Coverage

| REQ | Story | Test | Table |
|---|---|---|---|
| REQ-014 | US-P1-010, US-P2-001 | 🔧 e2e watch | — |
| REQ-015 | US-P1-011 | 🔧 playlistPanel | — |
| REQ-016 | US-P2-002 | 🔧 useLessonProgress | `localStorage` (browser-scoped) |
| REQ-017 | US-P1-012 | 🔧 playlistPanel | — |
| REQ-018 | US-X-006 | 🔧 useLessonThumbnail | Cache API |
| REQ-019 | US-X-005 | 🔧 seo metadata | — |
| REQ-020 | US-X-007 | 🔧 playlistPanel | — |
| REQ-076 | US-P2-016 | 🔧 e2e progressCrossDevice | `lesson_progress` |

**Database tables touched:** `lesson_progress` — defined in
`plans/phase-3/DATABASE-DESIGN.md` §3.3. **No access table** — `DEC-008`.

## Open questions

`INT-003` — who hosts the video · `INT-008` — whether progress follows the account ·
`INT-020` — whether the 25 courses and 51 lessons are the academy's real catalogue ·
`INT-016` — the dead `vidstack` dependency · `INT-009` — captions and a transcript for
51 lessons.
