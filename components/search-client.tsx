"use client";

import Fuse from "fuse.js";
import Link from "next/link";
import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { formatDate } from "@/lib/format";

export type SearchEntry = {
  slug: string;
  title: string;
  description: string;
  category: string;
  tags: string[];
  date: string;
  readingTime: string;
};

export function SearchClient({ entries }: { entries: SearchEntry[] }) {
  const params = useSearchParams();
  const [query, setQuery] = useState(params.get("q") ?? "");
  const fuse = useMemo(
    () =>
      new Fuse(entries, {
        keys: ["title", "description", "category", "tags"],
        threshold: 0.2,
        minMatchCharLength: 2,
        ignoreLocation: true,
      }),
    [entries],
  );

  const trimmed = query.trim();
  const results = trimmed ? fuse.search(trimmed).map((result) => result.item) : entries;

  return (
    <div>
      <form role="search" onSubmit={(event) => event.preventDefault()}>
        <label htmlFor="site-search" className="text-sm font-medium">
          Search articles
        </label>
        <input
          id="site-search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Try analysis, PSL, or records"
          className="mt-2 w-full rounded-2xl border bg-card px-4 py-3 outline-none ring-[#c4a15a] focus:ring-2"
          type="search"
          autoComplete="off"
        />
      </form>
      <p className="mt-4 text-sm text-muted" aria-live="polite">
        {trimmed
          ? `${results.length} result${results.length === 1 ? "" : "s"} for “${trimmed}”`
          : `${entries.length} articles. Type to filter on this page.`}
      </p>
      <ul className="mt-6 grid gap-4">
        {results.map((entry) => (
          <li key={entry.slug}>
            <Link href={`/posts/${entry.slug}`} className="block rounded-3xl border bg-card p-5 hover:border-[#c4a15a]">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-pitch dark:text-gold">
                {entry.category}
              </p>
              <h2 className="font-display mt-1 text-2xl font-bold">{entry.title}</h2>
              <p className="mt-2 text-sm leading-6 text-muted">{entry.description}</p>
              <p className="mt-3 text-xs text-muted">
                <time dateTime={entry.date}>{formatDate(entry.date)}</time>
                <span aria-hidden="true"> · </span>
                {entry.readingTime}
              </p>
            </Link>
          </li>
        ))}
      </ul>
      {trimmed && results.length === 0 ? (
        <p className="mt-6 text-muted">Nothing matched. Try a category name or a word from a title.</p>
      ) : null}
    </div>
  );
}
