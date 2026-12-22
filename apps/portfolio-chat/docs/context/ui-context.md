# UI context — Portfolio Chat

## Design system

Import shared primitives from **`@repo/design-system`**:

- **AI chat UI:** `@repo/design-system/components/ai-elements/*` (e.g. `prompt-input`, message primitives where used)
- **General UI:** `@repo/design-system/components/ui/*`

Do **not** copy shadcn components into `apps/portfolio-chat`. Request package changes only with explicit user approval.

## Theme

- Always-dark navy theme in `app/styles.css`, matched to Portfolio Chat V2: page `#10151d`, card `#171e28`, pale-blue accent `#b1caff`; `--signal` aliases the same brand color
- Typography uses Manrope for headings (`font-heading`), Geist for body text and controls (`font-sans`), and the system monospace stack for code (`font-mono`). The root layout loads the two variable families through `next/font/google` and serves the font files from the app.
- Use **semantic Tailwind tokens** and design-system variables — avoid ad-hoc hex in feature code
- `next-themes` available via design-system providers if extended

## Layout patterns

| Pattern | Location | Notes |
|---------|----------|-------|
| [Sticky header](../feature-specs/15-sticky-header-navigation.md) | `features/chat-ui/components/portfolio-header.tsx` | Four chat actions in one row with the identity on desktop and a second row on phones |
| Admin sidebar | `components/app-sidebar-shell.tsx` | Desktop icon rail and mobile drawer on admin routes |
| Chat column | `features/chat-ui/components/chat.tsx` | Input, messages and selected project |
| Message stream | `features/chat-ui/components/messages/`, `features/chat-ui/components/message.tsx` | Portfolio intro, turns, tool and text parts |
| Detail overlay | `features/project-details/components/detail-overlay.tsx` | Stable fullscreen shared Dialog; one scrollable content column and Back to chat |
| Project questions | `features/project-details/components/project-questions.tsx` | Initially collapsed below the overview; independent inline Q&A with shared message/composer primitives |
| Project cards | `components/projects.tsx` | The portfolio intro and chat replies share a responsive grid with full-bleed previews. External links live in project details. |
| Min-height streaming UX | See `docs/message-layout.md` (reference) | Active assistant message min-height |

## Motion

- `motion` package used for layout animations (see message-layout reference doc)
- `PortfolioIntro` appears immediately for all motion preferences and stays mounted above later turns.
- Pointer-triggered chat turns use a 240ms WAAPI content-transform transition with `cubic-bezier(0.23, 1, 0.32, 1)` to preserve spatial continuity. Keyboard and reduced-motion actions place the turn immediately. Manual input interrupts at the visible position; streaming chunks do not restart motion.

## Icons

- Import UI icons directly from `lucide-react`. The assistant status uses a decorative 13px `SparklesIcon` beside its text label.
- Brand: lowercase `en.` in Geist Black with a pale-blue period in `features/branding/components/portfolio-mark.tsx`; existing brand wrappers reuse it for desktop and mobile
- Favicons: V2 artwork at the existing light/dark icon URLs

## Portfolio intro in Chat UI

- The [Chat UI](../feature-specs/02-chat-ui.md) opens with the [portfolio intro](../feature-specs/14-portfolio-intro.md). The sticky header keeps Eric’s name and role visible. The introduction, project grid, work experience timeline and conversation share one scroll area.
- The fixed chat footer holds three suggestion pills above a compact, growing text area. Use a single row on desktop and phones. The pills are disabled while chat is busy. Selecting a project keeps the chat mounted beneath its details. Work experience stays in the scroll area.
- [UI registry](../../ui-registry.md) records the portfolio intro, brand and transition patterns.

## Accessibility

- Semantic HTML in chat, header and admin sidebar
- Keyboard: focusable controls for nav, submit, clear
- [TBD] Full audit checklist for WCAG targets

## New UI checklist

1. Spec in `docs/feature-specs/`
2. Components under `features/<name>/components/` (or legacy path if migration pending)
3. Tokens from design-system / Tailwind theme — no random colors
