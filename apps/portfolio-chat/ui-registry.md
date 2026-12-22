# Portfolio Chat — UI registry

Updated 2026-12-21. This record covers the theme, brand, portfolio intro, navigation, suggestion pills, conversation transition, project cards, and focused details/Q&A. Other legacy component patterns have not yet been registered.

## Theme

Source: `app/styles.css`. The original app uses semantic Tailwind utilities with Portfolio Chat V2's token values.

| Property | Pattern |
| --- | --- |
| Page / card / raised surface | `--background: #10151d` / `--card: #171e28` / `--secondary: #1d2734` |
| Primary text | `--foreground: #f0f3f7` |
| Secondary / muted text | `--text-secondary: #b4bfd0` / `--muted-foreground: #9caabd` |
| Brand and focus | `--primary`, `--signal`, `--ring`: `#b1caff` |
| Filled control text | `--primary-foreground: #101c34` |
| Selection | `--accent: #23334c`, `--accent-foreground: #e8effc` |
| Border / input | `--border: #2b3646`, `--input: #34435a` |
| Sidebar | Card surface, foreground text, accent selection, standard border |
| Headings | Manrope via `font-heading` on h1 through h6 |
| Body typography | Geist via `font-sans`, 15px / 1.65, -0.15px tracking |
| Monospace | System monospace stack |

## Portfolio mark

File: `features/branding/components/portfolio-mark.tsx`.

| Property | Class / pattern |
| --- | --- |
| Background | 36px white circle using `bg-monogram` |
| Text | Blue EN in 15px extra-bold Manrope using `text-monogram-foreground` |
| Accessibility | Mark is decorative; surrounding button/link supplies its accessible name |
| Interaction | Desktop clear-chat button has a 44px target and visible ring focus; native keyboard activation |

The header and `GreetingButton` reuse this mark. No lightning icon, animated shine, or glow. Favicons reuse the V2 SVG artwork at the existing public icon URLs.

## Portfolio intro in Chat UI

[Messages](features/chat-ui/components/messages/index.tsx) renders [PortfolioIntro](features/chat-ui/components/portfolio-intro/portfolio-intro.tsx) directly above conversation turns. The Welcome region stays mounted and outside message history.

- `features/chat-ui/components/portfolio-intro/introduction.tsx` starts with the focus areas in 16px semibold blue type, growing to 18px on wider screens. The summary uses 16px type with 26px line height. The Projects heading uses 18px and Work experience uses 20px.
- `components/projects.tsx` renders the same grid in the portfolio intro and in chat replies. Use one column on phones and two from the small breakpoint. The 16:9 image fills the top of the card. Place the expand icon in its upper right and use one native button for the whole card. Use 16px gaps and 16px padding around text only. Pair the 16px semibold title (24px line height, balanced wrapping) with a 13px description with 20px line height and a two-line limit. Use wrapping secondary badges for technologies, matching Work experience. Give each Projects heading a unique ID. Keep live and GitHub links in project details.
- `components/experience.tsx` renders the same full-width timeline in the portfolio intro and in chat replies. Connected dots mark the date ranges. Each role and company share a heading, followed by a one-sentence contribution in 13px type with 20px line height, then technology badges. The timeline scrolls with the conversation and has no expand action.

## Sidebar navigation

File: `components/app-sidebar-shell.tsx`.

| Property | Class / pattern |
| --- | --- |
| Surface | `bg-sidebar` |
| Border | `border-sidebar-r`, 1px sidebar border |
| Inactive item | `bg-muted/30 text-muted-foreground`; muted/foreground hover |
| Active item | `bg-accent text-accent-foreground` |
| Radius and spacing | `rounded-lg`; desktop rail `px-1 py-2 gap-1`, drawer `px-3 py-2 gap-3` |

The 64px sticky header spans the desktop rail and chat. It pairs the monogram with Eric’s name and full title. Social links stay on the right. Phones put the menu button before the monogram. The shared Dialog keeps keyboard focus inside the open drawer and returns focus to the menu button on dismissal.

## Suggestion pills

