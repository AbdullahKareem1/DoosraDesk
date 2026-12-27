import GithubSlugger from "github-slugger";
import type { TocItem } from "@/lib/types";

export function extractToc(markdown: string): TocItem[] {
  const slugger = new GithubSlugger();
  const items: TocItem[] = [];

  for (const line of markdown.split("\n")) {
    const match = /^(#{2,3})\s+(.+?)\s*$/.exec(line);
    if (!match) continue;
    const depth = match[1].length as 2 | 3;
    const text = match[2].replace(/[*_`[\]]/g, "").trim();
    items.push({ depth, text, id: slugger.slug(text) });
  }

  return items;
}
