import { introduction } from "@/data/landing-page";
import { resume } from "@/data/resume";

function InlineList({ items }: { items: string[] }) {
  return items.map((item, index) => (
    <span key={item}>
      <span className="inline-block">
        {item}{index < items.length - 1 && " ·"}
      </span>{" "}
    </span>
  ));
}

export function Introduction() {
  return (
    <header>
      <strong className="block text-base font-semibold">
        {resume.name}
      </strong>
      <h1 className="mt-1 text-balance text-2xl font-semibold tracking-tight sm:text-[1.625rem] sm:leading-8">
        {introduction.title}
      </h1>
      <h3 className="mt-1.5 text-pretty text-[15px] font-medium leading-6 text-primary sm:text-base">
        <InlineList items={introduction.focus} />
      </h3>
      <p className="mt-4 text-pretty text-base leading-relaxed text-secondary-foreground sm:text-balance">
        {introduction.summary}
      </p>
    </header>
  );
}
