export const introduction = {
  focus: ["Frontend Architecture", "AI Applications", "Product Development"],
  summary:
    "I build accessible, scalable web applications with 12 years of experience spanning enterprise platforms at IBM and AI-powered products.",
};

// Preview slots stay out of the published portfolio and chat knowledge.
type ProjectPreview = { title: string } & (
  | { image: string }
  | { icon: "vote" }
);

export const projectPreviews: ProjectPreview[] = [
  { title: "Technical Architecture & Spec Generator", image: "/images/spec-studio.jpg" },
  { title: "GitHub Portfolio & Repo Manager", image: "/images/repo-manager.jpg" },
  { title: "VoteMate", icon: "vote" },
  { title: "Deep-Dive Product & Review Fact-Checker", image: "/images/image_7585c848.jpg" },
];

type Summary = {
  contribution: string;
  skills: string[];
};

// The portfolio intro and chat replies share these summaries. Details use the full project data.
export const projectSummaries: Partial<Record<string, Summary>> = {
  trellnode: {
    contribution:
      "I built a drag-and-drop task board and its REST API.",
    skills: ["React", "TypeScript", "Node.js", "MongoDB"],
  },
  codedrill: {
    contribution:
      "I integrated an AI tutor that gives hints as you code.",
    skills: ["Next.js", "TypeScript", "NestJS"],
  },
};
