import type { CategoryName } from "@/lib/categories";

export type TocItem = {
  id: string;
  text: string;
  depth: 2 | 3;
};

export type PostSummary = {
  slug: string;
  title: string;
  description: string;
  date: string;
  updated: string;
  author: string;
  category: CategoryName;
  tags: string[];
  featured: boolean;
  cover: string;
  sample: boolean;
  readingTime: string;
  words: number;
};
