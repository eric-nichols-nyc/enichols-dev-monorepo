import { expect, test, type Locator } from "@playwright/test";
import { introduction } from "../data/portfolio-intro";
import projects from "../data/projects";
import { resume } from "../data/resume";

const prompts = [
  ["Explore my work", "Show me some projects"],
  ["Meet the person", "Tell me about yourself"],
  ["My experience", "What's your experience"],
] as const;

for (const [width, height] of [[1280, 900], [375, 812], [320, 700], [640, 450]] as const) {
  test(`portfolio is readable by scrolling alone at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    let requests = 0;
    await page.route("**/api/chat", (route) => {
      requests++;
      return route.abort();
    });
    await page.goto("/");
    const welcome = page.getByTestId("chat-welcome-message");
    const log = page.getByRole("log");
    const footer = page.locator("footer").filter({ has: page.getByPlaceholder(/type a message/i) });
    const pills = footer.getByRole("region", { name: "Ask me more" }).getByRole("button");
    await expect(pills.first()).toBeInViewport({ ratio: 1 });
    const initialFooter = await footer.boundingBox();
    const header = page.getByRole("banner");
    const name = header.getByRole("heading", { level: 1, name: resume.name });
    const title = header.getByText(resume.title, { exact: true });
    const mark = header.locator("span[aria-hidden=true]").filter({ hasText: /^en\.$/, visible: true });
    await expect(mark).toBeInViewport({ ratio: 1 });
    await expect(mark).toHaveCSS("font-weight", "900");
    const socials = header.getByRole("navigation", { name: "Social links" });
    await expect(socials.getByRole("link")).toHaveCount(2);
    await expect(socials.getByRole("link", { name: "GitHub" })).toBeVisible();
    await expect(socials.getByRole("link", { name: "LinkedIn" })).toBeVisible();
    await expect(header.getByRole("button", { name: /résumé/i })).toHaveCount(0);
    const portfolio = header.getByRole("navigation", { name: "Portfolio" });
    const buttons = portfolio.getByRole("button");
    await expect(buttons).toHaveText(["Projects", "About", "Experience", "Tech"]);
    for (const button of await buttons.all()) await expect(button).toBeInViewport({ ratio: 1 });
    await expect(page.locator("aside")).toHaveCount(0);
    await expect(page.getByRole("button", { name: "Open menu" })).toHaveCount(0);
    expect(await header.evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(true);
    const initialHeader = await header.boundingBox();
    expect(initialHeader?.height).toBe(width >= 768 ? 64 : 96);
    await expect(name).toBeInViewport({ ratio: 1 });
    await expect(title).toBeInViewport({ ratio: 1 });
    await expect(welcome.locator("header p")).toBeVisible();
    await expect(welcome.locator("header p")).toHaveText([introduction.summary]);
    const resumeButton = welcome.locator("header p + button");
    await expect(resumeButton).toBeVisible();
    await expect(resumeButton).toHaveText("View résumé ↗");
    await expect(resumeButton).toHaveAccessibleName("View résumé");
    await expect(resumeButton).toHaveCSS("border-top-width", "0px");
    await expect(resumeButton).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
    await expect(resumeButton).toBeDisabled();
    await expect(welcome.getByRole("heading", { level: 2 })).toHaveText([
      introduction.headline, "Projects", "Work experience",
    ]);
    await expect(welcome.getByRole("heading", { level: 3 })).toHaveText([
      ...projects.map((project) => project.title),
      "Technical Architecture & Spec Generator",
      "GitHub Portfolio & Repo Manager",
      "VoteMate",
      "Deep-Dive Product & Review Fact-Checker",
      ...resume.experience.map((role) => `${role.title} • ${role.company}`),
    ]);
    const grid = welcome.getByRole("region", { name: "Projects" });
    const tutor = grid.getByText(/AI tutor that gives hints/);
    await tutor.scrollIntoViewIfNeeded();
    await expect(tutor).toBeInViewport();
    await expect(grid.locator('[data-slot="badge"], video')).toHaveCount(0);
    expect(await tutor.evaluate((el) => el.scrollHeight <= el.clientHeight)).toBe(true);
    const timeline = welcome.getByRole("region", { name: "Work experience" });
    const voteMate = timeline.getByRole("listitem").filter({ hasText: "VoteMate" });
    await expect(voteMate).toContainText("AI chatbot");
    await expect(voteMate.locator('[data-slot="badge"]')).toHaveText(["React", "TypeScript", "Playwright", "GitHub Actions"]);
    await expect(timeline.getByRole("list")).toHaveCount(1);
    expect(await timeline.evaluate((section) =>
      Array.from(section.querySelectorAll("*")).some((el) =>
        el.scrollHeight > el.clientHeight && /auto|scroll/.test(getComputedStyle(el).overflowY)
      )
    )).toBe(false);
    for (const role of resume.experience) {
      const entry = timeline.getByRole("listitem").filter({ hasText: role.company });
      const dates = entry.getByText(role.dates.replace(" - ", " – "));
      await dates.scrollIntoViewIfNeeded();
      await expect(dates).toBeInViewport();
      await expect(entry).toContainText(role.title);
    }
    await log.evaluate((el) => { el.scrollTop = el.scrollHeight; });
    expect(await header.boundingBox()).toEqual(initialHeader);
    await expect(name).toBeInViewport({ ratio: 1 });
    await expect(title).toBeInViewport({ ratio: 1 });
    expect(await footer.boundingBox()).toEqual(initialFooter);
    await expect(welcome.getByRole("region", { name: "Ask me more" })).toHaveCount(0);
    await expect(pills).toHaveText(prompts.map(([label]) => label));
    await expect(pills.last()).toBeInViewport({ ratio: 1 });
    const rows = await pills.evaluateAll((buttons) =>
      new Set(buttons.map((button) => button.getBoundingClientRect().top)).size
    );
    expect(rows).toBe(1);
    expect(await log.evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(true);
    const position = await log.evaluate((el) => el.scrollTop);
    await page.setViewportSize({ width, height: height - 80 });
    await expect(pills.last()).toBeInViewport({ ratio: 1 });
    expect(await log.evaluate((el) => el.scrollTop)).toBe(position);
    expect(requests).toBe(0);
    await expect(page.getByRole("button", { name: "Reset chat" })).toHaveCount(0);
    await expect(header.getByRole("button", { name: "Clear chat and start fresh" })).toHaveCount(0);
    await mark.click();
    expect(await log.evaluate((el) => el.scrollTop)).toBe(position);
    expect(requests).toBe(0);
  });
}

async function timelineLayout(section: Locator) {
  return section.evaluate((node: HTMLElement) => ({
    text: node.innerText,
    width: node.clientWidth,
    height: node.clientHeight,
    entries: Array.from(node.querySelectorAll("li"), (entry) => ({
      height: entry.clientHeight,
      direction: getComputedStyle(entry).flexDirection,
      badges: entry.querySelectorAll('[data-slot="badge"]').length,
    })),
  }));
}

for (const [action, width] of [
  ["My experience", 375],
  ["My experience", 1280],
  ["Experience", 1280],
] as const) {
  test(`${action} matches the inline timeline at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 812 });
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    const timeline = page.getByRole("region", { name: "Work experience", exact: true });
    const initial = await timelineLayout(timeline);
    await page.getByRole("button", { name: action, exact: true }).click();
    const turn = page.getByTestId("chat-turn").last();
    const result = turn.getByRole("region", { name: "Work experience", exact: true });
    await expect(result).toBeInViewport();
    await expect(timeline).toHaveCount(2);
    await expect(page.getByRole("dialog")).toHaveCount(0);
    await expect(timeline.getByRole("button", { name: /expand|details/i })).toHaveCount(0);
    expect(await timelineLayout(result)).toEqual(initial);
    await expect(turn).not.toContainText("Click the expand button");
  });
}