`features/chat-ui/components/suggestions.tsx` shows three rounded outline buttons above the message field in the fixed main chat footer. Use one row on desktop and phones. Each pill has a visible label and keyboard focus. Hide the decorative icons at the narrowest widths. The 48px text area grows with the draft and has an inline submit button. The existing prompts send through the main composer handler and are disabled while busy.

## Welcome conversation transition

Files: `features/chat-ui/components/messages/use-chat-messages-scroll.ts`, `messages/constants.ts`, and `features/chat-ui/lib/turn-transition.ts`.

| Property | Pattern |
| --- | --- |
| Purpose | Spatial continuity from the welcome or an earlier turn into a new turn |
| Initial load | Portfolio and pills display immediately, with no entrance animation |
| Animated property | WAAPI `transform: translateY(...)` on the content column, returning to zero |
| Duration / curve | 240ms / `cubic-bezier(0.23, 1, 0.32, 1)` |
| Trigger | New user-turn key after pointer input; streaming chunks never restart it |
| Keyboard / reduced motion | Immediate scroll placement |
| Interruption | Manual input cancels and preserves the current visible position; newer turns retarget from there |
| Reset | Cancel motion and return to the welcome immediately |

The viewport owns scrolling and the content column owns the turn transform. Keep existing surface, type, border, and card feedback patterns. The welcome is UI only; focused details do not duplicate the main chat. Chrome tests cover placement, reduced motion, keyboard input and reset.

## Assistant status

[ThinkingMessage](features/chat-ui/components/thinking-message.tsx) uses the decorative 13px `SparklesIcon` from `lucide-react` in a 28px square. The adjacent Thinking or Thought label conveys the status.

## Chat reset button

File: `features/chat-ui/components/chat.tsx`.
Last updated: 2026-10-16.

| Property | Class / pattern |
| --- | --- |
| Primitive / surface | Shared `Button`, `variant="secondary"`, `size="icon"`; dark secondary background with `text-foreground` icon |
| Radius / shadow | `rounded-xl`, `shadow-none` |
| Accessible label | Icon-only; `aria-label="Reset chat"` and matching native hover title |
| Icon | Decorative `RotateCcwIcon` |
| Focus | `ring-2 ring-ring ring-offset-2 ring-offset-background` |
| Motion | Color-only 150ms transition; reduced-motion transitions off |

**Pattern notes:** Always visible at the right of the main chat's transparent top action row, outside message scrolling, with no divider beneath the row. On large screens this button sits in the right margin to leave more room for reading. Preserve its 44px minimum touch target. Clearing also stops the shared request and clears the local draft/detail selection. Project Q&A has its own local Clear questions action.

## Focused detail overlay and project questions

Files: `features/project-details/components/detail-overlay.tsx`, `project-detail.tsx`, and `project-questions.tsx`.
Last updated: 2026-10-16.

| Property | Class / pattern |
| --- | --- |
| Overlay primitive / surface | Shared `Dialog`, `DialogContent`, `DialogHeader`, `DialogTitle`, `DialogDescription`; theme `bg-background` |
| Header / spacing | `border-b border-border`, `px-4 py-3`; shared ghost Back to chat button |
| Q&A surface | `rounded-xl border border-border bg-card` |
| Q&A typography | `text-sm text-muted-foreground` supporting copy; `text-sm` message content |
| Q&A spacing | `p-4`, content `gap-4 px-4 pb-4`, question choices `gap-2` |
| Controls | Shared ghost/outline buttons, Collapsible trigger, PromptInput, Message/MessageContent/MessageResponse |
| Icons | Decorative message/back/chevron icons using component icon slots |
| Error | Generic readable message with `role="alert"`, `text-sm text-destructive` |
| Motion | No detail content entrance, expanding dimensions, or Q&A entrance animation |

**Pattern notes:** Present a focused detail view with one content scroll, accessible close/back controls, and focus restoration without moving the main chat. Place the initially collapsed project Q&A below the overview. Keep answers inline and project-specific; preserve the local session on collapse and discard/abort on close. Main conversation state remains independent. Unit and compiled CSS checks pass; visual/browser verification is deferred.
