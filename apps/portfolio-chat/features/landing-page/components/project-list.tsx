import Image from "next/image";
import { Maximize2 } from "lucide-react";
import { projectSummaries } from "@/data/landing-page";
import projects, { type Project } from "@/data/projects";

export function ProjectList({ onProjectSelect }: {
  onProjectSelect: (project: Project) => void;
}) {
  return (
    <section aria-labelledby="landing-projects">
      <h2 className="mb-4 text-xl font-semibold tracking-tight" id="landing-projects">
        Projects
      </h2>
      <div className="grid gap-4 sm:grid-cols-2">
        {projects.map((project) => {
          const summary = projectSummaries[project.id];
          const skills = summary?.skills ?? project.tech ?? project.tags;
          return (
            <article
              className="relative flex min-w-0 flex-col overflow-hidden rounded-2xl border border-border bg-card transition-colors hover:border-primary/60 focus-within:border-primary motion-reduce:transition-none"
              key={project.id}
            >
              <div className="relative aspect-video bg-muted">
                <Image
                  alt=""
                  className="object-cover object-top"
                  fill
                  sizes="(min-width: 640px) 334px, calc(100vw - 36px)"
                  src={project.image}
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-3 right-3 grid size-8 place-items-center rounded-lg border border-border/70 bg-background/90 text-foreground shadow-sm"
                >
                  <Maximize2 className="size-4" />
                </span>
              </div>
              <div className="flex flex-1 flex-col p-4">
                <h3 className="text-xl font-semibold">
                  <button
                    aria-haspopup="dialog"
                    className="cursor-pointer text-left after:absolute after:inset-0 after:rounded-2xl hover:text-primary focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-inset focus-visible:after:ring-ring"
                    onClick={() => onProjectSelect(project)}
                    type="button"
                  >
                    {project.title}
                  </button>
                </h3>
                <p className="mt-1.5 line-clamp-2 text-balance text-[15px] leading-6 text-secondary-foreground">
                  {summary?.contribution ?? project.description}
                </p>
                <p className="mt-auto pt-3 text-[13px] leading-5 text-muted-foreground">
                  {skills.join(" · ")}
                </p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
