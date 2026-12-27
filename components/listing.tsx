import { CategoryFilters } from "@/components/category-filters";
import { PageBanner } from "@/components/page-banner";
import { Pagination } from "@/components/pagination";
import { PostList } from "@/components/post-list";
import type { PostSummary } from "@/lib/types";

type ListingProps = {
  eyebrow: string;
  title: string;
  description: string;
  active?: string;
  posts: PostSummary[];
  currentPage: number;
  totalPages: number;
  hrefFor: (page: number) => string;
};

export function Listing({ eyebrow, title, description, active, posts, currentPage, totalPages, hrefFor }: ListingProps) {
  return (
    <main>
      <PageBanner eyebrow={eyebrow} title={title} description={description} />
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <CategoryFilters active={active} />
        <div className="mt-8">
          <PostList posts={posts} />
        </div>
        <Pagination currentPage={currentPage} totalPages={totalPages} hrefFor={hrefFor} />
      </div>
    </main>
  );
}
