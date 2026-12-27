import fs from "node:fs";
import path from "node:path";
import type { ReactNode } from "react";
import matter from "gray-matter";
import readingTime from "reading-time";
import { compileMDX } from "next-mdx-remote/rsc";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import { mdxComponents } from "@/components/mdx-components";
import { categories, type CategoryName, type CategorySlug } from "@/lib/categories";
import { siteConfig } from "@/lib/site";
import { extractToc } from "@/lib/toc";
import type { PostSummary, TocItem } from "@/lib/types";

const postsDirectory = path.join(process.cwd(), "content", "posts");

const categoryNames = new Set<string>(categories.map((category) => category.name));

function asString(value: unknown, file: string, field: string): string {
  if (typeof value === "string" && value.trim()) return value.trim();
  throw new Error(`${file}: front matter "${field}" must be a non-empty string.`);
}

function asDate(value: unknown, file: string, field: string): string {
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    return value.toISOString().slice(0, 10);
  }
  if (typeof value === "string" && /^\d{4}-\d{2}-\d{2}/.test(value)) {
    return value.slice(0, 10);
  }
  throw new Error(`${file}: front matter "${field}" must be a YYYY-MM-DD date.`);
}

function readSummary(fileName: string): PostSummary {
  const slug = fileName.replace(/\.mdx$/, "");
  const fullPath = path.join(postsDirectory, fileName);
  const source = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(source);
  const category = asString(data.category, fileName, "category");

  if (!categoryNames.has(category)) {
    throw new Error(
      `${fileName}: category "${category}" is not one of ${categories.map((item) => item.name).join(", ")}.`,
    );
  }

  const stats = readingTime(content);

  return {
    slug,
    title: asString(data.title, fileName, "title"),
    description: asString(data.description, fileName, "description"),
    date: asDate(data.date, fileName, "date"),
    updated: data.updated ? asDate(data.updated, fileName, "updated") : asDate(data.date, fileName, "date"),
    author: asString(data.author, fileName, "author"),
    category: category as CategoryName,
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    featured: Boolean(data.featured),
    cover: asString(data.cover, fileName, "cover"),
    sample: data.sample === true,
    readingTime: stats.text,
    words: stats.words,
  };
}

export function getAllPosts(): PostSummary[] {
  if (!fs.existsSync(postsDirectory)) return [];

  return fs
    .readdirSync(postsDirectory)
    .filter((file) => file.endsWith(".mdx"))
    .map(readSummary)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getFeaturedPost(): PostSummary | undefined {
  const posts = getAllPosts();
  return posts.find((post) => post.featured) ?? posts[0];
}

export function getPostsByCategory(slug: CategorySlug): PostSummary[] {
  const category = categories.find((item) => item.slug === slug);
  if (!category) return [];
  return getAllPosts().filter((post) => post.category === category.name);
}

export function getRelatedPosts(post: PostSummary, limit = 3): PostSummary[] {
  const posts = getAllPosts().filter((item) => item.slug !== post.slug);
  const sameCategory = posts.filter((item) => item.category === post.category);
  const others = posts.filter((item) => item.category !== post.category);
  return [...sameCategory, ...others].slice(0, limit);
}

export function paginatePosts(posts: PostSummary[], page: number) {
  const totalPages = Math.max(1, Math.ceil(posts.length / siteConfig.postsPerPage));
  const currentPage = Number.isFinite(page) ? Math.min(Math.max(page, 1), totalPages) : 1;
  const start = (currentPage - 1) * siteConfig.postsPerPage;
  return {
    posts: posts.slice(start, start + siteConfig.postsPerPage),
    currentPage,
    totalPages,
  };
}

export type CompiledPost = PostSummary & {
  toc: TocItem[];
  content: ReactNode;
};

export async function getCompiledPost(slug: string): Promise<CompiledPost | undefined> {
  const summary = getAllPosts().find((post) => post.slug === slug);
  if (!summary) return undefined;

  const source = fs.readFileSync(path.join(postsDirectory, `${slug}.mdx`), "utf8");
  const { content: markdown } = matter(source);
  const { content } = await compileMDX({
    source: markdown,
    components: mdxComponents,
    options: {
      mdxOptions: {
        remarkPlugins: [remarkGfm],
        rehypePlugins: [rehypeSlug],
      },
    },
  });

  return {
    ...summary,
    toc: extractToc(markdown),
    content,
  };
}

/** Sample posts are for design testing only, so search engines never see them. */
export function getIndexablePosts(): PostSummary[] {
  return getAllPosts().filter((post) => !post.sample);
}

export function ogImageFor(cover: string): string {
  const name = path.basename(cover, path.extname(cover));
  const file = path.join(process.cwd(), "public", "og", `${name}.png`);
  return fs.existsSync(file) ? `/og/${name}.png` : "/og/default.png";
}
