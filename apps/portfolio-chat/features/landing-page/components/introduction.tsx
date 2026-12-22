import { introduction } from "@/data/landing-page";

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
      <h2 className="text-pretty text-lg font-semibold leading-7 tracking-tight text-primary sm:text-xl">
        <InlineList items={introduction.focus} />
      </h2>
      <p className="mt-3 text-pretty text-base leading-relaxed text-secondary-foreground sm:text-balance">
        {introduction.summary}
      </p>
    </header>
  );
}
