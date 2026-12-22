# Feature spec — Chat UI

**Status:** Shipped

## Goal

Let visitors browse the portfolio on arrival and ask questions in the same scroll area. Chat UI owns the [portfolio intro](./14-portfolio-intro.md), conversation turns, streaming feedback, scrolling and composer.

### Portfolio intro

[Messages](../../features/chat-ui/components/messages/index.tsx) renders [PortfolioIntro](../../features/chat-ui/components/portfolio-intro/portfolio-intro.tsx) from local data before the first turn. The [portfolio intro requirements](./14-portfolio-intro.md) cover reading order, content, project selection and footer prompts. The shared `Projects` and `Experience` components also render tool results in the conversation.

## User story

As a visitor, I want streamed replies and portfolio sections embedded in the thread, with clear loading states and a persistent composer, without layout jumpiness while the assistant responds.

## Requirements

### Responsive chat width

- [x] **R21** — Center messages, the portfolio intro, error alerts and the footer controls in a shared column. Cap it at 720px below the `xl` breakpoint and 820px from 1280px up. Keep the existing mobile gutters and two-column desktop project grid.

### Data & send path

- [x] **R1** — `PortfolioChatProvider` (`contexts/chat-context.tsx`) exposes `messages`, `sendMessage`, `clearMessages`, `status`, `error`
- [x] **R2** — Transport: `DefaultChatTransport({ api: "/api/chat" })`
- [x] **R3** — `Chat` composes `Messages`, a fixed footer with `Suggestions` and `PromptInput`, and [project selection](./05-artifacts.md)

### Message list (`features/chat-ui/components/messages/`)

- [x] **R4** — `Messages` renders the [portfolio intro](./14-portfolio-intro.md) directly above the turns when `showPortfolioIntro` is true. Embedded chat hides the intro. The intro stays mounted across turns and never enters AI history. See [12-chat-welcome-transition](./12-chat-welcome-transition.md) and [13-project-detail-overlay](./13-project-detail-overlay.md).
- [x] **R5** — Messages grouped into **turns** (user message + following assistant messages until next user) via `groupMessagesByUserTurn`
- [x] **R6** — Active turn min-height from scroll container (`use-chat-messages-scroll`, `ACTIVE_TURN_MIN_HEIGHT_OFFSET_PX`) so streaming content appears below a stable viewport
- [x] **R7** — Thinking header on active assistant turn: shimmer while waiting, **Thought** pinned at top once content starts (not inline per tool)
- [x] **R8** — Scroll-to-bottom affordance when messages exist and the viewport is not near bottom (`NEAR_BOTTOM_THRESHOLD`); hide it during the turn transition. New user turns align once, while streaming growth only updates the affordance; see spec 12.
- [x] **R9** — Display an accessible, generic failure alert above the input when an error occurs; keep it visible outside the message scroll area and avoid exposing provider details

### Part rendering (`features/chat-ui/components/message.tsx`)

| Part type | States | UI |
|-----------|--------|-----|
| `text` | — | `MessageResponse` |
| `data-related` | — | Hidden while Related Questions is paused |
| `tool-show_projects` / `tool-showProjects` | input-* | (loader at top of message only) |
| | output-available | `<Projects />` at the same width as the project grid in the portfolio intro, with the same summaries and detail buttons |
| | output-error | Error text |
| `tool-show_experience` / `tool-showExperience` | input-* | (loader at top of message only) |
| | output-available | `<Experience />` at the same width as the timeline in the portfolio intro, with no nested scrolling |
| `tool-show_about` / `tool-showAbout` | input-* | (loader at top of message only) |
| | output-available | `<About />` (+ preliminary hint if `preliminary`) |
| | output-error | Error text |
| `tool-show_tech_stack` / `tool-showTechStack` | input-* | `<TechStackSkeleton />` (+ thinking header when active turn) |
| | output-available | `<TechStack />` — scrollable card (400px) with per-category tables |

- [x] **R10** — Support **both** snake_case and camelCase tool part type strings (SDK/version tolerance)
- [x] **R11** — Keep Related Questions off in the main chat, including legacy tool output and streamed suggestions. The [shared switch](../../features/ai-chat/related-questions.ts) controls both rendering and generation.
- [x] **R12** — Render the full work experience timeline inline in both the portfolio intro and chat replies. Only project cards open the detail overlay.
- [x] **R13** — `onSuggestionClick` sends preset user messages from the footer pills

### About UX (pairs with 06-ai-chat R9)

- [x] **R14** — When server uses about **text mode**, streamed about prose appears as `text` parts; e2e expects **no** visible "About" title from `<About />` card for typical "Tell me about yourself" flow
- [x] **R15** — If `tool-show_about` `output-available` does render, show `About` + optional `preliminary` "Streaming about..." label

### Suggestions & input

- [x] **R16** — The three fixed footer pills trigger `sendMessage` with existing preset strings. See [Portfolio intro](./14-portfolio-intro.md#suggestion-pills).
- [x] **R17** — `PromptInput` uses a single row with an inline submit button. Longer drafts expand the text area. `Chat` owns the draft.
- [x] **R20** — Omit the standalone reset button. On desktop the `en.` wordmark still clears the conversation and stops the active request. The unsent draft stays intact.

### Accessibility and component imports

- [ ] **R18** — Full WCAG audit (focus order, live regions for stream)
- [x] **R19** — Import chat components and the scroll hook directly from `features/chat-ui/components/`. `app/page.tsx` mounts `Chat` inside the provider. The main chat renders [PortfolioHeader](./15-sticky-header-navigation.md) above the message viewport.

## System boundaries

| In scope | Out of scope |
|----------|----------------|
| `features/chat-ui/components/*` | Route handler, tool execute, system prompt |
| `features/chat-ui/lib/` | `@repo/design-system` source changes |

## Component map

```
Chat
├── PortfolioHeader → Identity, navigation and social links (main chat only)
├── Messages (scroll viewport)
│   ├── PortfolioIntro (main chat only)
│   │   ├── Introduction
│   │   ├── Projects
│   │   └── Experience
│   └── Turns → ChatMessage → MessagePartRenderer
├── Sticky footer → Suggestions (main chat only) + PromptInput
└── DetailOverlay → ProjectDetail (when a project is selected)
```

## Invariants

- Any new server tool **must** add matching branches in `MessagePartRenderer` (both naming conventions if applicable).
- Chat controls use icons from `lucide-react`. The decorative 13px `SparklesIcon` accompanies the Thinking and Thought labels.
- Tool loading UI is always `ThinkingMessage` for `input-available` / `input-streaming`.
- User messages align right; assistant left (`Message` from design-system).

## Acceptance criteria

- [x] A visitor can scroll through the introduction, projects and experience before sending a message. The first request excludes the portfolio intro.
- [x] Text and all four tool types render without hydration errors
- [x] Turn min-height behavior preserved during streaming (see reference message-layout)
- [x] Typed follow-ups and footer pills work while Related Questions stays hidden
- [x] The public header omits the standalone reset action on desktop and phone.
- [ ] Complete the WCAG audit in R18.

## Implementation prompt

1. Read 06-ai-chat when changing part types or stream chunks.
2. Do not add tool UI only on client—server must emit the part type.
3. After part-type changes, run `pnpm typecheck` and `pnpm test:e2e` if about/projects/tech flows touched.

## Reference (not requirements)

- [chat-rendering.md](../chat-rendering.md)
- [message-layout.md](../message-layout.md)
