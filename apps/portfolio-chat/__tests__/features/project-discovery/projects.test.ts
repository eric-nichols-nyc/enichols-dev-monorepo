import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { FeaturedProject } from "@/components/featured-project";
import { Projects } from "@/components/projects";
import { projectPreviews, projectSummaries } from "@/data/portfolio-intro";
import projects, { type Project } from "@/data/projects";

function renderGrid(items: Project[]) {
  return renderToStaticMarkup(createElement(Projects, {
    projects: items,
    onProjectSelect: () => {},
  }));
}

describe("project discovery", () => {
  it("pairs each published card's dialog button with one decorative expand indicator", () => {
    const grid = renderGrid(projects);
    expect(grid.match(/aria-haspopup="dialog"/g)).toHaveLength(projects.length);
    expect(grid.match(/data-slot="project-expand"/g)).toHaveLength(projects.length);
  });

  it("keeps contributions on the cards and technology data in the details", () => {
    const grid = renderGrid(projects);
    expect(grid).not.toContain('data-slot="badge"');
    expect(grid).not.toContain("<video");
    for (const id of ["trellnode", "codedrill"]) {
      const project = projects.find((item) => item.id === id)!;
      const summary = projectSummaries[id]!;
      expect(grid).toContain(summary.contribution);
      expect(summary.skills.length).toBeGreaterThan(0);
      expect(project.tech).toEqual(expect.arrayContaining(summary.skills));
      const details = renderToStaticMarkup(createElement(FeaturedProject, { project }));
      expect(details).toContain("Tech Stack");
      expect(details).toContain(project.tech!.join(" · "));
    }
  });

  it("keeps Coming soon slots noninteractive even with no published projects", () => {
    const grid = renderGrid([]);
    expect(grid.match(/Coming soon/g)).toHaveLength(projectPreviews.length);
    expect(grid).not.toMatch(/<button|<a |<video|project-expand/);
  });

  it.each(["", "   ", "//invalid.test/image", "https://", "invalid"])(
    "shows a placeholder and keeps the project available for an invalid image %j",
    (image) => {
      const grid = renderGrid([{ ...projects[0]!, id: "new", description: "Project fallback", image }]);
      expect(grid).toContain('data-slot="project-image-fallback"');
      expect(grid).toContain("Project fallback");
      expect(grid).toContain('aria-haspopup="dialog"');
    },
  );

  it.each(["/images/trellix.png", "https://example.ufs.sh/f/trellix.png"])(
    "passes %s to the image optimizer",
    (image) => {
      const grid = renderGrid([{ ...projects[0]!, image }]);
      expect(grid).toContain(encodeURIComponent(image));
      expect(grid).not.toContain('data-slot="project-image-fallback"');
    },
  );
});
