import { Experience } from "@/components/experience";
import { experience } from "@/data/experience";
import type { Project } from "@/data/projects";
import { Introduction } from "./introduction";
import { ProjectList } from "./project-list";

export function LandingPage({ onProjectSelect }: {
  onProjectSelect: (project: Project) => void;
}) {
  return (
    <div className="space-y-8 pt-2 sm:pt-4">
      <Introduction />
      <ProjectList onProjectSelect={onProjectSelect} />
      <Experience experience={experience} />
    </div>
  );
}
