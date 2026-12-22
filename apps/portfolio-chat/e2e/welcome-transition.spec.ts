import { expect, test, type Page } from "@playwright/test";
import type { UIMessage } from "ai";

async function mockChat(page: Page) {
  const requests: UIMessage[][] = [];
  await page.route("**/api/chat", async (route) => {
    const body = route.request().postDataJSON() as { messages: UIMessage[] };
    requests.push(body.messages);
    const count = requests.length;
    const parts = [
      { type: "start", messageId: `answer-${count}` },
      { type: "text-start", id: "answer" },
      { type: "text-delta", id: "answer", delta: `Response ${count}.` },
      { type: "text-end", id: "answer" },
      { type: "finish" },
    ];
    await route.fulfill({
      contentType: "text/event-stream",
      headers: { "x-vercel-ai-ui-message-stream": "v1" },
      body: parts.map((part) => `data: ${JSON.stringify(part)}\n\n`).join("") + "data: [DONE]\n\n",
    });
  });
  return requests;
}

async function expectLatestTurnAtTop(page: Page) {
  await expect.poll(() => page.getByTestId("chat-turn").last().evaluate((turn) => {
    const viewport = turn.closest('[role="log"]')!;
    return Math.round(turn.getBoundingClientRect().top - viewport.getBoundingClientRect().top);
  })).toBe(16);
}

test("welcome stays stable above later turns and never enters AI history", async ({ page }) => {
  const requests = await mockChat(page);
  await page.goto("/");
  const welcome = page.getByRole("region", { name: "Welcome", exact: true });
  await expect(welcome).toBeInViewport();
  await page.getByRole("button", { name: "Explore my work", exact: true }).click();
  await expect(page.getByText("Response 1.", { exact: true })).toBeVisible();
  await expectLatestTurnAtTop(page);
  await expect(welcome).toHaveCount(1);
  await expect(welcome).not.toBeInViewport();
  const introHeader = welcome.locator("header");
  const initialIntro = await introHeader.innerText();
  const identity = page.getByRole("banner");
  await expect(identity.getByText("Senior Software Engineer")).toBeInViewport();
  await expect(page.getByPlaceholder(/type a message/i)).toBeFocused();
  expect(requests[0]!.map((message) => message.role)).toEqual(["user"]);

  await expect(page.getByRole("button", { name: "Meet the person", exact: true })).toBeInViewport();
  await page.getByRole("button", { name: "Meet the person", exact: true }).click();
  await expect(page.getByText("Response 2.", { exact: true })).toBeVisible();
  await expect(page.getByTestId("chat-turn")).toHaveCount(2);
  await expectLatestTurnAtTop(page);
  await expect(introHeader).toHaveText(initialIntro, { useInnerText: true });
  await expect(identity.getByRole("heading", { name: "Eric Nichols" })).toBeInViewport();
  expect(requests[1]!.map((message) => message.role)).toEqual(["user", "assistant", "user"]);
});

for (const mode of ["keyboard", "reduced-motion"] as const) {
  test(`${mode} places a new turn without a lingering transform`, async ({ page }) => {
    await mockChat(page);
    if (mode === "reduced-motion") await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    const suggestion = page.getByRole("button", { name: "Explore my work", exact: true });
    if (mode === "keyboard") await suggestion.press("Enter");
    else await suggestion.click();
    await expect(page.getByText("Response 1.", { exact: true })).toBeVisible();
    await expectLatestTurnAtTop(page);
    expect(await page.getByRole("log").evaluate((viewport) =>
      getComputedStyle(viewport.firstElementChild!).transform
    )).toBe("none");
  });
}

test("phone users can scroll back to the intro without losing their conversation or draft", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await mockChat(page);
  await page.goto("/");
  const input = page.getByPlaceholder(/type a message/i);
  for (const [index, question] of ["First question", "Another question"].entries()) {
    await input.fill(question);
    await input.press("Enter");
    await expect(page.getByText(`Response ${index + 1}.`, { exact: true })).toBeVisible();
    await expectLatestTurnAtTop(page);
  }
  await input.fill("Unsent draft");
  await expect(page.getByRole("button", { name: "Reset chat" })).toHaveCount(0);
  await page.getByRole("log").evaluate((viewport) => { viewport.scrollTop = 0; });
  await expect(page.getByTestId("chat-turn")).toHaveCount(2);
  await expect(page.getByTestId("chat-welcome-message")).toBeInViewport();
  await expect(input).toHaveValue("Unsent draft");
  expect(await page.getByRole("log").evaluate((viewport) => viewport.scrollTop)).toBe(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
});

for (const width of [1280, 390]) {
  test.describe(`portfolio header at ${width}px`, () => {
    test.use({ viewport: { width, height: 844 }, hasTouch: width === 390 });

    test("sends each preset once, preserves drafts and highlights the active section", async ({ page }) => {
      const requests = await mockChat(page);
      await page.goto("/");
      const header = page.getByRole("banner");
      const nav = header.getByRole("navigation", { name: "Portfolio" });
      const input = page.getByPlaceholder(/type a message/i);
      await input.fill("My unsent question");
      const presets = [
        ["Projects", "Show projects"],
        ["About", "Tell me about yourself"],
        ["Experience", "Show my work experience"],
        ["Tech", "Tech stack"],
      ] as const;
      const current = nav.locator("[aria-current=true]");
      await expect(current).toHaveCount(0);
      for (const [i, [label, prompt]] of presets.entries()) {
        const button = nav.getByRole("button", { name: label, exact: true });
        if (width === 390) await button.tap();
        else await button.press("Enter");
        await expect(page.getByText(`Response ${i + 1}.`, { exact: true })).toBeVisible();
        expect(requests).toHaveLength(i + 1);
        const history = requests[i]!.filter((message) => message.role === "user");
        expect(history).toHaveLength(i + 1);
        expect(history.at(-1)?.parts).toContainEqual(expect.objectContaining({ type: "text", text: prompt }));
        await expect(current).toHaveText(label);
        await expect(input).toHaveValue("My unsent question");
        await expect(button).toBeInViewport({ ratio: 1 });
      }
      if (width === 1280) {
        await header.getByRole("button", { name: "Clear chat and start fresh" }).click();
        await expect(current).toHaveCount(0);
        await expect(input).toHaveValue("My unsent question");
      }
    });

    test("keyboard order follows the visible header rows", async ({ page }) => {
      await page.goto("/");
      const header = page.getByRole("banner");
      const nav = header.getByRole("navigation", { name: "Portfolio" });
      const start = width === 390
        ? header.getByRole("link").or(header.getByRole("button", { name: "Résumé" })).last()
        : header.getByRole("button", { name: "Clear chat and start fresh" });
      await start.focus();
      for (const label of ["Projects", "About", "Experience", "Tech"]) {
        await page.keyboard.press("Tab");
        await expect(nav.getByRole("button", { name: label })).toBeFocused();
      }
      await page.keyboard.press("Tab");
      if (width === 1280) await expect(header.getByRole("link", { name: "GitHub" })).toBeFocused();
      else await expect(header.locator(":focus")).toHaveCount(0);
    });
  });
}
