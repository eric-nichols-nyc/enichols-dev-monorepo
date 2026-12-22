import { Experience } from "@/components/experience";
import { Projects } from "@/components/projects";
import { experience } from "@/data/experience";
import projects, { type Project } from "@/data/projects";
import { Introduction } from "./introduction";

export function PortfolioIntro({ onProjectSelect }: {
  onProjectSelect: (project: Project) => void;
}) {
  return (
    <section
      aria-label="Welcome"
      className="w-full space-y-8 pt-2 sm:pt-4"
      data-testid="chat-welcome-message"
    >
      <Introduction />
      <Projects projects={projects} onProjectSelect={onProjectSelect} />
      <Experience experience={experience} />
    </section>
  );
}
