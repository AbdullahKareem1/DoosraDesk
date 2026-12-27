import Link from "next/link";
import { notFound } from "next/navigation";
import { CoverImage } from "@/components/cover-image";
import { JsonLd } from "@/components/json-ld";
import { PostCard } from "@/components/post-card";
import { ShareButtons } from "@/components/share-buttons";
import { TableOfContents } from "@/components/table-of-contents";
import { categorySlug } from "@/lib/categories";
import { formatDate } from "@/lib/format";
import { createMetadata } from "@/lib/metadata";
import { EXPORT_PLACEHOLDER } from "@/lib/placeholder";
import { getAllPosts, getCompiledPost, getRelatedPosts, ogImageFor } from "@/lib/posts";
import { absoluteUrl, siteConfig } from "@/lib/site";

export function generateStaticParams() {
  const params = getAllPosts().map((post) => ({ slug: post.slug }));
  return params.length > 0 ? params : [{ slug: EXPORT_PLACEHOLDER }];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getAllPosts().find((item) => item.slug === slug);
  if (!post) return {};
  return createMetadata({
    title: post.title,
    description: post.description,
    path: `/posts/${post.slug}`,
    image: ogImageFor(post.cover),
    noindex: post.sample,
    article: { published: post.date, modified: post.updated, author: post.author },
  });
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getCompiledPost(slug);
  if (!post) notFound();

  const category = categorySlug(post.category);
  const related = getRelatedPosts(post);
  const url = absoluteUrl(`/posts/${post.slug}`);

  return (
    <main>
      <div className="read-progress" aria-hidden="true" />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.description,
          image: absoluteUrl(ogImageFor(post.cover)),
          datePublished: post.date,
          dateModified: post.updated,
          author: { "@type": "Person", name: post.author },
          publisher: { "@type": "Organization", name: siteConfig.name },
          mainEntityOfPage: url,
        }}
      />

      <header className="hero text-[#f6f3ec]">
        <div className="mx-auto max-w-4xl px-4 pb-32 pt-10 sm:px-6 sm:pt-14">
          <nav aria-label="Breadcrumb" className="text-sm text-white/65">
            <Link href="/blog" className="hover:text-white">Blog</Link>
            {category ? (
              <>
                <span aria-hidden="true"> / </span>
                <Link href={`/category/${category}`} className="text-[#e0c36a] hover:underline">{post.category}</Link>
              </>
            ) : null}
          </nav>
          <h1 className="font-display mt-4 text-5xl font-extrabold leading-[0.98] sm:text-7xl">{post.title}</h1>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-white/75">{post.description}</p>
          <p className="mt-5 text-sm text-white/70">
            <span className="font-semibold text-white">{post.author}</span>
            <span aria-hidden="true"> · </span>
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            {post.updated !== post.date ? (
              <>
                <span aria-hidden="true"> · </span>
                Updated <time dateTime={post.updated}>{formatDate(post.updated)}</time>
              </>
            ) : null}
            <span aria-hidden="true"> · </span>
            {post.readingTime}
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-4 pb-14 sm:px-6">
        <div className="relative mx-auto -mt-24 max-w-4xl">
          <CoverImage src={post.cover} priority className="aspect-[16/9] w-full rounded-3xl shadow-2xl shadow-black/30" />
        </div>

        <div className={`mt-10 grid gap-10 lg:items-start ${post.toc.length > 0 ? "lg:grid-cols-[minmax(0,44rem)_16rem] lg:justify-center" : "mx-auto max-w-3xl"}`}>
          <article className="min-w-0">
            {post.sample ? (
              <p className="mb-6 rounded-2xl border border-[#c4a15a] bg-[#c4a15a]/15 px-4 py-3 text-sm leading-6">
                Sample article. Written to show the template. It does not report a real match and it contains no scores, statistics, or quotations.
              </p>
            ) : null}
            {post.toc.length > 0 ? (
              <div className="mb-8 lg:hidden">
                <TableOfContents items={post.toc} />
              </div>
            ) : null}
            <div className="prose-desk">{post.content}</div>
            <div className="mt-10 border-t pt-6">
              <h2 className="font-display text-2xl font-bold uppercase">Share this post</h2>
              <div className="mt-3">
                <ShareButtons url={url} title={post.title} />
              </div>
            </div>
          </article>
          {post.toc.length > 0 ? (
            <aside className="sticky top-24 hidden lg:block">
              <TableOfContents items={post.toc} />
            </aside>
          ) : null}
        </div>
      </div>

      {related.length > 0 ? (
        <section className="border-t bg-soft">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
            <p className="eyebrow">Keep reading</p>
            <h2 className="font-display mt-2 text-4xl font-extrabold uppercase">Related posts</h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <PostCard key={item.slug} post={item} />
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </main>
  );
}
