# Feature spec — Project Discovery

**03a and 03b implemented locally** · 03c planned · [Roadmap 03](../portfolio-ux-refresh/roadmap.md) · `apps/portfolio-chat`

**Dependencies** · [Portfolio intro](./14-portfolio-intro.md) and [sticky header navigation](./15-sticky-header-navigation.md)

**Related** · [Project selection](./05-artifacts.md) and [Project Details](./13-project-detail-overlay.md)

## Goal

Visitors can scan Eric’s work, see a short demonstration where available, and open a project without asking the AI assistant. The title, screenshot and one sentence should explain the project even when video never plays.

## User story

- As a recruiter or hiring manager, I want to compare projects quickly and preview how they work without opening every detail view.
- As an engineering manager, I want to recognize Eric’s contribution and open the most relevant projects to examine their implementation.

## Design decisions

| Topic | Decision |
| --- | --- |
| What belongs on the card? | Keep the title, a concise contribution, media and one expand indicator. Remove the technology pills. Visitors can find the stack and available demo and source links in Project Details. |
| Where does this apply? | Use the same cards in the portfolio intro and existing chat results. Keep the current grid, project order and reading width. |
| What happens without hover? | A static card contains the full summary. A tap, click, Enter or Space opens details immediately. Keyboard focus highlights the indicator without starting a video. |
| How should missing media look? | Use a neutral, decorative 16:9 placeholder when an image fails. A failed video leaves the original image or placeholder in place. |

Project Discovery owns the shared project cards. The [portfolio intro](./14-portfolio-intro.md) owns the overall reading order and the page-level goal of showing an AI contribution, its benefit and two technical skills by scrolling. Keep technology badges in Work experience.

## Implementation stages

Each PR is independently reviewable and deployable.

| PR | Scope | Ready for review when |
| --- | --- | --- |
| **03a · Simplify project cards** | Remove card badges, adjust internal spacing, support local and UploadThing thumbnails and handle broken images. | Published and Coming soon cards align across screen sizes. Selection and technology data are intact. No video behavior has been added. |
| **03b · Make the expand indicator easier to see** | Improve contrast and border visibility. Add a single shimmer on hover or keyboard focus. | The entire published card opens details. The cue remains visible with reduced motion. Coming soon cards stay visually distinct and inactive. |
| **03c · Add optional video previews** | Add video URLs, delayed hover playback, cancellation, fallback and cleanup. | Network and interaction tests confirm that previews load only on intentional hover. Touch, keyboard and reduced-motion users retain direct access to details. |

## Requirements

### R1 — Shared grid

- [x] Reuse [Projects](../../components/projects.tsx) in both [PortfolioIntro](../../features/chat-ui/components/portfolio-intro/portfolio-intro.tsx) and [chat replies](../../features/chat-ui/components/message.tsx).
- [x] Preserve one column below 640px, two columns from 640px, the 16px grid gap and the current gutters. Keep the chat column capped at 720px below 1280px and 820px from 1280px up.
- [x] Keep full-bleed 16:9 media and 16px padding around the text. Use an 18px section heading, a 16px semibold title and 13px body text with 20px line height. Align cards within a row without reserving space for badges.

### R2 — Published card content

- [x] Display a thumbnail or preview, project title, short description and expand indicator.
- [x] Use one first-person sentence that explains both what Eric built and what it does for users. Aim for two lines or fewer. Use the contribution summary when present and fall back to the project description.
- [x] Remove the technology badges from the shared card only. Preserve the underlying skills, tags and technology data and the existing Tech Stack section in [FeaturedProject](../../components/featured-project.tsx).

| Project | Example card copy |
| --- | --- |
| Trellix | I built a drag-and-drop task management app backed by a REST API. |
| Code Atlas | I built a coding platform with an AI tutor that gives hints as you practice. |

### R3 — Thumbnails

- [x] Render a static image by default. Accept an existing local path or an UploadThing HTTPS URL. Support gradual migration without changing project IDs.
- [x] Reserve the media area before loading and on failure. Keep the card readable and selectable if the image is missing or fails.
- [ ] When replacing assets, choose consistently framed screenshots that show the primary task, keep text readable and minimize browser chrome.

### R4 — Expand indicator

- [x] Place an 18px expand icon at the top right of the thumbnail on a 36px surface matching the card (`bg-card`). Keep a visible border on light and dark imagery. Keep the indicator above video when previews are added in 03c.
- [x] Run one 720ms shimmer around the indicator border on hover entry or visible keyboard focus. Do not repeat it while the interaction continues. Keep a visible static focus ring on the card.
- [x] With reduced motion, use a static contrast change. Keep the indicator decorative, outside the tab order and absent from Coming soon cards.

### R5 — Optional video previews

