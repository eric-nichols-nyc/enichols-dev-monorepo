# Architecture — Portfolio Chat

## Stack

| Layer | Technology |
|-------|------------|
| Framework | Next.js 16 (App Router); `pnpm analyze` runs `@next/bundle-analyzer` on a Webpack build |
| UI | React 19, Tailwind CSS 4 |
| Chat client | `@ai-sdk/react` (`useChat`), `DefaultChatTransport` from `@repo/ai` |
| Chat server | `streamText`, tools, `createUIMessageStream` in `app/api/chat/route.ts` |
| Models | OpenAI via `@repo/ai/lib/models` (`AI_PROVIDER=openai`, `OPENAI_API_KEY`) |
| Validation | Zod 4 |
| Tests | Vitest (unit), Playwright (e2e) |
| Shared UI | `@repo/design-system` (ai-elements, shadcn primitives) |

## Boundaries

```
Browser
  └── PortfolioChatProvider (useChat → POST /api/chat)
        └── Chat
              ├── PortfolioHeader → Identity, portfolio presets and social links
              ├── Messages
              │     ├── PortfolioIntro → Introduction, Projects, Experience
              │     └── Turns → ChatMessage → MessagePartRenderer
              ├── Sticky footer → Suggestions + PromptInput
              └── DetailOverlay → ProjectDetail → ProjectQuestions (scoped by projectId)

Admin routes → AdminSidebarLayout → AppSidebarShell

app/api/chat/route.ts → features/ai-chat/api/post-chat.ts
  ├── features/ai-chat/api/run-chat-stream.ts
  │     ├── lib/ai/tools/ (portfolio tools)
  │     └── lib/ai/prompts/portfolio-assistant.ts
  └── features/ai-chat/lib/ (About mode, streaming and message conversion)
```

## Folder conventions

| Path | Role |
|------|------|
| `app/` | Routes only (`page.tsx`, `api/chat/route.ts`, layout, styles) |
| `features/<name>/` | **New** domain code (`components/`, `hooks/`, `utils/`) |
| `features/chat-ui/components/portfolio-intro/` | [Chat UI welcome view](../feature-specs/14-portfolio-intro.md) built from local data, outside AI message history |
| `components/` | Shared `Projects` and `Experience` views for the welcome and chat replies, layout and project detail content |
| `contexts/` | App-wide React context (`chat-context.tsx`) |
| `lib/` | Portfolio tools and prompt definitions in `lib/ai/` |
| `data/` | Public portfolio content used in browser bundles and tools. Keep personal contact details out of these files. |
| `hooks/` | Active portfolio section tracking in `use-active-nav-section.ts` |

## API

- **POST `/api/chat`** — body `{ messages }` (UIMessage[]); returns UI message stream compatible with `useChat`.

The focused project Q&A uses the same endpoint with `projectId`. The server resolves a published project, validates bounded user/assistant text history, and loads only its full knowledge plus published facts. Project questions always use grounded text answers without portfolio display tools; pronouns and follow-up questions stay bound to the selected project. This independent in-memory session is aborted/discarded on detail-view close and does not mutate the main provider.

Questions about experience with a particular technology or employer use knowledge-backed answers. Project and experience list requests emit `show_projects` and `show_experience` directly from local portfolio data. Header, footer and typed requests share this path. Both lists work without a model call, including when the model stream is mocked.

The [Related Questions switch](../../features/ai-chat/related-questions.ts) pauses generation and display in the main conversation. It leaves the separate project Q&A and footer prompts intact.

For conversations with suggestions enabled, when `AI_FOLLOW_UP_QUESTIONS_ENABLED=true` and the Knowledge Assistant is enabled, successful eligible responses get one supplementary structured call using bounded public evidence and recent chat. Questions are validated before one `data-related` part is emitted ahead of stream finish. The call has a three-second deadline, no retries, and template fallback. Request abort signals reach both calls; reset/new sends stop the old transport. The feature defaults off and never adds model calls to project-list browsing.

### Tools (registered in route)

| Tool | UI part type (typical) | Data |
|------|------------------------|------|
| `show_about` | `tool-show_about` | `data/about.ts`, `lib/ai/tools/about.ts` |
| `show_projects` | `tool-show_projects` | `data/projects.ts` |
| `show_experience` | `tool-show_experience` | `data/experience.ts` |
| `show_tech_stack` | `tool-show_tech_stack` | `data/tech.json` |

## Invariants

- Chat state is client-only (no DB); clearing chat = `setMessages([])`.
- `Messages` renders `PortfolioIntro` once above the main chat turns. This content stays outside `messages` and model context. Detail views do not duplicate the main chat or welcome.
- `Chat` opens the project overlay when `selectedProject` holds a project. Closing the overlay clears that value. Experience stays inline and shares the same timeline across entry points.
- The fullscreen detail Dialog has stable viewport dimensions, immediately renders local details, and owns its content scroll. The main chat stays mounted beneath it; focus restoration uses `preventScroll`. There is no loading timer or bounding-box expansion.
- The message viewport owns scrolling. New user-turn keys trigger placement once; streamed chunks only update content and near-bottom detection. The interruptible visual bridge lives in `features/chat-ui/lib/turn-transition.ts`.
- Tool part types must stay in sync with `features/chat-ui/components/message.tsx` handlers.
- Do not import server-only code into client components without `"use client"` / boundary discipline.
- Content changes go through `data/*`; prompts in the route should reflect current tool names.

## Auth & storage

None — public portfolio, ephemeral chat in memory.
