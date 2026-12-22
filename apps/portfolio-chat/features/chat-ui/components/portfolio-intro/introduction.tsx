import { introduction } from "@/data/portfolio-intro";

export function Introduction() {
  return (
    <header>
      <h2 className="w-fit bg-linear-to-br from-white from-10% via-primary to-blue-400 to-80% bg-clip-text text-[clamp(1.5rem,7vw,1.75rem)] leading-tight font-extrabold tracking-tight text-balance text-transparent sm:bg-linear-to-r sm:to-100% sm:text-3xl xl:text-4xl forced-colors:bg-none forced-colors:text-foreground">
        {introduction.headline}
      </h2>
      <p className="mt-3 text-pretty text-base leading-relaxed text-secondary-foreground sm:text-balance">
        {introduction.summary}
      </p>
    </header>
  );
}
