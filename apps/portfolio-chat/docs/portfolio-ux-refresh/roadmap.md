# Portfolio UX refresh

Help a recruiter identify Eric’s role and experience at a glance. Let an engineering manager open a project, inspect the decisions behind it and ask a follow-up. Both visitors should be able to find the essentials without typing.

This plan covers the original Portfolio Chat app. Keep the conversational interface. The [live tracker](../context/progress-tracker.md) records decisions and the next task. The [feature registry](../feature-specs/00-index.md) links to existing requirements. Update the relevant spec when a change is agreed.

## Delivery order

Each row is independently reviewable. Priorities and design options are proposals. Start with the welcome screen and defer detailed specs for later work.

| Order | Area | What to change or evaluate | How to check the result |
| --- | --- | --- | --- |
| 1 · P0 | [Landing page](../feature-specs/11-suggestion-prompt-cards.md) | Lead with Eric’s role and relevant experience. Compare two cards with three. Keep free-form chat visible. | A first-time visitor can identify Eric’s role and open work or experience without typing. Each preset sends one intended request. |
| 2 · P0 | [Sidebar](../feature-specs/03-sidebar-layout.md) | Once landing labels are settled, align shared destinations and decide which secondary links belong in navigation. | Matching links reach the same content. Keyboard users can open and close mobile navigation and return to the trigger. |
| 3 · P1 | Project discovery | Compare the current stacked previews with a wider layout. Show enough context to choose a project before opening it. | Visitors can compare two projects by purpose and technology. Available demo and source links work independently of opening details. |
| 4 · P1 | [Project details](../feature-specs/13-project-detail-overlay.md) | Review the existing fullscreen view and collapsed Q&A first. Make the problem, solution and technical decisions easy to scan. | Ask a project question, close details and verify that the main conversation, draft, scroll position and focus are preserved. |
| 5 · P1 | Work experience | Surface role, dates and a verified outcome for each position. Can proceed independently once typography is settled. | Visitors can find the latest role and describe one contribution without expanding a paragraph. Check every metric against portfolio data. |
| 6 · P2 | [Chat interactions](../feature-specs/02-chat-ui.md) | Review waiting feedback, reset discoverability and follow-up suggestions across the revised flows. Keep existing release flags unchanged during review. | Exercise a preset, typed question, interrupted stream, failed request and reset. Each state gives visitors a clear next action. |

## First design review

Use the same introduction and input in both mockups. Compare **My Work / My Experience** with the same pair plus **My Tech Stack**. Ask a reviewer to find evidence of React and TypeScript experience without typing. Record their first click and any backtracking. Keep two cards if skills are easy to find through work or navigation. Add the third if the shortcut resolves confusion.

## Checks for every change

- Review phone and desktop layouts, text contrast, zoom, keyboard order, visible focus and reduced motion. Check screen reader names and announcements for changed controls.
- Run relevant unit and browser tests. Record passed, failed and deferred checks separately in the tracker.
- Close with a cross-feature audit. From a fresh visit, find a project, ask a question, return to chat and open experience on phone and desktop. Repeat with keyboard navigation. Log unresolved issues against the owning feature.
