import { resume } from "./resume";

export type ExperienceEntry = {
  duration: string;
  company: string;
  titles: string[];
  description: string;
  technologies: string[];
  links?: Array<{ name: string; url: string }>;
};

type RoleSummary = Pick<ExperienceEntry, "description" | "technologies">;

const roleSummaries: Partial<Record<string, RoleSummary>> = {
  VoteMate: {
    description:
      "I built an AI chatbot that matches voters with local candidates.",
    technologies: ["React", "TypeScript", "Playwright", "GitHub Actions"],
  },
  "The Imagination": {
    description:
      "I led the front-end rebuild that increased Ford Auto Show registrations by 12%.",
    technologies: ["React", "Angular", "Storybook", "AWS"],
  },
  IBM: {
    description:
      "I was lead architect for a platform serving 5,000+ IBM content marketers.",
    technologies: ["React", "TypeScript", "IBM Design System", "IBM Cloud"],
  },
  "Havas Worldwide": {
    description:
      "I built accessible React apps and mentored junior developers.",
    technologies: ["React", "Figma", "Storybook", "Accessibility"],
  },
};

export const experience: ExperienceEntry[] = resume.experience.map((role) => {
  const summary = roleSummaries[role.company];
  return {
    company: role.company,
    duration: role.dates.replace(" - ", " – "),
    titles: [role.title],
    description: summary?.description ?? role.highlights[0] ?? "",
    technologies: summary?.technologies ?? role.tech.split(", "),
  };
});

export default experience;
