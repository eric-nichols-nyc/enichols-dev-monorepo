# Feature spec — Sidebar & layout

**Admin routes only · Public navigation superseded by [spec 15](./15-sticky-header-navigation.md)**

The admin layout keeps the desktop rail and mobile drawer in [AppSidebarShell](../../components/app-sidebar-shell.tsx). Its four portfolio links return to `/`. The conditional admin link uses the existing server-side access checks.

The original public layout requirements below are historical. The chat now renders its own header and sends presets directly.

## Goal

Provide the app shell: desktop icon-rail sidebar, mobile drawer, header social links, and main chat column—wired to chat actions (nav presets, clear session).

## User story

As a visitor, I want quick section prompts from the sidebar and social links in the header, on desktop and mobile, without losing my place in the chat.

## Requirements

### Layout shell

- [x] **R1** — The full-height grid in `app-sidebar-shell.tsx` places the header above the sidebar and main column.
- [x] **R2** — Keep the name and role visible above the scrolling chat. The sticky header has a 36px row with 14px vertical and 20px horizontal padding (64px total height). Below 360px, use 8px horizontal padding.
- [x] **R3** — Page wiring: `app/page.tsx` wraps `PortfolioChatProvider` → `CollapsibleSidebarLayout`

### Desktop sidebar (`md:flex`)

- [x] **R4** — Fixed rail width `5.5rem` (`SIDEBAR_WIDTH` in `constants.ts`); no expand/collapse toggle
- [x] **R5** — Nav items show icon with label text stacked below
- [x] **R6** — The desktop rail begins below the header. The mobile drawer retains its own brand row.
- [x] **R7** — Nav list from `NAV_ITEMS` — each item sends a preset via `sendMessage({ text: message, files: [] })`

| id | Label | Preset message |
|----|-------|----------------|
| projects | Projects | "Show projects" |
| about | About | "About Me" |
| experience | Experience | "Show my work experience" |
| tech | Tech | "Tech stack" |

- [x] **R8** — Projects shows the same cards as the portfolio intro and “Explore my work”. The list uses local data and each card opens details with project links.

- [x] **R9** — `nav` with `aria-label="Navigation"`

### Mobile (`md:hidden`)

- [x] **R10** — The header menu button opens a `w-64` drawer using the shared Dialog. Closed drawer controls stay out of the tab order.
- [x] **R11** — Focus stays inside the open drawer. Escape, the backdrop and Close menu dismiss it and restore focus to Open menu.
- [x] **R12** — Choosing a destination closes the drawer. Switching to the desktop layout also dismisses it.

### Brand & clear chat

- [x] **R13** — The desktop header uses `SidebarBrand` for the monogram. Clicking it or using the keyboard clears the conversation.
- [x] **R14** — `aria-label="Clear chat and start fresh"`
- [x] **R15** — Mobile drawer header uses the shared `PortfolioMark` via `GreetingButton` + "Eric Nichols" (clear via brand only in the desktop header)

### Header social links

- [x] **R16** — `socialLinks` in `constants.ts`: GitHub and LinkedIn — external `Link` with `rel="noopener noreferrer"`, `target="_blank"`, `aria-label`
- [x] **R17** — Same URLs as about tool social links in `lib/ai/tools/about.ts` (keep in sync when changing)

### Dependencies

- [x] **R18** — Uses `usePortfolioChat()` for `sendMessage` and `clearMessages` (see 04-chat-context)

### Not yet implemented

- [ ] **R19** — Migrate to `features/sidebar-layout/`
- [x] **R20** — Active nav state / highlight for current section ([09-sidebar-nav-visibility.md](./09-sidebar-nav-visibility.md) P3)

## System boundaries

| In scope | Out of scope |
|----------|----------------|
| `collapsible-sidebar-layout.tsx`, `sidebar-brand.tsx`, `greeting-button.tsx`, `constants.ts` (nav/social) | Message rendering, artifact panel, API |
| Target: `features/sidebar-layout/` | `packages/design-system` edits |

## File structure

```
components/
  collapsible-sidebar-layout.tsx   # Shell
  sidebar-brand.tsx
  greeting-button.tsx              # Shared brand control
  constants.ts                     # NAV_ITEMS, widths, socialLinks
app/page.tsx                       # Provider + layout mount
```

## Acceptance criteria

- [x] Desktop rail shows icon + label stacked; nav sends correct presets
- [x] [Mobile keyboard tests](../../e2e/portfolio-intro.spec.ts) check tab order, focus containment, dismissal, focus restoration and resizing to desktop.
- [x] Brand control clears chat session
- [x] Social links open correct external profiles
- [ ] R19 when migration scheduled

## Implementation prompt

Changing nav presets requires updating `NAV_ITEMS` and verifying model tool routing in `06-ai-chat` / system prompt still matches user expectations.
