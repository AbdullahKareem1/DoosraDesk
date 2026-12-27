import Link from "next/link";
import { categories } from "@/lib/categories";

export function CategoryFilters({
  active,
  highlightAll = true,
}: {
  active?: string;
  highlightAll?: boolean;
}) {
  return (
    <nav aria-label="Filter by category" className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0">
      <FilterLink href="/blog" active={highlightAll && !active}>
        All
      </FilterLink>
      {categories.map((category) => (
        <FilterLink key={category.slug} href={`/category/${category.slug}`} active={active === category.slug}>
          {category.name}
        </FilterLink>
      ))}
    </nav>
  );
}

function FilterLink({
  href,
  active,
  children,
}: {
  href: string;
  active: boolean;
  children: string;
}) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={`shrink-0 rounded-full border px-3 py-1.5 text-sm font-medium ${
        active
          ? "border-[#c4a15a] bg-[#e0c36a] text-[#1c1408]"
          : "bg-card text-foreground hover:border-[#c4a15a]"
      }`}
    >
      {children}
    </Link>
  );
}
