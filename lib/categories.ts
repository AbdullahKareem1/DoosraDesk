export const categories = [
  {
    name: "Match Analysis",
    slug: "match-analysis",
    description:
      "How a match unfolded: plans, passages of play, and what a result means, written after the scorecard is public.",
  },
  {
    name: "Player Stories",
    slug: "player-stories",
    description:
      "Careers, roles, and context around cricketers, grounded in published interviews and match records.",
  },
  {
    name: "PSL",
    slug: "psl",
    description:
      "The Pakistan Super League: franchises, tournaments, and the domestic game that feeds the national side.",
  },
  {
    name: "International",
    slug: "international",
    description:
      "Tests, one-day internationals, and T20 internationals across the cricket calendar.",
  },
  {
    name: "Records & Stats",
    slug: "records-and-stats",
    description:
      "Records and figures cited from official scorecards and statistical publications, with the source named.",
  },
] as const;

export type CategoryName = (typeof categories)[number]["name"];
export type CategorySlug = (typeof categories)[number]["slug"];

export function getCategory(slug: string) {
  return categories.find((category) => category.slug === slug);
}

export function categorySlug(name: string): CategorySlug | undefined {
  return categories.find((category) => category.name === name)?.slug;
}
