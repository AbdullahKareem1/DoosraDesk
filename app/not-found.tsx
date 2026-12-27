import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  description: "That page is not on DoosraDesk.",
};

export default function NotFound() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-pitch dark:text-gold">404</p>
      <h1 className="font-display mt-3 text-5xl font-extrabold uppercase sm:text-6xl">This page is not on the desk</h1>
      <p className="mt-4 max-w-xl leading-7 text-muted">
        The address may be mistyped, or the article may have been renamed. The blog and the search page are the two ways back.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/" className="rounded-full bg-[#e0c36a] px-5 py-2.5 text-sm font-bold text-[#1c1408]">
          Home
        </Link>
        <Link href="/blog" className="rounded-full border bg-card px-5 py-2.5 text-sm font-semibold">
          Blog
        </Link>
        <Link href="/search" className="rounded-full border bg-card px-5 py-2.5 text-sm font-semibold">
          Search
        </Link>
      </div>
    </main>
  );
}
