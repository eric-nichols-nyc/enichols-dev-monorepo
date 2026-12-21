"use client";

import { Badge } from "@repo/design-system/components/ui/badge";
import { Skeleton } from "@repo/design-system/components/ui/skeleton";
import { ExternalLink } from "lucide-react";
import Link from "next/link";
import { useId } from "react";
import type { ExperienceEntry } from "@/data/experience";

export type ExperienceBoundingBox = {
  top: number;
  left: number;
  width: number;
  height: number;
};

type ExperienceProps = {
  experience: ExperienceEntry[];
  onExpand?: (
    experience: ExperienceEntry[],
    boundingBox?: ExperienceBoundingBox
  ) => void;
};

export function ExperienceSkeleton() {
  return (
    <div className="w-full space-y-6">
      <Skeleton className="h-5 w-full" />
      <div className="space-y-8">
        {[1, 2, 3].map((i) => (
          <div className="w-full space-y-2" key={i}>
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-5 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <div className="grid w-full grid-cols-3 gap-2 pt-1">
              <Skeleton className="h-6 w-full rounded-full" />
              <Skeleton className="h-6 w-full rounded-full" />
              <Skeleton className="h-6 w-full rounded-full" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function Experience({ experience }: ExperienceProps) {
  const headingId = useId();

  return (
    <section aria-labelledby={headingId} className="w-full text-[15px] leading-[1.65]">
      <h2 className="mb-5 text-xl font-semibold tracking-tight" id={headingId}>
        Work experience
      </h2>
      <ol>
        {experience.map((entry) => (
          <ExperienceEntryCard entry={entry} key={`${entry.company}-${entry.duration}`} />
        ))}
      </ol>
    </section>
  );
}

function ExperienceEntryCard({ entry }: { entry: ExperienceEntry }) {
  return (
    <li className="group/role relative flex flex-col gap-2 pb-8 pl-7 last:pb-0 sm:flex-row sm:gap-6">
      <span
        aria-hidden="true"
        className="absolute top-2.5 -bottom-2.5 left-1.5 w-px bg-border group-last/role:hidden"
      />
      <span
        aria-hidden="true"
        className="absolute top-1 left-0 size-3 rounded-full border-2 border-primary bg-background"
      />
      <div className="shrink-0 text-sm tabular-nums text-muted-foreground sm:w-40">
        {entry.duration}
      </div>
      <div className="min-w-0 flex-1 space-y-2">
        <div>
          <h3 className="font-semibold text-foreground">
            {entry.titles[0]} • <span className="inline-block">{entry.company}</span>
          </h3>
          {entry.titles.length > 1 ? (
            <div className="mt-0.5 space-y-0.5 text-muted-foreground text-sm">
              {entry.titles.slice(1).map((title) => (
                <div key={title}>{title}</div>
              ))}
            </div>
          ) : null}
        </div>
        <p className="text-pretty text-[13px] leading-5 text-muted-foreground">
          {entry.description}
        </p>
        <div className="flex flex-wrap gap-1.5 pt-1">
          {entry.technologies.map((tech) => (
            <Badge
              className="rounded-full font-normal"
              key={tech}
              variant="secondary"
            >
              {tech}
            </Badge>
          ))}
          {entry.links?.map((link) => (
            <Link
              className="inline-flex items-center gap-1 rounded-full border border-border bg-transparent px-2.5 py-0.5 text-muted-foreground text-xs transition-colors hover:bg-muted hover:text-foreground"
              href={link.url}
              key={link.name}
              rel="noopener noreferrer"
              target="_blank"
            >
              <ExternalLink className="size-3" />
              {link.name}
            </Link>
          ))}
        </div>
      </div>
    </li>
  );
}
