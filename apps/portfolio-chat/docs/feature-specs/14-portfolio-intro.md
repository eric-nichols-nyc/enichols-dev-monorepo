# Chat UI subfeature — Portfolio intro

**Parent feature** [Chat UI](./02-chat-ui.md)

**Status** Implemented · [UX roadmap](../portfolio-ux-refresh/roadmap.md) · [Progress tracker](../context/progress-tracker.md)

## Goal

A visitor who only scrolls can tell who Eric Nichols is, what he built, and where he worked. The main chat opens with Eric’s introduction, followed by projects and then work experience. Chat stays available for questions that come up while reading.

## User stories

- **Recruiter** — I want to scan Eric’s role, work samples, and recent positions in one pass so I can decide whether to reach out.
- **Engineering manager hiring for AI work** — I want to see what Eric personally implemented, how it helped a user, and which skills he applied so I can choose a topic for a technical interview.

## Content and reading order

### 1. Introduction

Keep Eric’s name as the page heading and his role directly beneath it in the sticky header, beside the `en.` wordmark. Begin the scrolling introduction with a bold Manrope headline that fades from white to blue. Balance the lines on phones and keep the first-person summary at 16px.

> # Eric Nichols
> Senior Software Engineer

> ## Frontend architecture & AI applications
>
> I've spent 12 years building accessible web applications, from an enterprise platform serving 5,000+ marketers at IBM to AI-powered learning tools for developers.

Place **View résumé ↗** directly below the summary, before Projects. Align it with the paragraph and use plain text with no border or background. Keep it disabled until the React PDF viewer is available. The viewer will offer the download action.

### 2. Projects

Temporarily follow the published projects with four noninteractive “Coming soon” cards in both the portfolio intro and chat replies. Keep the preview titles and image paths or icon keys in [projectPreviews](../../data/portfolio-intro.ts), separate from the published project catalog.

Show the published projects in portfolio order. Each preview should answer three questions before anyone opens it. What does the product do? What did Eric build? Which technologies did he use? Use a full-bleed 16:9 thumbnail flush with the top and sides of the card. Overlay the expand icon in the top right. Use 16px between cards and 16px padding around the text only. Use an 18px Projects heading. Set the card title in 16px semibold with balanced wrapping, the description in 13px with a 20px line height and a two-line limit, and each technology in a pill matching Work experience. Let the description use the available width before wrapping. The whole card opens project details. Omit live and GitHub links from these previews.

| Project | Example of visible copy | Selected technologies |
| --- | --- | --- |
| Trellix | I built a drag-and-drop task board and its REST API. | React, TypeScript, Node.js, MongoDB |
| Code Atlas | I integrated an AI tutor that gives hints as you code. | Next.js, TypeScript, NestJS |

