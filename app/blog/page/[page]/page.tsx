import { notFound } from "next/navigation";
import { Listing } from "@/components/listing";
import { blogPageHref } from "@/components/pagination";
import { createMetadata } from "@/lib/metadata";
import { EXPORT_PLACEHOLDER } from "@/lib/placeholder";
import { getAllPosts, paginatePosts } from "@/lib/posts";
import { siteConfig } from "@/lib/site";

export function generateStaticParams() {
  const totalPages = Math.ceil(getAllPosts().length / siteConfig.postsPerPage);
  const params = Array.from({ length: Math.max(0, totalPages - 1) }, (_, index) => ({
    page: String(index + 2),
  }));
  return params.length > 0 ? params : [{ page: EXPORT_PLACEHOLDER }];
}

export async function generateMetadata({ params }: { params: Promise<{ page: string }> }) {
  const { page } = await params;
  if (page === EXPORT_PLACEHOLDER) return {};
  return createMetadata({
    title: `Blog, page ${page}`,
    description: `Older DoosraDesk posts, page ${page}.`,
    path: `/blog/page/${page}`,
  });
}

export default async function BlogPaged({ params }: { params: Promise<{ page: string }> }) {
  const page = Number((await params).page);
  const result = paginatePosts(getAllPosts(), page);
  if (!Number.isInteger(page) || page < 2 || page > result.totalPages) notFound();

  return (
    <Listing
      eyebrow="The blog"
      title="All posts"
      description={`Page ${result.currentPage} of ${result.totalPages}`}
      hrefFor={blogPageHref}
      {...result}
    />
  );
}
