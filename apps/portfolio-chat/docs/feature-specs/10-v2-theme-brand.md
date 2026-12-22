# Feature spec — V2 theme and brand alignment

**Implemented** · The portfolio intro uses the updated typography.

## Goal

Apply Portfolio Chat V2's navy surfaces, pale-blue accent and a lowercase `en.` wordmark to the original app on port 3018. Keep the portfolio intro readable on desktop and mobile.

## Requirements

- Use V2's existing semantic color values. Use Manrope for headings and Geist for body text and controls across the app. Keep code in system monospace. Map the original app's sidebar and signal tokens to the same palette.
- Use the lowercase `en.` wordmark in 29px Geist Black with a pale-blue period and transparent background in the sticky header and admin drawer. Keep the existing favicons.
- Keep the public header wordmark decorative and outside the tab order.
- Keep the brand and [portfolio intro](./14-portfolio-intro.md) free of animated borders and glow. The only planned exception is [Project Discovery 03b](./16-project-discovery.md#r4--expand-indicator), which permits one border shimmer on the expand indicator on hover or keyboard focus. Never animate the full card or wordmark. Use static feedback for reduced motion.
- Preserve chat, header navigation, the composer and project details.
- Use the headline and summary from `data/portfolio-intro.ts`.
- Consume shared UI packages without editing their source. Read the sibling app as the authorized visual reference only.

## Ownership and scope

`features/branding/components/portfolio-mark.tsx` owns the reusable mark. The header and `GreetingButton` use that mark. Chat UI owns `PortfolioIntro`. The root layout loads Manrope and Geist with `next/font/google` and `app/styles.css` applies the typography tokens. Favicons keep their existing public URLs. No API, content grounding, workspace config, or V2 source changes.

## Acceptance and verification

- [x] Original app displays the `en.` wordmark and V2 palette with Manrope headings and Geist body text.
- [x] The portfolio intro reads clearly without glow or continuously animated borders.
- [x] Local project browsing and mobile navigation work. Clicking the public wordmark leaves chat intact.
- [x] Typecheck/build results and visual checks are recorded; existing external blockers are identified without expanding scope.
- [x] Feature registry, context, progress, and UI patterns reflect the result.

## Verification — 2026-10-16

- Four existing browser checks pass: sidebar, suggestion, and typed project browsing with detail actions, plus mobile drawer navigation.
- Manual desktop/mobile checks confirm the new wordmark, readable unboxed greeting, and no horizontal overflow at 390px. Enter on the desktop brand resets chat to the greeting.
- Browser-computed values confirm page `#10151d`, primary `#b1caff`, and the system sans font stack after the dev-server stylesheet refresh.
- Typecheck and production build are blocked by the existing unresolved `radix-ui` import in the shared design system's `label.tsx`, consumed by the admin project form. No shared package source was edited.
- The old Google font fetch dependency is removed from the app layout. No API, model, or content grounding changes were needed.

## Design review

| Before | After | Why |
| --- | --- | --- |
| Gold accent and Geist font imports | V2 navy/pale-blue tokens and system font stack | Consistent visual identity across both versions |
| Lightning inside animated circular shine | Static `en.` wordmark with blue dot | Match V2 branding and remove decorative glow |
| Centered greeting in an animated card | Open left-aligned heading and body | Clearer hierarchy and easier reading |
| Résumé shorthand and outdated suggestion-pill references | Four welcoming intros with a bold heading and blue second line | Match the more personal tone of the user's V2 reference |

### Greeting and reset refinement — 2026-10-16

Refreshed all greeting copy while preserving random selection; added the pale-blue accent line. The reset row has no separate background or lower divider, and its icon uses the white foreground on a dark secondary button. Desktop and 390px browser review passes, including heading wrapping, no horizontal overflow, and keyboard reset clearing the draft. Typecheck retains only the existing shared `radix-ui` dependency error.
