# Feature spec — Portfolio sections and project selection

**Status** Implemented · [Project detail overlay](./13-project-detail-overlay.md) · [Portfolio intro](./14-portfolio-intro.md)

## Goal

Visitors can scan projects and work experience inline. Selecting a published project opens its details and independent Q&A while the main conversation stays mounted.

## User story

As a visitor, I want to read project details, ask about that project in place, and return to my main conversation without losing my position.

## Requirements

### State ownership (`chat.tsx`)

- [x] **R1** — `Chat` owns a single `selectedProject` value. The overlay is open when this value is non-null.
- [x] **R2** — Project cards in the intro and in chat replies share the same selection handler.
- [x] **R3** — Closing the overlay or resetting chat clears the selection.
- [x] **R4** — Selected local content renders immediately; no artificial loading timer

### Content selection

- [x] **R5** — Render `ProjectDetail` with `FeaturedProject` and project Q&A only while a project is selected.
- [x] **R6** — The portfolio intro, Experience sidebar action and My experience pill show the same inline timeline.

### Focused modal (`features/project-details/components/detail-overlay.tsx`)

- [x] **R7** — Shared `Dialog` controls modal lifetime and focus containment
- [x] **R8** — `DialogTitle` and `DialogDescription` provide accessible naming
- [x] **R9** — Escape, Close, and Back to chat dismiss; restore opener focus with `preventScroll`
- [x] **R10** — Shared Dialog owns background scroll locking
- [x] **R11** — One scrollable content column; no embedded main chat
- [x] **R12** — Project Q&A has its own streaming/busy/error controls; details render immediately
- [x] **R13** — Stable fullscreen dimensions, without card expansion or content entrance animation
- [x] **R14** — CSS viewport sizing, without a window-measurement hook

### Portfolio components

| Component | Used when |
|-----------|-----------|
| `Projects` | Portfolio intro and `tool-show_projects` in chat |
| `Experience` | Portfolio intro and `tool-show_experience` in chat |
| `About` | `tool-show_about` (when card mode) |
| `TechStack` | `tool-show_tech_stack` |
| `ProjectDetail` / `FeaturedProject` | Focused project content with collapsed Q&A below the overview |

- [x] **R15** — Project selection passes the project directly. The overlay uses viewport dimensions and requires no card measurements.

### Props note

- [x] **R16** — Project cards call `onProjectSelect` → `Chat` selects the project and opens the focused overlay. Selectable cards show a persistent top-right expand icon over the preview, using the card's existing click/keyboard action.
- [x] **R21** — Use the [project grid in the portfolio intro](./14-portfolio-intro.md#2-projects) for all project lists. Keep live and GitHub links in project details.

### Project questions

- [x] **R17** — Project questions use a separate ephemeral `useChat` session, retain state when collapsed, abort/discard on close, and never mount a second main chat; see spec 13

### Not yet implemented

- [ ] **R18** — PRD P7b: per-project detail chat routes or deep links
- [ ] **R19** — Persist project selection across `clearMessages`
- [ ] **R20** — Migrate remaining legacy rich-content components; overlay/Q&A ownership is now `features/project-details/`

## System boundaries

| In scope | Out of scope |
|----------|----------------|
| `Chat` selection state, `features/project-details/`, legacy rich content and section components | Sidebar, shared package source |

## Acceptance criteria

- [x] Project details support keyboard dismissal, focus restoration and a full-window mobile view.
- [x] Close restores body scroll and clears selection state
- [x] The inline timeline remains readable without opening a dialog.
- [x] The same project opens from either grid (R16).
- [ ] R20 migration when scheduled

## Verification

[Portfolio intro checks](../../e2e/portfolio-intro.spec.ts) compare the initial timeline with the sidebar and footer results. [Project detail checks](../../e2e/project-detail-overlay.spec.ts) cover keyboard and mobile interactions, draft and scroll restoration, independent questions, request cancellation and retry.
