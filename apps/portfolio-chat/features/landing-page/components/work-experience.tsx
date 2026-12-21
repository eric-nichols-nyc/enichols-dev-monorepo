import { roleSummaries } from "@/data/landing-page";
import { resume } from "@/data/resume";

export function WorkExperience() {
  return (
    <section aria-labelledby="landing-experience">
      <h2 className="mb-5 text-xl font-semibold tracking-tight" id="landing-experience">
        Work experience
      </h2>
      <ol className="ml-1.5">
        {resume.experience.map((role) => {
          const summary = roleSummaries[role.company];
          return (
            <li
              className="relative border-l border-border pb-8 pl-6 last:border-transparent last:pb-0"
              key={role.company}
            >
              <span aria-hidden="true" className="absolute top-2 -left-1.5 size-3 rounded-full border-2 border-primary bg-background" />
              <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                <h3 className="text-lg font-semibold">{role.company}</h3>
                <p className="text-sm tabular-nums text-muted-foreground">
                  {role.dates.replace(" - ", " – ")}
                </p>
              </div>
              <p className="mt-0.5 text-[15px] font-medium text-primary">{role.title}</p>
              <p className="mt-2 text-[15px] leading-6 text-secondary-foreground">
                {summary?.contribution ?? role.highlights[0]}
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                {summary?.skills.join(" · ") ?? role.tech}
              </p>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
