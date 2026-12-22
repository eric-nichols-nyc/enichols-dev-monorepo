import { expect, test, type Locator } from "@playwright/test";
import projects from "../data/projects";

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
      technologies: Array.from(card.querySelectorAll('[data-slot="badge"]'), (badge) => badge.textContent),
    })),
  }));
}

for (const [entry, width] of [
  ["sidebar", 1280], ["suggestion", 1280], ["typed", 1280],
  ["sidebar", 390], ["suggestion", 375],
] as const) {
  test(`${entry} matches the project cards in the portfolio intro at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    const sections = page.getByRole("region", { name: "Projects", exact: true });
    const initial = await projectLayout(sections);
    const response = page.waitForResponse("**/api/chat");
    if (entry === "sidebar") {
      const menu = page.getByRole("button", { name: "Open menu" });
      if (width === 390) await menu.click();
      await page.locator("nav[aria-label=Navigation]:visible").getByRole("button", { name: "Projects", exact: true }).click();
      if (width === 390) await expect(menu).toHaveAttribute("aria-expanded", "false");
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
    const thumbnail = (title: string) => placeholders.filter({ hasText: title }).locator("img");
    await expect(thumbnail("Spec Generator")).toHaveAttribute("src", /spec-studio\.jpg/);
    await expect(thumbnail("Repo Manager")).toHaveAttribute("src", /repo-manager\.jpg/);
    await expect(thumbnail("Fact-Checker")).toHaveAttribute("src", /image_7585c848\.jpg/);
    await expect(result.getByRole("button")).toHaveCount(projects.length);
    await expect(result.getByRole("link")).toHaveCount(0);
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
