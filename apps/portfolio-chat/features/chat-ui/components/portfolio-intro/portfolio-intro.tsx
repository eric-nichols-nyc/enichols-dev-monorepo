import { Experience } from "@/components/experience";
import { Projects } from "@/components/projects";
import { experience } from "@/data/experience";
import projects, { type Project } from "@/data/projects";
import { Introduction } from "./introduction";

export function PortfolioIntro({ onProjectSelect }: {
  onProjectSelect: (project: Project) => void;
}) {
  return (
    <div className="space-y-8 pt-2 sm:pt-4">
      <Introduction />
      <Projects projects={projects} onProjectSelect={onProjectSelect} />
      <Experience experience={experience} />
    </div>
  );
}
