export const introduction = {
  title: "Senior Software Engineer",
  focus: ["Frontend Architecture", "AI Applications", "Product Development"],
  summary:
    "I build accessible, scalable web applications with 12 years of experience spanning enterprise platforms at IBM and AI-powered products.",
};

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
