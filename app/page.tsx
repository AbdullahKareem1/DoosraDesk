import Link from "next/link";
import { CoverImage } from "@/components/cover-image";
import { JsonLd } from "@/components/json-ld";
import { PostCard } from "@/components/post-card";
import { categories } from "@/lib/categories";
import { formatDate } from "@/lib/format";
import { createMetadata } from "@/lib/metadata";
import { getAllPosts, getFeaturedPost, getPostsByCategory } from "@/lib/posts";
import { absoluteUrl, siteConfig } from "@/lib/site";

export const metadata = createMetadata({
  title: "Cricket writing from the other side of the ball",
  description: siteConfig.description,
  path: "/",
});

export default function Home() {
  const featured = getFeaturedPost();
  const rest = getAllPosts().filter((post) => post.slug !== featured?.slug);
  const latest = rest.slice(0, 3);
  // Latest ke baad wali posts; kam posts hon to latest hi dikhayi jati hain.
  const picks = (rest.length > 3 ? rest.slice(3) : rest).slice(0, 4);

  return (
    <main>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: siteConfig.name,
          url: absoluteUrl("/"),
          description: siteConfig.description,
        }}
      />

      <section className="hero relative text-[#f6f3ec]">
        <div className="hero-lines absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1fr_1.05fr] lg:py-20">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#e0c36a]">
              <span className="h-2 w-2 rounded-full bg-[#e0c36a]" aria-hidden="true" />
              Independent cricket desk
            </p>
            <h1 className="font-display mt-5 text-6xl font-extrabold uppercase leading-[0.92] sm:text-7xl lg:text-[5.25rem]">
              Read the game <span className="text-[#e0c36a]">beyond</span> the scorecard
            </h1>
            <p className="mt-5 max-w-lg text-lg leading-8 text-white/75">
              Match analysis, player stories, PSL and international cricket, explained in plain language.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/blog" className="rounded-full bg-[#e0c36a] px-6 py-3 text-sm font-bold text-[#1c1408] transition hover:bg-[#f0d67f]">
                Read the blog
              </Link>
              <Link href="/about" className="rounded-full border border-white/25 px-6 py-3 text-sm font-bold transition hover:bg-white/10">
                About the desk
              </Link>
            </div>
          </div>

          {featured ? (
            <article className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-2xl shadow-black/40">
              <div className="aspect-[16/9] overflow-hidden">
                <CoverImage src={featured.cover} priority className="h-full w-full transition duration-700 group-hover:scale-105" />
              </div>
              <div className="p-6 sm:p-7">
                <p className="flex flex-wrap items-center gap-2 text-[11px] font-bold uppercase tracking-wider">
                  <span className="rounded-full bg-[#e0c36a] px-3 py-1 text-[#1c1408]">Featured</span>
                  <span>{featured.category}</span>
                  {featured.sample ? <span className="text-white/60">· Sample</span> : null}
                </p>
                <h2 className="font-display mt-3 text-3xl font-bold leading-[1.05] sm:text-4xl">
                  <Link href={`/posts/${featured.slug}`} className="after:absolute after:inset-0">
                    {featured.title}
                  </Link>
                </h2>
                <p className="mt-2 line-clamp-2 text-sm leading-6 text-white/70">{featured.description}</p>
                <p className="mt-3 text-xs text-white/60">
                  <time dateTime={featured.date}>{formatDate(featured.date)}</time> · {featured.readingTime}
                </p>
              </div>
            </article>
          ) : null}
        </div>
      </section>

      {latest.length > 0 ? (
        <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <SectionTitle eyebrow="Fresh from the desk" title="Latest posts" href="/blog" />
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {latest.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        </section>
      ) : null}

      <section className="border-y bg-soft">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 py-14 sm:px-6 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <SectionTitle eyebrow="Browse" title="Categories" />
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {categories.map((category, index) => {
                const count = getPostsByCategory(category.slug).length;
                return (
                  <Link
                    key={category.slug}
                    href={`/category/${category.slug}`}
                    className={`group rounded-2xl border bg-card p-5 transition hover:-translate-y-0.5 hover:border-[#c4a15a] ${index === categories.length - 1 ? "sm:col-span-2" : ""}`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="font-display text-2xl font-bold uppercase">{category.name}</h3>
                      <span aria-hidden="true" className="text-xl text-[#c4a15a] transition group-hover:translate-x-1">→</span>
                    </div>
                    <p className="mt-1 line-clamp-2 text-sm leading-6 text-muted">{category.description}</p>
                    <p className="mt-3 text-xs font-bold uppercase tracking-wider text-muted">
                      {count} {count === 1 ? "post" : "posts"}
                    </p>
                  </Link>
                );
              })}
            </div>
          </div>

          {picks.length > 0 ? (
            <div>
              <SectionTitle eyebrow="Worth your time" title="Desk picks" />
              <ol className="mt-8 divide-y rounded-2xl border bg-card">
                {picks.map((post, index) => (
                  <li key={post.slug} className="relative flex gap-4 p-5">
                    <span aria-hidden="true" className="font-display text-5xl font-extrabold leading-none text-[#c4a15a]">
                      {index + 1}
                    </span>
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-muted">{post.category}</p>
                      <h3 className="font-display mt-1 text-2xl font-bold leading-tight">
                        <Link href={`/posts/${post.slug}`} className="after:absolute after:inset-0 hover:underline">
                          {post.title}
                        </Link>
                      </h3>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          ) : null}
        </div>
      </section>
    </main>
  );
}

function SectionTitle({ eyebrow, title, href }: { eyebrow: string; title: string; href?: string }) {
  return (
    <div className="flex items-end justify-between gap-4">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="font-display mt-2 text-4xl font-extrabold uppercase sm:text-5xl">{title}</h2>
      </div>
      {href ? (
        <Link href={href} className="shrink-0 rounded-full border bg-card px-4 py-2 text-sm font-bold hover:border-[#c4a15a]">
          View all
        </Link>
      ) : null}
    </div>
  );
}
