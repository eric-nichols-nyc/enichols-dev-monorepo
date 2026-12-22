# Feature spec — Portfolio data

**Status:** Shipped

## Goal

Typed, version-controlled portfolio content consumed by AI tools and UI—single source of truth, no CMS.

## User story

As Eric, I update facts in one place so chat tools and components stay aligned; as a visitor, I see consistent projects, roles, and narrative.

## Requirements

### Files & roles

| File | Export | Consumers |
|------|--------|-----------|
| `data/resume.ts` | `resume` — public name, title, summary, skills and employment history | Header, metadata, About copy and timeline |
| `data/about.ts` | `about` — title, `paragraphs[]` (first-person narrative) | `show_about` tool, mock stream, `About` UI |
| `data/portfolio-intro.ts` | `introduction`, `projectSummaries` and `projectPreviews` | `Introduction` and the shared `Projects` grid |
| `data/experience.ts` | `ExperienceEntry[]` combining resume roles and dates with short summaries and technologies | Portfolio intro, `show_experience` tool, `Experience` timeline |
| `data/projects.ts` | `Project[]` (sorted, filtered `published`) | `show_projects` tool, `Projects` / `FeaturedProject` |
| `data/tech.json` | Categories → tech entries | `show_tech_stack` tool, `TechStack` UI |

- [x] **R1** — All imports use `@/data/*` paths
- [x] **R2** — `Project` type includes artifact fields: `subtitle`, `problem`, `solution`, `tech`, `features`, `metrics`, `githubUrl`, etc.
- [x] **R3** — `projects` default export: unpublished entries excluded from chat lists
- [x] **R4** — `about` intro copy derived from `resume` facts — update **resume** for facts, **`data/about.ts` variants** for chat intro voice; career timeline stays in `data/experience.ts` / `knowledge/candidate/experience.md`

### Tool / UI alignment

- [x] **R5** — Tool outputs must match shapes expected in `02-chat-ui` (`message.tsx`)
- [x] **R6** — `about` social links in tool (`lib/ai/tools/about.ts`) should match `socialLinks` in `components/constants.ts` when profiles change
- [x] **R7** — `components/projects.tsx` uses the contribution from `data/portfolio-intro.ts` when present and falls back to `project.description`.

Current published portfolio: **Trellix** and **Code Atlas**. Other entries are unpublished and excluded from cards, project routing, and suggestions.

### Editorial workflow (manual today)

1. Edit `data/resume.ts` for the public title and employment facts. Keep historical titles tied to the relevant roles.
2. Refresh `data/about.ts` intro variants (`aboutIntroVariants`) for chat intro tone—keep each variant under ~150 words
3. Align `knowledge/candidate/candidate-profile.md` summary with the same facts for grounded Q&A
4. Add/update `data/projects.ts` entries (`published: true` to surface)
5. Update `data/experience.ts` for summaries and technology badges on the shared timeline.
6. Edit `data/tech.json` for stack categories
7. Smoke-test: nav presets + one tool per section in dev

- [ ] **R8** — [TBD] JSON schema or Vitest snapshot tests for data shape
- [ ] **R9** — [TBD] Script to validate broken image URLs / links

### Not in `data/`

- System prompts → `lib/ai/prompts/`
- Nav preset strings → `components/constants.ts` (should stay semantically aligned with tools)

## System boundaries

| In scope | Out of scope |
|----------|----------------|
| `data/*`, `components/projects.tsx` | Database, CMS, admin UI |
| Stays at app root `data/` (not under `features/`) | Generating copy via LLM at runtime except model narration |

## Invariants

- The browser loads `data/resume.ts`. Keep personal phone numbers and email addresses out of this module and the assistant’s candidate profile. Use the public social links for contact. The [profile tests](../../__tests__/features/ai-chat/public-profile.test.ts) check both sources.
- Use `resume.title` for the header, metadata and every About variant. Keep the candidate knowledge summary in sync.
- Load published projects from `data/projects.ts`. Keep the AI category aligned with each knowledge file. Code Atlas includes the AI tutor. Trellix is a web project.
- Store coming-soon previews separately in `data/portfolio-intro.ts` so they stay out of project routing and tool output.
- When changing `ExperienceEntry`, verify the `show_experience` output, `message.tsx` and shared `Experience` timeline.
- Keep images referenced by `Project.image` and `gallery`, including unpublished projects. Preview cards in `data/portfolio-intro.ts` also reference assets under `public/images/`.

## Acceptance criteria

- [x] All four tools return data consistent with files on disk
- [x] About narrative reflects resume companies/order
- [ ] R8–R9 when quality gates are prioritized

## Implementation prompt

Content-only PRs should run `pnpm dev` and trigger each tool once. No API route changes unless shapes change.
