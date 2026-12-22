import { expect, test, type Locator } from "@playwright/test";
import projects from "../data/projects";

const expandIndicator = '[data-slot="project-expand"]';

test("the project grid and composer widen together on large screens", async ({ page }) => {
  await page.goto("/");
  const grid = page.getByRole("region", { name: "Projects", exact: true });
  const composer = page.locator("footer form").filter({ has: page.getByPlaceholder(/type a message/i) });

  for (const [width, maxWidth, cardWidth] of [
    [1279, 720, 336],
    [1280, 820, 386],
    [1920, 820, 386],
  ] as const) {
    await page.setViewportSize({ width, height: 900 });
    await expect(composer).toHaveCSS("width", `${maxWidth}px`);
    await expect(grid.getByRole("article").first()).toHaveCSS("width", `${cardWidth}px`);
  }
});

function projectLayout(section: Locator) {
  return section.evaluate((node: HTMLElement) => ({
    text: node.innerText,
    width: node.clientWidth,
    height: node.clientHeight,
    cards: Array.from(node.querySelectorAll("article"), (card) => ({
      width: card.offsetWidth,
      height: card.offsetHeight,
      image: card.querySelector("img")?.getAttribute("src"),
      thumbnailHeight: card.querySelector("img")?.offsetHeight,
    })),
  }));
}

