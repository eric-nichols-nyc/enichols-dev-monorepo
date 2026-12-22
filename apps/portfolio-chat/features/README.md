# Features

New domain code goes here: `features/<name>/` with `components/`, `hooks/`, and `utils/`.

## Migrated

| Feature | Path | Entry points |
|---------|------|----------------|
| Chat UI | [`chat-ui/`](./chat-ui/) | Import directly from `@/features/chat-ui/components/`. |
| AI chat API | [`ai-chat/`](./ai-chat/) | `features/ai-chat/api/post-chat.ts` for the route handler, `lib/ai/tools/` for tools |
| Project Publisher | [`project-publisher/`](./project-publisher/) | `app/admin/projects/new/` and `app/api/admin/projects/` |

Before creating a new folder:

1. Add a spec under `docs/feature-specs/`
2. Register in `docs/feature-specs/00-index.md`
3. Note work in `docs/context/progress-tracker.md`

Legacy code in `components/`, `lib/`, and `contexts/` migrates incrementally — see feature specs for target paths.
