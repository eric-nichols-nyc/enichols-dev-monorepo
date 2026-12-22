"use client";

import { Badge } from "@repo/design-system/components/ui/badge";
import { Maximize2, Vote } from "lucide-react";
import Image from "next/image";
import { useId } from "react";
import { projectSummaries } from "@/data/landing-page";
import type { Project } from "@/data/projects";

type ProjectsProps = {
  projects: Project[];
  onProjectSelect: (project: Project) => void;
};

// Preview slots stay out of the published portfolio and chat knowledge.
const placeholders = [
  { title: "Technical Architecture & Spec Generator", image: "/images/spec-studio.jpg" },
  { title: "GitHub Portfolio & Repo Manager", image: "/images/repo-manager.jpg" },
  { title: "VoteMate", icon: Vote },
  { title: "Deep-Dive Product & Review Fact-Checker", image: "/images/image_7585c848.jpg" },
];

const cardClass = "relative flex min-w-0 flex-col overflow-hidden rounded-2xl border border-border bg-card";
const cardTitleClass = "text-balance text-lg leading-6 font-semibold";

function ProjectThumbnail({ src, expandable = false }: { src: string; expandable?: boolean }) {
  return (
    <div className="relative aspect-video bg-muted">
      <Image
        alt=""
        className="object-cover object-top"
        fill
        sizes="(min-width: 640px) 334px, calc(100vw - 36px)"
        src={src}
      />
      {expandable && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-3 right-3 grid size-8 place-items-center rounded-lg border border-border/70 bg-background/90 text-foreground shadow-sm"
        >
          <Maximize2 className="size-4" />
        </span>
      )}
    </div>
  );
}

export function Projects({ projects, onProjectSelect }: ProjectsProps) {
  const headingId = useId();

  return (
    <section aria-labelledby={headingId} className="w-full">
      <h2 className="mb-4 text-xl font-semibold tracking-tight" id={headingId}>
        Projects
      </h2>
      <div className="grid gap-4 sm:grid-cols-2">
        {projects.map((project) => {
          const summary = projectSummaries[project.id];
          const skills = summary?.skills ?? project.tech ?? project.tags;
          return (
            <article
              className={`${cardClass} transition-colors hover:border-primary/60 focus-within:border-primary motion-reduce:transition-none`}
              key={project.id}
            >
              <ProjectThumbnail src={project.image} expandable />
              <div className="flex flex-1 flex-col p-4">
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
                <p className="mt-1.5 line-clamp-2 text-pretty text-[13px] leading-5 text-secondary-foreground">
                  {summary?.contribution ?? project.description}
                </p>
                <div className="mt-auto flex flex-wrap gap-1.5 pt-3">
                  {skills.map((skill) => (
                    <Badge className="rounded-full font-normal" key={skill} variant="secondary">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            </article>
          );
        })}
        {placeholders.map(({ title, image, icon: Icon }) => (
          <article className={cardClass} key={title}>
            {Icon ? (
              <div
                aria-hidden="true"
                className="grid aspect-video place-items-center bg-secondary bg-[radial-gradient(var(--border)_1px,transparent_1px)] bg-size-[16px_16px] bg-center"
              >
                <Icon className="size-14 text-primary/70" strokeWidth={1.25} />
              </div>
            ) : (
              <ProjectThumbnail src={image} />
            )}
            <div className="flex flex-1 flex-col p-4">
              <h3 className={cardTitleClass}>{title}</h3>
              <p className="mt-auto pt-1.5 text-[13px] leading-5 text-muted-foreground">Coming soon</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