test("keyboard project details preserve focus, draft and reading position", async ({ page }) => {
  await page.goto("/");
  const input = page.getByPlaceholder(/type a message/i);
  await input.fill("Unsent question");
  const welcome = page.getByTestId("chat-welcome-message");
  const trigger = welcome.getByRole("button", { name: "Code Atlas" });
  const log = page.getByRole("log");
  await trigger.focus();
  const before = await log.evaluate((el) => el.scrollTop);
  await trigger.press("Enter");
  await expect(page.getByRole("dialog", { name: "Code Atlas details" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();
  await expect(input).toHaveValue("Unsent question");
  expect(await log.evaluate((el) => el.scrollTop)).toBe(before);
  await expect(page.getByTestId("chat-turn")).toHaveCount(0);
});

test("portfolio intro cards open details from the thumbnail without external links", async ({ page }) => {
  let requests = 0;
  await page.route("**/api/chat", (route) => {
    requests++;
    return route.abort();
  });
  await page.goto("/");
  const welcome = page.getByTestId("chat-welcome-message");
  for (const project of projects) {
    const card = welcome.getByRole("article").filter({ hasText: project.title });
    await expect(card.getByRole("link")).toHaveCount(0);
    await expect(card.getByRole("button")).toHaveCount(1);
    const thumbnail = card.locator("img");
    await thumbnail.scrollIntoViewIfNeeded();
    const box = await thumbnail.boundingBox();
    expect(Math.abs(box!.height - box!.width * 9 / 16)).toBeLessThan(1);
    expect(box!.width).toBe(await card.evaluate((el) => el.clientWidth));
    const description = card.locator("p").first();
    expect(await description.evaluate((el) =>
      el.clientHeight <= 2 * parseFloat(getComputedStyle(el).lineHeight)
    )).toBe(true);
    // The expand icon shares the card's single keyboard and pointer target.
    await card.click({ position: { x: box!.width - 28, y: 28 } });
    const dialog = page.getByRole("dialog", { name: `${project.title} details` });
    await expect(dialog).toBeVisible();
    if (project.tech?.length) {
      await expect(dialog.getByRole("heading", { name: "Tech Stack" })).toBeVisible();
      await expect(dialog).toContainText(project.tech.join(" · "));
    }
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).toHaveCount(0);
  }
  expect(requests).toBe(0);
});

test("pills send their existing prompts once and remain disabled until ready", async ({ page }) => {
  const requests: string[] = [];
  const pills = page.getByRole("region", { name: "Ask me more" });
  let release: () => void;
  await page.route("**/api/chat", async (route) => {
    const { messages } = route.request().postDataJSON();
    requests.push(messages.at(-1).parts.at(-1).text);
    await new Promise<void>((resolve) => { release = resolve; });
    await route.fulfill({
      contentType: "text/event-stream",
      headers: { "x-vercel-ai-ui-message-stream": "v1" },
      body: 'data: {"type":"start","messageId":"answer-' + requests.length + '"}\n\ndata: {"type":"finish"}\n\ndata: [DONE]\n\n',
    });
  });
  await page.goto("/");
  for (const [index, [label, message]] of prompts.entries()) {
    const button = pills.getByRole("button", { name: label });
    await button.press("Enter");
    await expect.poll(() => requests.length).toBe(index + 1);
    await expect(pills.locator("button:disabled")).toHaveCount(prompts.length);
    expect(requests[index]).toBe(message);
    release!();
    await expect(button).toBeEnabled();
  }
});

test("the composer starts on one line, grows for a draft and shrinks again", async ({ page }) => {
  await page.goto("/");
  const input = page.getByPlaceholder(/type a message/i);
  const initialHeight = (await input.boundingBox())!.height;
  expect(initialHeight).toBeLessThanOrEqual(50);
  await input.fill("First line");
  await input.press("Shift+Enter");
  await input.pressSequentially("Second line");
  expect((await input.boundingBox())!.height).toBeGreaterThan(initialHeight);
  await input.fill("Long draft\n".repeat(20));
  expect((await input.boundingBox())!.height).toBeLessThanOrEqual(144);
  await input.clear();
  expect((await input.boundingBox())!.height).toBe(initialHeight);
});

test("the admin mobile menu contains focus only while open and restores it on dismissal", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/");
  const unlock = page.getByRole("link", { name: "Unlock admin" });
  test.skip(!(await unlock.count()), "Admin shortcut requires an enabled development server");
  await unlock.click();
  await expect(page).toHaveURL(/\/admin\/unlock/);
  const trigger = page.getByRole("button", { name: "Open menu" });
  const drawer = page.getByRole("dialog", { name: "Navigation menu" });
  await trigger.press("Enter");
  await expect(drawer).toBeVisible();
  await expect(drawer.getByRole("button", { name: "Close menu" })).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  await expect(drawer.getByRole("link").first()).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  await expect(drawer.locator(":focus")).toHaveCount(1);
  await page.keyboard.press("Escape");
  await expect(drawer).toHaveCount(0);
  await expect(trigger).toBeFocused();
  await trigger.click();
  await drawer.getByRole("button", { name: "Close menu" }).click();
  await expect(trigger).toBeFocused();
  await trigger.click();
  await page.setViewportSize({ width: 1024, height: 812 });
  await expect(drawer).toHaveCount(0);
  await expect(page.getByRole("navigation", { name: "Navigation" })).toBeVisible();
});

test("header icons show labels below them on hover and keyboard focus", async ({ page }) => {
  await page.goto("/");
  const header = page.getByRole("banner");
  const tooltip = page.getByRole("tooltip");
  for (const icon of [
    header.getByRole("link", { name: "GitHub" }),
    header.getByRole("link", { name: "LinkedIn" }),
    ...await header.getByRole("link", { name: /Unlock admin|New project/ }).all(),
  ]) {
    const label = await icon.getAttribute("aria-label");
    await icon.hover();
    await expect(tooltip).toHaveText(label!);
    const box = (await icon.boundingBox())!;
    await expect.poll(async () => (await tooltip.boundingBox())?.y).toBeGreaterThan(box.y + box.height);
    await page.mouse.move(box.x + box.width / 2, 2, { steps: 8 });
    await expect(tooltip).toHaveCount(0);
    await icon.focus();
    await expect(tooltip).toHaveText(label!);
    await page.keyboard.press("Escape");
    await expect(tooltip).toHaveCount(0);
    await expect(icon).toBeFocused();
  }
});
