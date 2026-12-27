import { notFound } from "next/navigation";
import { Listing } from "@/components/listing";
import { categoryPageHref } from "@/components/pagination";
import { categories, getCategory } from "@/lib/categories";
import { createMetadata } from "@/lib/metadata";
import { EXPORT_PLACEHOLDER } from "@/lib/placeholder";
import { getPostsByCategory, paginatePosts } from "@/lib/posts";
import { siteConfig } from "@/lib/site";

export function generateStaticParams() {
  const params = categories.flatMap((category) => {
    const totalPages = Math.ceil(getPostsByCategory(category.slug).length / siteConfig.postsPerPage);
    return Array.from({ length: Math.max(0, totalPages - 1) }, (_, index) => ({
      slug: category.slug,
      page: String(index + 2),
    }));
  });

  return params.length > 0 ? params : [{ slug: EXPORT_PLACEHOLDER, page: "2" }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; page: string }>;
}) {
  const { slug, page } = await params;
  if (slug === EXPORT_PLACEHOLDER) return {};
  const category = getCategory(slug);
  if (!category) return {};
  return createMetadata({
    title: `${category.name}, page ${page}`,
    description: category.description,
    path: `/category/${category.slug}/page/${page}`,
  });
}

export default async function CategoryPaged({
  params,
}: {
  params: Promise<{ slug: string; page: string }>;
}) {
  const { slug, page: raw } = await params;
  if (slug === EXPORT_PLACEHOLDER) notFound();
  const category = getCategory(slug);
  if (!category) notFound();

  const page = Number(raw);
  const { posts, currentPage, totalPages } = paginatePosts(getPostsByCategory(category.slug), page);
  if (!Number.isInteger(page) || page < 2 || page > totalPages) notFound();

  return (
    <Listing
      eyebrow="Category"
      title={category.name}
      description={`Page ${currentPage} of ${totalPages}`}
      active={category.slug}
      posts={posts}
      currentPage={currentPage}
      totalPages={totalPages}
      hrefFor={(pageNumber) => categoryPageHref(category.slug, pageNumber)}
    />
  );
}
