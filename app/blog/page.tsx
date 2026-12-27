import { Listing } from "@/components/listing";
import { blogPageHref } from "@/components/pagination";
import { createMetadata } from "@/lib/metadata";
import { getAllPosts, paginatePosts } from "@/lib/posts";

const description = "All DoosraDesk posts: match analysis, player stories, PSL, international cricket, and records.";

export const metadata = createMetadata({ title: "Blog", description, path: "/blog" });

export default function BlogPage() {
  return (
    <Listing
      eyebrow="The blog"
      title="All posts"
      description={description}
      hrefFor={blogPageHref}
      {...paginatePosts(getAllPosts(), 1)}
    />
  );
}
