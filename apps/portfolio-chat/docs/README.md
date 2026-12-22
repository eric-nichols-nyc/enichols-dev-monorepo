# Portfolio Chat documentation

## For AI agents (start here)

1. **[AGENTS.md](./AGENTS.md)** — read order, scope, commands, workflows
2. **[context/progress-tracker.md](./context/progress-tracker.md)** — live session state
3. **[feature-specs/00-index.md](./feature-specs/00-index.md)** — feature registry

Requirements live in **`feature-specs/`** and **`context/`**. Narrative deep-dives are **reference** only (see [reference/README.md](./reference/README.md)).

## Local files

Keep tracked product requirements under `docs/feature-specs/`. The [Project Publisher PRD](./feature-specs/project-publisher/PRD.md) is the single source for the original Project Agent proposal and the current requirements. The Obsidian vault at `docs/Portfolio-chat/` and the Playwright HTML report at `playwright-report/` stay local and are ignored by Git.

## Product

- **[prd.md](./prd.md)** — living product requirements

## Context pack

| File | Topic |
|------|--------|
| [context/project-overview.md](./context/project-overview.md) | Goals, users, flows |
| [context/architecture.md](./context/architecture.md) | Stack, boundaries, API |
| [context/ui-context.md](./context/ui-context.md) | Design system, layout |
| [context/code-standards.md](./context/code-standards.md) | TS / Next / API conventions |
| [context/ai-workflow-rules.md](./context/ai-workflow-rules.md) | Agent scoping rules |

## Feature specs

[feature-specs/](./feature-specs/) — one spec per feature + [template](./feature-specs/99-feature-spec-template.md)

## Reference (not requirements)

| Doc | Topic |
|-----|--------|
| [chat-rendering.md](./chat-rendering.md) | Tool vs text parts |
| [chat-context.md](./chat-context.md) | Provider & clear chat |
| [message-layout.md](./message-layout.md) | Streaming layout / Motion |
| [tech-stack-flow.md](./tech-stack-flow.md) | Tech stack tool flow |
| [reference/](./reference/) | Index + agent system guide |

## Bootstrap

[AGENT-DOC-BOOTSTRAP-PROMPT.md](./AGENT-DOC-BOOTSTRAP-PROMPT.md) — template used to create this structure.