| Event | Expected behavior |
| --- | --- |
| Initial render, missing URL or keyboard focus alone | Show the thumbnail. Leave the video source detached. |
| Hover-capable pointer enters a published card | Start a 250 ms delay. Keep the thumbnail visible. |
| Pointer leaves before 250 ms | Cancel the timer. Make no video request. |
| Pointer remains for 250 ms | Attach the source and start muted, inline playback from the beginning. Keep the thumbnail visible until the first frame is ready. |
| Playback starts | Loop without native controls. Keep the expand indicator visible. |
| Pointer leaves during loading or playback | Cancel pending playback, stop the video and restore the thumbnail. Ignore late readiness events. |
| Pointer moves to another card | Stop the previous preview. Apply a fresh delay to the next card. Allow at most one active video across the intro and chat grids. |
| Visitor activates the card | Cancel any pending timer or playback and open details immediately, even while loading. |
| Video fails or playback is blocked | Retain or restore the thumbnail. Keep selection available. |
| Touch input or reduced motion | Skip preview loading. The first tap opens details. Stop any active preview if reduced motion becomes enabled. |
| Card unmounts | Clear the timer and stop playback. Prevent delayed callbacks from restarting it. |

Recommended media is a 3–6 second H.264 MP4 showing one recognizable interaction, framed like the thumbnail. No audio track is required.

### R6 — Selection

- [x] Preserve the existing full-card button and `onProjectSelect(project)` path. Support click, first tap, Enter and Space. The indicator and video introduce no additional controls.
- [x] Open the existing fullscreen details overlay. Closing it restores focus to the initiating card and preserves portfolio scroll position, chat history and unsent draft.
- [x] Browsing, previewing, selecting and closing a project must neither create a chat message nor request `/api/chat`.

### R7 — Coming soon

- [x] Keep the four existing preview slots after published projects in portfolio order, with the title, thumbnail or existing icon placeholder, and “Coming soon” label.
- [x] Render no expand indicator, interactive styling, tab stop, video, or link to details. Keep unpublished catalog records excluded.

### R8 — Responsive behavior

- [ ] Preserve the grid at every breakpoint. Use input capability to decide whether hover playback is possible. A touch on a hybrid device must still open details on the first tap.
- [ ] Keep mobile thumbnails static and avoid any preview-only tap.

### R9 — Accessibility

- [x] Give each published card one native button named by its project title, with visible keyboard focus and no nested interactive elements.
- [ ] Keep decorative images, videos and icons out of redundant screen reader announcements. Convey essential information in text.
- [ ] Respect `prefers-reduced-motion` for shimmer and playback. Never require motion to understand or open a project.

### R10 — Performance

- [ ] Make zero preview video requests on initial render. Scrolling a card into view alone must not fetch its video.
- [ ] Use native video, lazy-load offscreen images where appropriate and reserve media dimensions throughout loading and playback.
- [ ] Keep interaction state local. Avoid rerendering the conversation on pointer movement. Clean up timers and media when the interaction ends.

## Data model

[The published catalog](../../data/projects.ts) already filters and orders projects. Keep `Project.image` for local or UploadThing thumbnails. The details overlay also uses that field. Avoid a second thumbnail field for the same asset.

For 03c, the proposed home for `previewVideoUrl?: string` is the existing published card summary in [data/portfolio-intro.ts](../../data/portfolio-intro.ts). Both grids look it up by project ID. This keeps optional card video URLs out of chat tool output and avoids changing the publisher workflow.

```ts
// Proposed addition to the existing Summary type in 03c
type Summary = {
  contribution: string;
  skills: string[];
  previewVideoUrl?: string;
};
```

Use the existing keys `trellnode` for Trellix and `codedrill` for Code Atlas. Missing summaries or video URLs must still produce usable static cards. The similarly named `projectPreviews` array is exclusively for Coming soon slots.

## System boundaries

| In scope | Out of scope |
| --- | --- |
| Shared card layout, copy presentation and badge removal | Removing technology metadata or redesigning experience |
| Rendering local and UploadThing media | Creating, editing, generating, transcoding or uploading media |
| Expand indicator, accessible selection and hover playback | New overlay architecture, Project Details redesign or changes to Q&A |
| Existing grid and ordering | Search, filtering, sorting, analytics and interaction tracking |
| App-local data and UI | Media management dashboards, database schemas, shared package changes, navigation or chat behavior changes |

## Routes and API

The public route stays [`/`](../../app/page.tsx). No new routes or application API endpoints are needed.

| Resource | Method | Trigger |
| --- | --- | --- |
| Local or UploadThing thumbnail | GET | Normal image loading |
| Optional UploadThing video | GET | Eligible hover lasting at least 250 ms |

The current Projects navigation preset and footer prompt still request a chat reply. Once a grid is visible, all discovery actions are local apart from media requests. Explicitly asking a question in Project Details remains a separate action.

## File structure and responsibilities

