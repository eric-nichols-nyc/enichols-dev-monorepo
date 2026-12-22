"use client";

import { Maximize2, Vote } from "lucide-react";
import { useId } from "react";
import { projectPreviews, projectSummaries } from "@/data/portfolio-intro";
import type { Project } from "@/data/projects";
import { ProjectImage } from "@/features/project-discovery/components/project-image";

type ProjectsProps = {
  projects: Project[];
  onProjectSelect: (project: Project) => void;
};

const previewIcons = { vote: Vote };

const cardClass = "relative flex min-w-0 flex-col overflow-hidden rounded-2xl border border-border bg-card";
const cardTitleClass = "text-balance text-base font-semibold";

function ProjectThumbnail({ src, expandable = false }: { src: string; expandable?: boolean }) {
  return (
    <div className="relative aspect-video bg-muted">
      <ProjectImage
        alt=""
        className="object-cover object-top"
        sizes="(min-width: 80rem) 384px, (min-width: 40rem) 334px, calc(100vw - 36px)"
        src={src}
      />
      {expandable && (
        <span
          aria-hidden="true"
          data-slot="project-expand"
          className="pointer-events-none absolute top-3 right-3 size-9 overflow-hidden rounded-lg bg-muted-foreground/70 p-px shadow-md ring-1 ring-background/60 group-hover/project:project-expand-active group-has-focus-visible/project:project-expand-active"
        >
          <span className="relative grid size-full place-items-center rounded-[calc(var(--radius-lg)-1px)] bg-card text-foreground">
            <Maximize2 className="size-[18px]" strokeWidth={2.25} />
          </span>
        </span>
      )}
    </div>
  );
}

export function Projects({ projects, onProjectSelect }: ProjectsProps) {
  const headingId = useId();

  return (
    <section aria-labelledby={headingId} className="w-full">
      <h2 className="mb-4 text-lg font-semibold tracking-tight" id={headingId}>
        Projects
      </h2>
      <div className="grid gap-4 sm:grid-cols-2">
        {projects.map((project) => {
          const summary = projectSummaries[project.id];
          return (
            <article
              className={`${cardClass} group/project transition-colors hover:border-primary/60 focus-within:border-primary motion-reduce:transition-none`}
              key={project.id}
            >
              <ProjectThumbnail src={project.image} expandable />
              <div className="space-y-1.5 p-4">
                <h3 className={cardTitleClass}>
                  <button
                    aria-haspopup="dialog"
                    className="cursor-pointer text-left after:absolute after:inset-0 after:rounded-2xl hover:text-primary focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-inset focus-visible:after:ring-ring"
                    onClick={() => onProjectSelect(project)}
                    type="button"
                  >
                    {project.title}
                  </button>
                </h3>
                <p className="line-clamp-2 text-pretty text-[13px] leading-5 text-secondary-foreground">
                  {summary?.contribution ?? project.description}
                </p>
              </div>
            </article>
          );
        })}
        {projectPreviews.map((preview) => {
          const Icon = "icon" in preview ? previewIcons[preview.icon] : null;
          return (
            <article className={cardClass} key={preview.title}>
              {"image" in preview ? (
                <ProjectThumbnail src={preview.image} />
              ) : (
                <div
                  aria-hidden="true"
                  className="grid aspect-video place-items-center bg-secondary bg-[radial-gradient(var(--border)_1px,transparent_1px)] bg-size-[16px_16px] bg-center"
                >
                  {Icon && <Icon className="size-14 text-primary/70" strokeWidth={1.25} />}
                </div>
              )}
              <div className="flex flex-1 flex-col p-4">
                <h3 className={cardTitleClass}>{preview.title}</h3>
                <p className="mt-auto pt-1.5 text-[13px] leading-5 text-muted-foreground">Coming soon</p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
