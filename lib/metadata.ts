import type { Metadata } from "next";
import { siteConfig } from "@/lib/site";

type PageMeta = {
  title: string;
  description: string;
  path: string;
  /** PNG under /public/og. Social networks do not render SVG. */
  image?: string;
  noindex?: boolean;
  article?: { published: string; modified: string; author: string };
};

export function createMetadata({
  title,
  description,
  path,
  image = "/og/default.png",
  noindex = false,
  article,
}: PageMeta): Metadata {
  const shared = {
    title,
    description,
    url: path,
    siteName: siteConfig.name,
    locale: siteConfig.locale,
    images: [{ url: image, width: 1200, height: 675, alt: title }],
  };

  return {
    title,
    description,
    alternates: {
      canonical: path,
      types: { "application/rss+xml": "/rss.xml" },
    },
    openGraph: article
      ? {
          ...shared,
          type: "article",
          publishedTime: article.published,
          modifiedTime: article.modified,
          authors: [article.author],
        }
      : { ...shared, type: "website" },
    twitter: { card: "summary_large_image", title, description, images: [image] },
    robots: noindex ? { index: false, follow: true } : undefined,
  };
}
