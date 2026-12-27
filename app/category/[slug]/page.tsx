import { notFound } from "next/navigation";
import { Listing } from "@/components/listing";
import { categoryPageHref } from "@/components/pagination";
import { categories, getCategory } from "@/lib/categories";
import { createMetadata } from "@/lib/metadata";
import { getIndexablePosts, getPostsByCategory, paginatePosts } from "@/lib/posts";

export function generateStaticParams() {
  return categories.map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const category = getCategory((await params).slug);
  if (!category) return {};
  return createMetadata({
    title: category.name,
    description: category.description,
    path: `/category/${category.slug}`,
    // Khali category ko Google se door rakhein.
    noindex: !getIndexablePosts().some((post) => post.category === category.name),
  });
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const category = getCategory((await params).slug);
  if (!category) notFound();

  return (
    <Listing
      eyebrow="Category"
      title={category.name}
      description={category.description}
      active={category.slug}
      hrefFor={(page) => categoryPageHref(category.slug, page)}
      {...paginatePosts(getPostsByCategory(category.slug), 1)}
    />
  );
}
