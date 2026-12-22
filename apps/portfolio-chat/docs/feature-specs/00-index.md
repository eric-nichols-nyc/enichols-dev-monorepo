# Feature registry — Portfolio Chat

Permanent map of features. Update **Status** when shipping; use **progress-tracker.md** for live session work.

The separate [Portfolio Chat V2 app](../../../portfolio-chat-v2/README.md) uses the selected Chat studio design. Its [feature registry](../../../portfolio-chat-v2/docs/feature-specs/00-index.md) tracks that version independently.

| Feature | Spec | App UI (legacy → target) | API / BFF | Status |
|---------|------|--------------------------|-----------|--------|
| Design system (shared) | [01-design-system.md](./01-design-system.md) | `features/*` + `@repo/design-system` | — | Shipped (rules) |
| Chat UI | [02-chat-ui.md](./02-chat-ui.md) · [Portfolio intro](./14-portfolio-intro.md) | `features/chat-ui/` including `components/portfolio-intro/` | Local portfolio data on load, POST `/api/chat` for conversation | Shipped · portfolio intro verified locally |
| Admin sidebar & layout | [03-sidebar-layout.md](./03-sidebar-layout.md) | `components/app-sidebar-shell.tsx` on admin routes | — | Public navigation moved to spec 15 |
| Sticky header navigation | [15-sticky-header-navigation.md](./15-sticky-header-navigation.md) | Public chat header in `features/chat-ui/` | Existing chat presets | Implemented · verified locally |
| Project Discovery | [16-project-discovery.md](./16-project-discovery.md) | Shared grid in `components/projects.tsx`, media in `features/project-discovery/` | Local data and media GETs | 03a and 03b implemented · 03c planned |
| Chat context | [04-chat-context.md](./04-chat-context.md) | `contexts/chat-context.tsx` → `features/chat-context/` | — | Shipped |
| Portfolio sections and project selection | [05-artifacts.md](./05-artifacts.md) | `components/` for inline content, `features/chat-ui/` for project selection | — | Implemented · Chrome checks passed |
| AI chat API & tools | [06-ai-chat.md](./06-ai-chat.md) | `features/ai-chat/` for requests and streams, `lib/ai/` for prompts and tools | POST `/api/chat` | Shipped |
| Portfolio data | [07-portfolio-data.md](./07-portfolio-data.md) | `data/*` (stays at app root) | Tools read data | Shipped |
| Tech stack table UI | [08-tech-stack-table.md](./08-tech-stack-table.md) | `components/tech-stack.tsx` | `show_tech_stack` (display only) | Shipped |
| Sidebar nav visibility | [09-sidebar-nav-visibility.md](./09-sidebar-nav-visibility.md) | Admin sidebar styling | — | Public navigation superseded by spec 15 |
| V2 theme and brand alignment | [10-v2-theme-brand.md](./10-v2-theme-brand.md) | `features/branding`, portfolio intro, header brand, global theme | — | Implemented · Manrope and Geist verified locally |
| Suggestion prompt cards | [11-suggestion-prompt-cards.md](./11-suggestion-prompt-cards.md) | `features/chat-ui/` welcome state | Existing preset messages | Superseded by the pills in spec 14 |
| Welcome conversation transition | [12-chat-welcome-transition.md](./12-chat-welcome-transition.md) | Persistent welcome + turn scrolling in `features/chat-ui/` | Existing messages only | Implemented · Chrome checks passed |
| Focused project details and questions | [13-project-detail-overlay.md](./13-project-detail-overlay.md) | `features/project-details/` | Scoped project mode on POST `/api/chat` | Implemented · Chrome checks passed |
| Agent documentation | — | `docs/**` | — | Shipped |
| Knowledge Assistant | [knowledge-assistant/](./knowledge-assistant/00-implementation-stages.md) | — (uses existing chat UI) | Extends POST `/api/chat` | In progress |
| Concise about intro | [knowledge-assistant/08-concise-about-intro.md](./knowledge-assistant/08-concise-about-intro.md) | `components/about.tsx`, `data/about.ts` | `candidate_overview` / `show_about` stream | Shipped |
| AI follow-up questions | [knowledge-assistant/09-ai-follow-up-questions.md](./knowledge-assistant/09-ai-follow-up-questions.md) | Related Questions | Extends POST `/api/chat` | Paused in main chat · project Q&A unchanged |
| Project Publisher | [project-publisher/](./project-publisher/00-index.md) | `app/admin/projects/new` → `features/project-publisher/` | POST `/api/admin/projects/generate`, `/publish` | In progress |

### Status legend

- **Not started** — spec written, no code
- **In progress** — active in tracker
- **Shipped** — live in production codebase
- **Spec TODO** — shipped code; spec file needs full requirements pass

### Adding a feature

1. Copy [99-feature-spec-template.md](./99-feature-spec-template.md) → `NN-<name>.md`
2. Add a row above
3. Update [progress-tracker.md](../context/progress-tracker.md)
