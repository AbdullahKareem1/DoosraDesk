import type { TocItem } from "@/lib/types";

export function TableOfContents({ items }: { items: TocItem[] }) {
  if (items.length === 0) return null;

  return (
    <nav aria-label="Table of contents" className="rounded-3xl border bg-card p-5">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-pitch dark:text-gold">On this page</p>
      <ol className="mt-3 grid gap-2 text-sm">
        {items.map((item) => (
          <li key={item.id} className={item.depth === 3 ? "pl-3" : undefined}>
            <a className="text-muted hover:text-foreground" href={`#${item.id}`}>
              {item.text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
