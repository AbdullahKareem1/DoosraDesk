import { Suspense } from "react";
import { SearchClient, type SearchEntry } from "@/components/search-client";
import { createMetadata } from "@/lib/metadata";
import { getAllPosts } from "@/lib/posts";

export const metadata = createMetadata({
  title: "Search",
  description: "Search DoosraDesk articles in the browser. The index is built into the page, so no server is required.",
  path: "/search",
  noindex: true,
});

export default function SearchPage() {
  const entries: SearchEntry[] = getAllPosts().map((post) => ({
    slug: post.slug,
    title: post.title,
    description: post.description,
    category: post.category,
    tags: post.tags,
    date: post.date,
    readingTime: post.readingTime,
  }));

  return (
    <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="font-display text-5xl font-extrabold uppercase sm:text-6xl">Search</h1>
      <p className="mt-3 text-muted">
        Filtering happens in your browser. Nothing you type is sent to a server.
      </p>
      <div className="mt-8">
        <Suspense fallback={<p className="text-muted">Loading search…</p>}>
          <SearchClient entries={entries} />
        </Suspense>
      </div>
    </main>
  );
}