Make the AI contribution explicit in the visible summary and the [Code Atlas Overview](../../knowledge/projects/codedrill.md#overview) used in AI answers. A visitor should be able to explain the tutor’s purpose and Eric’s role without opening Code Atlas or asking the assistant.

### 3. Work experience

The portfolio intro, “My experience” pill and header Experience action use the same [Experience component](../../components/experience.tsx) and entries. Show the full timeline at the width of the reading column, with no inner scroll area. Connect the date markers with a vertical line from the first dot to the last. Place dates beside the entry on desktop and above it on phones. Show roles in reverse chronological order with a title, company, concise contribution and technology badges. Use a verified outcome where one exists.

**Example entry**

> Jun 2025 – Present<br>
> **Senior Front-end Developer • VoteMate**
>
> I led front-end development and built the candidate-matching chatbot. I set up Playwright to test address entry, candidate results, and chat on every pull request.
>
> React · TypeScript · Playwright · GitHub Actions

The [shared copy](../../data/portfolio-intro.ts) keeps project summaries short. The [portfolio data](./07-portfolio-data.md) supplies the project order, role titles and dates.

## Interaction requirements

- [x] R1 — Render all three sections on the first visit to `/` from local data. Browsing requires no header selection, chat request, expansion, or model response.
- [x] R2 — Use a single vertical reading path on phone and desktop. Keep the introduction, project summaries, and role summaries readable without nested scrolling, horizontal swiping, or text hidden behind the composer.
- [x] R3 — Remove the [four welcome cards](./11-suggestion-prompt-cards.md). Keep the free-form chat input available throughout the page.
- [x] R4 — A project can open the existing [detail view](./13-project-detail-overlay.md) directly. Closing it restores focus, reading position, and any unsent chat draft. The thumbnail and expand icon share the same action and keyboard focus target.
- [x] R5 — Keep the portfolio intro above real conversation turns and outside message history. Preserve [turn placement](./12-chat-welcome-transition.md) and allow visitors to scroll back to the introduction.
- [x] R6 — Use one page heading, section headings for Projects and Work experience, and descriptive headings for the entries. Preserve visible keyboard focus, logical tab order, contrast, zoom support, and reduced-motion behavior.

## Suggestion pills

Keep three suggestion pills in the fixed main chat footer, above the text area. Use one row on desktop and phones. Label the group “Ask me more” for screen readers. **Explore my work**, **Meet the person**, and **My experience** send their existing prompts through the chat handler. Each action sends once and focuses the composer. Disable all three while the assistant is busy. The pills remain visible as the portfolio and chat scroll. The text area starts at one line (48px) with the send button alongside it. Longer drafts expand up to 144px or 25% of the viewport height, whichever is smaller, then scroll internally.

## System boundaries and components

The portfolio intro is the welcome view of the main chat at `/`. [Messages](../../features/chat-ui/components/messages/index.tsx) renders [PortfolioIntro](../../features/chat-ui/components/portfolio-intro/portfolio-intro.tsx) directly above the conversation turns. Its root section provides the accessible “Welcome” region and the `chat-welcome-message` test ID. The parent `Chat` owns the footer, draft and project selection.

| Component | Responsibility | Source |
| --- | --- | --- |
| `PortfolioIntro` | Group the introduction, projects and experience in one full-width section and forward project selection to `Chat`. | Existing chat layout and selection handler |
| `PortfolioHeader` | Keep Eric’s name and title visible while scrolling. | [Public name and professional title](../../data/resume.ts) |
| `Introduction` | Show the headline and summary. | [Portfolio intro copy](../../data/portfolio-intro.ts) |
| `Projects` | Show the same grid for the portfolio intro, “Explore my work”, header and typed project requests. | [Published projects](../../data/projects.ts) and [card summaries](../../data/portfolio-intro.ts) |
| `Experience` | Render the same connected timeline in the welcome and chat. | [Shared entries](../../data/experience.ts) with [resume roles and dates](../../data/resume.ts) |

Use the existing theme and shared primitives. Keep approved copy in app data. If a new entry lacks a summary, use the project description or first resume highlight and existing technologies.

**API** — No new endpoint. The existing `POST /api/chat` handles explicit questions and chat prompts only. Do not send the portfolio intro as synthetic messages or trigger portfolio tools on page load.

**Out of scope** — Header navigation, new project detail layouts, changes to model behavior, and a separate skills section. The introduction, project summaries, and roles should demonstrate skills in context.

## Acceptance criteria

- [ ] On desktop and phone, a recruiter can name Eric’s role, identify a project, and find his most recent employer and dates by scrolling alone.
- [ ] An engineering manager can describe one AI feature, Eric’s contribution, its benefit to the user, and two relevant technologies without clicking or typing.
- [x] With `/api/chat` blocked, the introduction, all published projects, and all roles remain readable in order. A fresh visit and scrolling issue zero chat requests.
- [x] The large welcome cards are absent. Unpublished projects stay hidden. The last role remains readable above the composer at phone width and at 200% zoom.
- [x] Keyboard users can open and close a project and resume reading at the same position. The first chat request contains only genuine conversation history. Reset returns to the top.
- [x] Verify each action, wrapping, and keyboard behavior separately. The scroll-only checks above must pass without using them.

## Verification

[Portfolio intro checks](../../e2e/portfolio-intro.spec.ts) cover desktop, phone and a 640 × 450 viewport equivalent to a 1280 × 900 window at 200% zoom. They exercise browsing with chat blocked, full-width project thumbnails, focus and draft restoration, viewport resizing, wordmark behavior, footer placement, multiline input and all three prompts. Project navigation tests scope chat results to real turns. The phone overlay test opens a project directly from the portfolio intro.

The two audience tasks above remain useful for a review with recruiters and engineering managers.
