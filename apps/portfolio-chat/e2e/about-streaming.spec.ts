import { expect, test } from "@playwright/test";

const TYPE_MESSAGE_REGEX = /type a message/i;
const ABOUT_COPY_REGEX = /I'm Eric Nichols/i;

test("streams about copy without duplicate about card", async ({ page }) => {
  await page.goto("/");

  const input = page.getByPlaceholder(TYPE_MESSAGE_REGEX);
  await input.fill("Tell me about yourself");
  const response = page.waitForResponse("**/api/chat");
  await input.press("Enter");

  const turn = page.getByTestId("chat-turn").last();
  const intro = turn.getByText(ABOUT_COPY_REGEX);
  await expect(intro).toBeVisible({
    timeout: 20_000,
  });

  // A duplicate card can arrive after the first text delta.
  await (await response).finished();
  await expect(intro).toHaveCount(1);
  await expect(intro).toContainText("Senior Software Engineer");
  await expect(turn.getByRole("heading", { name: "About", exact: true })).toHaveCount(0);
});
