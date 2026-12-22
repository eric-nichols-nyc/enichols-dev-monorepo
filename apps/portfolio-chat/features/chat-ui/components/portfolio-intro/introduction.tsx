import { introduction } from "@/data/portfolio-intro";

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
      <h2 className="text-pretty text-base font-semibold tracking-tight text-primary sm:text-lg">
        <InlineList items={introduction.focus} />
      </h2>
      <p className="mt-3 text-pretty text-base leading-relaxed text-secondary-foreground sm:text-balance">
        {introduction.summary}
      </p>
    </header>
  );
}