for (const [entry, width] of [
  ["header", 1280], ["suggestion", 1280], ["typed", 1280],
  ["header", 390], ["suggestion", 375],
] as const) {
  test(`${entry} matches the project cards in the portfolio intro at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    const sections = page.getByRole("region", { name: "Projects", exact: true });
    const initial = await projectLayout(sections);
    const response = page.waitForResponse("**/api/chat");
    if (entry === "header") {
      await page.getByRole("navigation", { name: "Portfolio" })
        .getByRole("button", { name: "Projects", exact: true }).click();
    } else if (entry === "suggestion") {
      await page.getByRole("button", { name: "Explore my work", exact: true }).click();
    } else {
      const input = page.getByPlaceholder(/type a message/i);
      await input.fill("Show projects");
      await input.press("Enter");
    }

    const result = page.getByTestId("chat-turn").last().getByRole("region", { name: "Projects", exact: true });
    await expect(result).toBeInViewport();
    await expect(sections).toHaveCount(2);
    const cards = result.getByRole("article");
    await expect(cards).toHaveCount(projects.length + 4);
    const placeholders = cards.filter({ hasText: "Coming soon" });
    await expect(placeholders.getByRole("heading")).toHaveText([
      "Technical Architecture & Spec Generator",
      "GitHub Portfolio & Repo Manager",
      "VoteMate",
      "Deep-Dive Product & Review Fact-Checker",
    ]);
    await expect(placeholders.getByRole("button")).toHaveCount(0);
    await expect(placeholders.locator(expandIndicator)).toHaveCount(0);
    await expect(result.locator(expandIndicator)).toHaveCount(projects.length);
    const thumbnail = (title: string) => placeholders.filter({ hasText: title }).locator("img");
    await expect(thumbnail("Spec Generator")).toHaveAttribute("src", /spec-studio\.jpg/);
    await expect(thumbnail("Repo Manager")).toHaveAttribute("src", /repo-manager\.jpg/);
    await expect(thumbnail("Fact-Checker")).toHaveAttribute("src", /image_7585c848\.jpg/);
    await expect(result.getByRole("button")).toHaveCount(projects.length);
    await expect(result.getByRole("link")).toHaveCount(0);
    await expect(result.locator('[data-slot="badge"], video')).toHaveCount(0);
    expect(await projectLayout(result)).toEqual(initial);
    expect(await (await response).text()).not.toContain("data-related");
    await expect(page.getByRole("alert").filter({ hasText: "couldn’t respond" })).toHaveCount(0);

    const project = projects[0]!;
    const button = result.getByRole("button", { name: project.title, exact: true });
    await button.press("Enter");
    const dialog = page.getByRole("dialog", { name: `${project.title} details` });
    await expect(dialog.getByRole("heading", { name: project.title, exact: true })).toBeVisible();
    await expect(dialog.getByRole("link", { name: "View project" })).toHaveAttribute("href", project.url);
    if (project.githubUrl) {
      await expect(dialog.getByRole("link", { name: "GitHub" })).toHaveAttribute("href", project.githubUrl);
    }
    await dialog.getByRole("button", { name: "Close", exact: true }).click();
    await expect(dialog).toHaveCount(0);
    await expect(button).toBeFocused();
  });
}

test("remote thumbnails and failed images keep the same frame and open details", async ({ page }) => {
  const remote = "https://example.ufs.sh/f/trellix.png";
  const broken = "https://example.ufs.sh/f/missing.png";
  const items = [
    { ...projects[0]!, image: remote },
    { ...projects[1]!, image: broken },
  ];
  // Stub the optimized image responses without requiring a live UploadThing account.
  await page.route("**/_next/image?**", (route) => {
    const src = new URL(route.request().url()).searchParams.get("url");
    if (src === remote) return route.fulfill({ path: "public/images/trellix.png" });
    if (src === broken) return route.fulfill({ status: 404 });
    return route.continue();
  });
  let requests = 0;
  await page.route("**/api/chat", (route) => {
    requests++;
    const parts = [
      { type: "start", messageId: "projects-response" },
      { type: "tool-input-available", toolCallId: "grid", toolName: "show_projects", input: {} },
      { type: "tool-output-available", toolCallId: "grid", output: { projects: items } },
      { type: "finish" },
    ];
    return route.fulfill({
      contentType: "text/event-stream",
      headers: { "x-vercel-ai-ui-message-stream": "v1" },
      body: parts.map((part) => `data: ${JSON.stringify(part)}\n\n`).join("") + "data: [DONE]\n\n",
    });
  });
  await page.goto("/");
  await page.getByRole("navigation", { name: "Portfolio" }).getByRole("button", { name: "Projects" }).click();
  const cards = page.getByTestId("chat-turn").getByRole("article");
  const image = cards.first().locator("img");
  await expect(image).toHaveAttribute("src", new RegExp(encodeURIComponent(remote)));
  await expect.poll(() => image.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
  const fallback = cards.nth(1).locator('[data-slot="project-image-fallback"]');
  await expect(fallback).toBeVisible();
  const frame = await image.boundingBox();
  expect(await fallback.boundingBox()).toMatchObject({ width: frame!.width, height: frame!.height });
  await cards.nth(1).click({ position: { x: 40, y: 40 } });
  const details = page.getByRole("dialog", { name: `${items[1]!.title} details` });
  await expect(details.locator('[data-slot="project-image-fallback"]')).toBeVisible();
  await expect(details.getByRole("heading", { name: "Tech Stack" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(cards.nth(1).getByRole("button")).toBeFocused();
  expect(requests).toBe(1);
});

function shimmerName(indicator: Locator) {
  return indicator.evaluate((el) => getComputedStyle(el, "::before").animationName);
}

test("the expand border shimmers once per hover and stays still on Coming soon cards", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const grid = page.getByRole("region", { name: "Projects", exact: true });
  const card = grid.getByRole("article").first();
  const indicator = card.locator(expandIndicator);
  await expect(indicator).toBeVisible();
  await expect(indicator).toHaveAttribute("aria-hidden", "true");
  await expect(indicator).toHaveCSS("pointer-events", "none");
  expect(await shimmerName(indicator)).toBe("none");

  const events = await indicator.evaluateHandle((el) => {
    const starts: string[] = [];
    el.addEventListener("animationstart", (event) => starts.push((event as AnimationEvent).animationName));
    return starts;
  });
  await card.hover({ position: { x: 24, y: 24 } });
  await expect.poll(() => events.jsonValue()).toEqual(["project-expand-shimmer"]);
  expect(await indicator.evaluate((el) => getComputedStyle(el, "::before").animationIterationCount)).toBe("1");
  await expect.poll(() => indicator.evaluate((el) => el.getAnimations({ subtree: true }).length)).toBe(0);
  await card.getByRole("button").hover();
  expect(await events.jsonValue()).toHaveLength(1);

  const placeholder = grid.getByRole("article").filter({ hasText: "Coming soon" }).first();
  await placeholder.hover();
  await expect(placeholder.locator(expandIndicator)).toHaveCount(0);
  expect(await shimmerName(indicator)).toBe("none");
  await card.hover();
  await expect.poll(() => events.jsonValue()).toHaveLength(2);
});

for (const reducedMotion of ["no-preference", "reduce"] as const) {
  test(`expand feedback and keyboard selection with motion set to ${reducedMotion}`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion });
    await page.goto("/");
    const grid = page.getByRole("region", { name: "Projects", exact: true });
    const buttons = grid.getByRole("button");
    const indicator = grid.locator(expandIndicator).first();
    const restingColor = await indicator.evaluate((el) => getComputedStyle(el).backgroundColor);
    const expectedAnimation = reducedMotion === "reduce" ? "none" : "project-expand-shimmer";
    await grid.getByRole("article").first().hover();
    expect(await shimmerName(indicator)).toBe(expectedAnimation);
    await expect(indicator).not.toHaveCSS("background-color", restingColor);
    await page.mouse.move(1, 1);
    await expect(indicator).toHaveCSS("background-color", restingColor);

    await buttons.nth(1).focus();
    await page.keyboard.press("Shift+Tab");
    await expect(buttons.first()).toBeFocused();
    expect(await shimmerName(indicator)).toBe(expectedAnimation);
    await expect(indicator).not.toHaveCSS("background-color", restingColor);
    expect(await buttons.first().evaluate((el) => getComputedStyle(el, "::after").boxShadow)).not.toBe("none");
    await page.keyboard.press("Space");
    await expect(page.getByRole("dialog", { name: `${projects[0]!.title} details` })).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(buttons.first()).toBeFocused();
    await page.keyboard.press("Tab");
    await expect(buttons.nth(1)).toBeFocused();
  });
}

test.describe("touch project selection", () => {
  test.use({ hasTouch: true, viewport: { width: 390, height: 844 } });

  test("one tap on the expand indicator opens the project", async ({ page }) => {
    await page.goto("/");
    const indicator = page.locator(expandIndicator).first();
    await indicator.scrollIntoViewIfNeeded();
    const box = (await indicator.boundingBox())!;
    await page.touchscreen.tap(box.x + box.width / 2, box.y + box.height / 2);
    await expect(page.getByRole("dialog", { name: `${projects[0]!.title} details` })).toBeVisible();
    await expect(page.getByTestId("chat-turn")).toHaveCount(0);
  });
});
