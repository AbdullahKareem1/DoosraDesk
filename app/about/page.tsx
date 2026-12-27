import { createMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site";

export const metadata = createMetadata({
  title: "About",
  description: "DoosraDesk is an independent cricket blog. The name comes from the doosra, a delivery that leaves the batter the other way.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="font-display text-5xl font-extrabold uppercase sm:text-6xl">About {siteConfig.name}</h1>
      <div className="prose-desk mt-6">
        <p>
          A doosra is the delivery that looks like the stock ball and then leaves the batter the other way. This desk borrows that idea: cricket writing that starts from the public record and then looks at the plan underneath it.
        </p>
        <p>
          {siteConfig.name} is an independent blog. It is not a board, a franchise, a broadcaster, or a statistics company. It publishes match analysis, player stories, Pakistan Super League coverage, international cricket, and records.
        </p>
        <h2>What a post is allowed to claim</h2>
        <p>
                    Scores, figures, and records are taken from a named source, such as a scorecard or a published report. Quotations are used only when the words were actually said and the source is cited.
        </p>
                <h2>Who writes it</h2>
        <p>
          DoosraDesk is run by Abdullah Kareem, a cricket fan from Pakistan who writes about the game he follows.
        </p>
        <h2>Corrections</h2>
        <p>
          Questions and corrections go through the contact page. When a fact is wrong, the article is corrected and its updated date is moved forward.
        </p>
      </div>
    </main>
  );
}
