# Portfolio UX refresh

Help a recruiter identify Eric’s role, scan his projects, and review his work history by scrolling. Give an engineering manager a concrete example of an AI feature Eric built and the skills he used. Project details and chat are available for follow-up questions.

This plan covers the original Portfolio Chat app. Keep the conversational interface. The [live tracker](../context/progress-tracker.md) records decisions and the next task. The [feature registry](../feature-specs/00-index.md) links to existing requirements. Update the relevant spec when a change is agreed.

## Delivery order

Each row is independently reviewable. Priorities and design options are proposals. Start with the welcome screen and defer detailed specs for later work.

| Order | Area | What to change or evaluate | How to check the result |
| --- | --- | --- | --- |
| 1 · P0 | [Chat UI](../feature-specs/02-chat-ui.md) · [Portfolio intro](../feature-specs/14-portfolio-intro.md) | Show introduction, projects, then work experience. Keep the three chat prompts in the fixed footer above a compact text area. | A visitor can identify Eric’s role, find an AI contribution, and scan recent positions using only scrolling. |
| 2 · P0 | [Sticky header navigation](../feature-specs/15-sticky-header-navigation.md) | Keep Projects, About, Experience and Tech visible in the sticky header. Each action sends its original preset to the main chat. | All four labels are visible and keyboard accessible on desktop and phone while the chat scrolls. |
| 3 · P1 | [Project Discovery](../feature-specs/16-project-discovery.md) | Keep the responsive grid. Simplify the cards, clarify how to open details and add optional hover videos in three stages. | Visitors can compare projects by purpose and contribution, then open details for technologies and links without asking the assistant. |
| 4 · P1 | [Project details](../feature-specs/13-project-detail-overlay.md) | Review the existing fullscreen view and collapsed Q&A first. Make the problem, solution and technical decisions easy to scan. | Ask a project question, close details and verify that the main conversation, draft, scroll position and focus are preserved. |
| 5 · P1 | Work experience | Surface role, dates and a verified outcome for each position. Can proceed independently once typography is settled. | Visitors can find the latest role and describe one contribution without expanding a paragraph. Check every metric against portfolio data. |
| 6 · P2 | [Chat interactions](../feature-specs/02-chat-ui.md) | Review waiting feedback, reset discoverability and follow-up suggestions across the revised flows. Keep existing release flags unchanged during review. | Exercise a preset, typed question, interrupted stream, failed request and reset. Each state gives visitors a clear next action. |

## First design review

Review the page on desktop and phone. Ask a recruiter to find Eric’s latest role and a project. Ask an engineering manager to explain what Eric built with AI and how someone uses it. Observe where each person pauses or needs a click to continue. Then evaluate whether the three suggestion pills in the footer help visitors ask a useful follow-up.

## Checks for every change

- Review phone and desktop layouts, text contrast, zoom, keyboard order, visible focus and reduced motion. Check screen reader names and announcements for changed controls.
- Run relevant unit and browser tests. Record passed, failed and deferred checks separately in the tracker.
- Close with a cross-feature audit. From a fresh visit, find a project, ask a question, return to chat and open experience on phone and desktop. Repeat with keyboard navigation. Log unresolved issues against the owning feature.
