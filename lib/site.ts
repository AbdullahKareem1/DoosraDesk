/**
 * Deploy se pehle `url` aur `contactEmail` apne hisaab se badlein.
 * Canonical links, sitemap, robots, RSS aur Open Graph isi `url` se bante hain.
 */
export const siteConfig = {
  name: "DoosraDesk",
  tagline: "Cricket writing from the other side of the ball.",
  description:
    "DoosraDesk is an independent cricket blog for match analysis, player stories, the Pakistan Super League, international cricket, and records.",
  url: "https://www.doosradesk.workers.dev",
  locale: "en_US",
  language: "en",
  contactEmail: "doosradesk@gmail.com",
  /** Search Console ke "HTML tag" wale code ki content="..." value yahan paste karein. */
  googleVerification: "<meta name="google-site-verification" content="rUxmV2eUzdX0wtqXe6_IIGrUfx5CxrWODqoo7ZPRdQ4" />",
  postsPerPage: 6,
    social: [
    { label: "YouTube", href: "https://youtube.com/@DoosraDesk" },
    { label: "Instagram", href: "https://instagram.com/doosradesk" },
    { label: "X", href: "https://x.com/DoosraDesk" },
  ],
};

export function absoluteUrl(path = "/"): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return new URL(normalized, siteConfig.url).toString();
}