| Owner | Responsibility |
| --- | --- |
| [components/projects.tsx](../../components/projects.tsx) | Keep one grid, preserve ordering and render published and Coming soon cards. |
| [ProjectImage](../../features/project-discovery/components/project-image.tsx) | Render local and HTTPS images with Next Image. Use a decorative fallback in the existing card or detail frame on missing, invalid or failed images. |
| [data/projects.ts](../../data/projects.ts) and [data/portfolio-intro.ts](../../data/portfolio-intro.ts) | Preserve published projects, thumbnails, summaries, metadata and placeholder slots. |
| [Chat](../../features/chat-ui/components/chat.tsx) and [Project Details](../../features/project-details/components/project-detail.tsx) | Keep selection, the overlay and contextual Q&A under their existing owners. |
| [next.config.ts](../../next.config.ts) | The existing HTTPS configuration accepts UploadThing URLs. No configuration change was required. |

For later stages, only extract additional app-local files if the interaction logic warrants it. Keep the grid shared and avoid global state or unrelated component migrations.

```text
features/project-discovery/
  components/
    project-card.tsx       # Content, selection and accessibility
    project-preview.tsx    # Thumbnail, fallback and video
  hooks/
    use-video-preview.ts   # Delay, playback and cleanup
```

## Testing strategy

| Stage | Vitest and component checks | Playwright checks |
| --- | --- | --- |
| 03a | Published and Coming soon content, missing images, badge removal and retained metadata. | Update [intro assertions](../../e2e/portfolio-intro.spec.ts) and [grid parity checks](../../e2e/projects-navigation.spec.ts). Verify local, remote and failed images. Open a card with chat blocked and confirm its stack is available in details. |
| 03b | Indicator present only on published cards. Reduced motion skips shimmer. | Verify hover, keyboard focus, Enter, Space, first tap and no extra tab stops. Check focus, scroll and draft restoration in [overlay tests](../../e2e/project-detail-overlay.spec.ts). |
| 03c | Fake timers at 249 and 250 ms, cancellation, missing URL, blocked playback, load failure, unmount and reduced motion. | Observe media and chat requests. Test short hovers, rapid switches between grids, leaving while loading, replay from the start, activation during playback, touch and reduced motion. |

Review at **1440, 1280, 768, 390 and 320px**, plus the grid and width breakpoints. Check alignment, framing, line wrapping, contrast, focus and media transitions.

## 03a verification

- [Component tests](../../__tests__/features/project-discovery/projects.test.ts) cover rendering, metadata, placeholders, invalid sources and local and remote image paths.
- Chrome checks cover shared cards, retained skills on the page, blocked chat access, focus and draft restoration, and the same media dimensions for successful and failed requests. The UploadThing example uses an intercepted image response. Verify live delivery when the first hosted asset is supplied.
- Checked static layouts at 320, 390, 640, 768, 1280 and 1440px. Both published contributions fit in two lines. Existing screenshots remain local.
- TypeScript, production build, 217 unit tests and 40 browser tests passed across the app. The About stream used the app’s mock mode.

## 03b verification

- [Browser tests](../../e2e/projects-navigation.spec.ts) cover a single shimmer on hover, reentry, keyboard focus, reduced motion and touch selection. The indicator matches the card background at 320, 390, 768, 1280 and 1440px.
- TypeScript, production build, 218 unit tests and 44 Chrome tests passed. The About stream used mock mode.

## Acceptance criteria

- [x] Both grids preserve responsive widths, media proportions and order. No project card shows technology pills. The underlying technology data remains available in details.
- [x] Local images and simulated UploadThing responses render. Missing assets have a stable fallback. Coming soon cards remain inactive.
- [ ] Verify a live UploadThing image after an asset is provided.
- [x] Published cards have a clear expand indicator, one interaction shimmer and an accessible, full-card selection target.
- [ ] Video loads only on intentional hover, stops cleanly and never blocks selection. Touch and reduced-motion users receive static cards.
- [x] Browsing and opening projects generate no chat requests. Existing details, focus restoration, draft and scroll position continue to work.
- [x] For 03a and 03b, relevant Vitest, Playwright, `pnpm typecheck` and `pnpm build` checks pass. Record visual checks and any deferred media verification.
- [x] For 03a and 03b, update the [tracker](../context/progress-tracker.md), [registry](./00-index.md) and affected UI specs. Repeat for 03c.

## Implementation prompt for agents

1. Follow the app [playbook](../AGENTS.md), read the current tracker and confirm the requested stage.
2. Inspect the shared grid, data, selection and affected tests. Resolve conflicts with existing specs before changing behavior.
3. Implement only the requested stage within `apps/portfolio-chat/`. Keep subsequent stages separate.
4. Add targeted tests, run the relevant checks, update the tracker and registry, and report outstanding issues.
