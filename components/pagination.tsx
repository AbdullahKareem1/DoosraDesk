import Link from "next/link";

export function Pagination({
  currentPage,
  totalPages,
  hrefFor,
}: {
  currentPage: number;
  totalPages: number;
  hrefFor: (page: number) => string;
}) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);

  return (
    <nav aria-label="Pagination" className="mt-10 flex flex-wrap items-center gap-2">
      {currentPage > 1 ? (
        <Link className="rounded-full border bg-card px-4 py-2 text-sm" href={hrefFor(currentPage - 1)}>
          Previous
        </Link>
      ) : (
        <span className="rounded-full border px-4 py-2 text-sm text-muted">Previous</span>
      )}
      {pages.map((page) => (
        <Link
          key={page}
          href={hrefFor(page)}
          aria-current={page === currentPage ? "page" : undefined}
          className={`inline-flex h-10 w-10 items-center justify-center rounded-full text-sm ${
            page === currentPage ? "bg-[#e0c36a] font-bold text-[#1c1408]" : "border bg-card"
          }`}
        >
          {page}
        </Link>
      ))}
      {currentPage < totalPages ? (
        <Link className="rounded-full border bg-card px-4 py-2 text-sm" href={hrefFor(currentPage + 1)}>
          Next
        </Link>
      ) : (
        <span className="rounded-full border px-4 py-2 text-sm text-muted">Next</span>
      )}
    </nav>
  );
}

export function blogPageHref(page: number): string {
  return page <= 1 ? "/blog" : `/blog/page/${page}`;
}

export function categoryPageHref(slug: string, page: number): string {
  return page <= 1 ? `/category/${slug}` : `/category/${slug}/page/${page}`;
}
