# Feature spec — Sticky header navigation

**Implemented · Verified locally**

Use the former sidebar presets for this version. Each label looks like a text link and acts as a button that sends a message in the existing conversation.

## Goal

Replace the public portfolio’s desktop sidebar and mobile drawer with **Projects · About · Experience · Tech** in the sticky header. Visitors should see where they can go while reading Eric’s work or scrolling through a conversation.

## User story

As a recruiter scanning projects, I want to find Experience without opening a menu. As an engineering manager reading a chat response, I want to see where to explore Eric’s technical skills.

## Layout

On wide screens, keep the existing 64px header. Place the four text links between Eric’s identity and the social icons. Below 768px, place the four actions on a second row in the same order. The header measures 96px across both rows.

```text
Desktop
┌────────────────────────────────────────────────────────────────────────────────┐
│ en.  Eric Nichols         Projects   About   Experience   Tech          ◇ ◇  ▤ │
│      Senior Software Engineer                                                  │
└────────────────────────────────────────────────────────────────────────────────┘

Phone
┌────────────────────────────────────────┐
│ en.  Eric Nichols               ◇ ◇  ▤ │
│      Senior Software Engineer          │
│ Projects    About    Experience   Tech │
└────────────────────────────────────────┘
```

The diamonds represent GitHub and LinkedIn. The document icon represents Résumé. The desktop `en.` wordmark clears the conversation and preserves the draft. The phone mark is decorative. Omit the standalone reset button on all screens. Use medium-weight Geist text for navigation, with a subtle hover underline and a visible keyboard focus ring. Keep Eric’s name visually prominent. The footer pills remain distinct chat prompts.

## Requirements

- [x] R1 — On `/`, remove the desktop rail, its reserved width, the menu trigger and the mobile drawer. Center the existing chat column in the full viewport at its current maximum width.
- [x] R2 — Keep the `en.` wordmark, Eric Nichols, Senior Software Engineer and all four labels visible while the main chat scrolls. Preserve the desktop brand reset and access to social profiles.
- [x] R3 — Group the four items in one navigation landmark named “Portfolio”, separate from “Social links”. Keep keyboard order aligned with the visual layout. Use buttons for chat actions and links for external profiles and admin routes.
- [x] R4 — Preserve the conversation and unsent draft when navigating. Keep the current footer, project detail overlay and its focus handling intact.
- [x] R5 — Keep the upper-right controls icon-only. Give each an accessible name and a matching tooltip below the icon on hover or keyboard focus. Escape dismisses the tooltip. The Résumé button remains focusable for its tooltip and unavailable for activation until the viewer is ready.

## Navigation behavior

Reuse the [existing presets](../../components/constants.ts). Each activation sends one message. A new selection can interrupt an in-progress reply just like a typed question.

| Label | Message sent to chat |
| --- | --- |
| Projects | Show projects |
| About | Tell me about yourself |
| Experience | Show my work experience |
| Tech | Tech stack |

Highlight the latest recognized section from chat history, including requests sent through the composer and footer. Clearing the conversation clears the highlight. Scrolling alone never sends a prompt or changes the selection.

The conditional admin shortcut follows the Résumé icon on the top row at all sizes. Keep the existing accessible label, route and access checks.

## Future résumé viewer

The upper-right Résumé button is present. Enable it when the separate React PDF viewer overlay is available. Place the download action inside that viewer.

## System boundaries

| Area | Scope |
| --- | --- |
| Routes | Change the public chat layout on `/` only. Keep the existing `/admin/*` shell and access rules working. |
| API | The four chat actions use the main provider and existing `POST /api/chat`. Showing the header and the disabled Résumé button requires no chat request. |
| Out of scope | Rewriting portfolio content, changing footer prompts, redesigning admin navigation or changing the AI tools. |

## File structure and responsibilities

| File | Responsibility |
| --- | --- |
| [app/page.tsx](../../app/page.tsx) | Keep the chat provider mounted around the public layout. |
| [`features/chat-ui/components/portfolio-header.tsx`](../../features/chat-ui/components/portfolio-header.tsx) | Compose the identity, navigation and social controls for the public chat. |
| [components/app-sidebar-shell.tsx](../../components/app-sidebar-shell.tsx) | Preserve the shell used by admin routes when separating the public header. |
| [hooks/use-active-nav-section.ts](../../hooks/use-active-nav-section.ts) | Derive the active item from chat history. |

## Acceptance criteria

- [x] On desktop, at 390px and 320px wide, and at the 640 × 450 viewport equivalent of 200% zoom on a 1280 × 900 display, all four labels remain readable in order without opening a menu, clipping text or scrolling horizontally.
- [x] Scroll from the intro into a long conversation. The header stays visible, the first content is unobscured and the composer remains reachable.
- [x] Tab through each item once with visible focus. No hidden drawer controls receive focus. Verify every approved destination by keyboard and touch.
- [x] Verify the desktop reset, social profiles, conditional admin access and return from project details. Confirm the draft survives navigation.
- [x] Hover over each upper-right icon and focus it with the keyboard. Check the label appears below the icon and Escape dismisses it without moving focus.
- [x] Update browser checks for the public header, run `pnpm typecheck` and `pnpm build`, and update the tracker and feature registry on delivery.

## Related specs

This replaces the public navigation in [03](./03-sidebar-layout.md) and [09](./09-sidebar-nav-visibility.md). Keep the [chat provider](./04-chat-context.md) and [portfolio intro](./14-portfolio-intro.md) mounted while navigating.
