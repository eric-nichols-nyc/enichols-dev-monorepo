import type { Project } from "@/data/projects";
import { Introduction } from "./introduction";
import { ProjectList } from "./project-list";
import { WorkExperience } from "./work-experience";

export function LandingPage({ onProjectSelect }: {
  onProjectSelect: (project: Project) => void;
}) {
  return (
    <div className="space-y-8 pt-2 sm:pt-4">
      <Introduction />
      <ProjectList onProjectSelect={onProjectSelect} />
      <WorkExperience />
    </div>
  );
}
