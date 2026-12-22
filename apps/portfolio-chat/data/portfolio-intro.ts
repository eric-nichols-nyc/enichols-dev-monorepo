export const introduction = {
  headline: "Frontend architecture & AI applications",
  summary:
    "I've spent 12 years building accessible web applications, from an enterprise platform serving 5,000+ marketers at IBM to AI-powered learning tools for developers.",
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
      "I built a drag-and-drop task management app backed by a REST API.",
    skills: ["React", "TypeScript", "Node.js", "MongoDB"],
  },
  codedrill: {
    contribution:
      "I built a coding platform with an AI tutor that gives hints as you practice.",
    skills: ["Next.js", "TypeScript", "NestJS"],
  },
};
