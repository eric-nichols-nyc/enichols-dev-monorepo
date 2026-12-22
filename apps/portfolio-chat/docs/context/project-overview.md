# Project overview — Portfolio Chat

## What it is

**Portfolio Chat** is Eric Nichols' interactive portfolio: a Next.js app where visitors chat with an AI assistant that surfaces projects, experience, tech stack, and about content via streaming text and generative UI (tool results).

## Goals

- Showcase work and background through conversation, not only static sections
- Demonstrate modern React, Next.js App Router, and Vercel AI SDK patterns
- Keep content maintainable in TypeScript (`data/`) without a CMS

## Primary users

See [prd.md](../prd.md).

## Core user journeys

1. Open the main chat → scroll through the introduction, projects and work experience without sending a message
2. Ask or click suggestion → streamed reply
3. Request "show projects" (or similar) → tool renders `<Projects />` (etc.) in the thread
4. Open a project card → fullscreen details; expand contextual project questions to ask in place, then return to the same main conversation
5. Use the desktop `en.` wordmark → clear the conversation and keep the draft

## Success criteria

- Chat feels responsive (streaming text + tool UI without full page reload)
- Tool output matches `data/*` content
- Mobile layout usable (two-row header, inline timeline, project details)

## Out of scope (for agents unless spec says otherwise)

- Editing `packages/design-system` or `packages/ai`
- Other monorepo apps
