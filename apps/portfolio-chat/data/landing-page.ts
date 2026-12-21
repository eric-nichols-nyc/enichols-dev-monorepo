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

// Keep short editorial copy separate from the full project and chat responses.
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

export const roleSummaries: Partial<Record<string, Summary>> = {
  VoteMate: {
    contribution:
      "I led front-end development and built the candidate-matching chatbot. I set up Playwright to test address entry, candidate results, and chat on every pull request.",
    skills: ["React", "TypeScript", "Playwright", "GitHub Actions"],
  },
  "The Imagination": {
    contribution:
      "I led the front-end rebuild of Ford’s Auto Show registration site, increasing registrations by 12%. I also built a library of over 20 components for teams in the US and abroad.",
    skills: ["React", "Angular", "Storybook", "AWS"],
  },
  IBM: {
    contribution:
      "I led the architecture of a platform used by over 5,000 IBM content marketers and guided four developers through deployment on IBM Cloud.",
    skills: ["React", "TypeScript", "IBM Design System", "IBM Cloud"],
  },
  "Havas Worldwide": {
    contribution:
      "I turned Figma designs into reusable Storybook components, built accessible React apps, and mentored junior developers through code reviews and pair programming.",
    skills: ["React", "Figma", "Storybook", "Accessibility"],
  },
};
