import type { MetadataRoute } from "next";
import { categories } from "@/lib/categories";
import { getIndexablePosts } from "@/lib/posts";
import { absoluteUrl } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getIndexablePosts();
  const pages = ["/", "/blog", "/about", "/contact", "/privacy", "/disclaimer"];
  const activeCategories = categories.filter((category) =>
    posts.some((post) => post.category === category.name),
  );

  return [
    ...pages.map((page) => ({ url: absoluteUrl(page) })),
    ...activeCategories.map((category) => ({ url: absoluteUrl(`/category/${category.slug}`) })),
    ...posts.map((post) => ({ url: absoluteUrl(`/posts/${post.slug}`), lastModified: post.updated })),
  ];
}
