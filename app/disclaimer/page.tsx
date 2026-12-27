import { createMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site";

export const metadata = createMetadata({
  title: "Disclaimer",
  description: "DoosraDesk is an independent blog. Sample posts are not match reports. The site is not affiliated with any board, league, or franchise.",
  path: "/disclaimer",
});

export default function DisclaimerPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="font-display text-5xl font-extrabold uppercase sm:text-6xl">Disclaimer</h1>
      <div className="prose-desk mt-6">
        <p>
          {siteConfig.name} publishes independent cricket writing for general reading. It is not advice about betting, contracts, selection, or any financial decision. Nothing on the site creates a professional relationship.
        </p>
        <h2>No official connection</h2>
        <p>
          The site is not affiliated with the International Cricket Council, the Pakistan Cricket Board, any other national board, the Pakistan Super League, its franchises, or any broadcaster. Names of competitions are used only to identify the subject of an article. The site does not use official logos or match photographs.
        </p>
        <h2>Samples are not reporting</h2>
        <p>
          Articles marked as samples are templates. They describe how this desk intends to write. They are not accounts of real matches, and they do not contain scores, statistics, or quotations. A sample byline is not a claim that a named journalist wrote the piece.
        </p>
        <h2>Facts and opinion</h2>
        <p>
          When a published article states a score, a record, or a quotation, it should name the source beside the claim. Opinion should read as opinion. If a fact is wrong, the correction belongs in the article, with the updated date moved forward. Send corrections through the contact page.
        </p>
        <h2>External links</h2>
        <p>
          Links to other sites, including share links, leave {siteConfig.name}. Their content and policies are their own.
        </p>
      </div>
    </main>
  );
}
