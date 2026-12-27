import { createMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site";

export const metadata = createMetadata({
  title: "Privacy Policy",
  description: "How DoosraDesk handles data. The site is a static blog with a theme preference stored in your browser and no accounts.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="font-display text-5xl font-extrabold uppercase sm:text-6xl">Privacy Policy</h1>
      <p className="mt-3 text-sm text-muted">Last updated 23 December 2026.</p>
      <div className="prose-desk mt-6">
        <p>
          {siteConfig.name} is a static website. Pages are files. There is no account system, no comment database, and no analytics script in this project.
        </p>
        <h2>What stays on your device</h2>
        <p>
          If you choose a light or dark theme, that choice is saved in your browser&apos;s local storage under the key <code>theme</code>. If you never use the toggle, the site follows your system setting and stores nothing. You can clear the saved choice by removing site data for this domain in your browser.
        </p>
        <h2>Search</h2>
        <p>
          Search filters a list of titles that is already in the page. The words you type are not sent to {siteConfig.name} or to a search vendor.
        </p>
        <h2>Contact</h2>
        <p>
          The contact form does not submit to this website. It opens your email application with a message addressed to {siteConfig.contactEmail}. Whatever happens next is between you and your email provider. Do not include passwords or other secrets in that message.
        </p>
        <h2>Sharing</h2>
        <p>
          Share buttons are ordinary links. Nothing is shared until you follow one. The service you open, such as a social network, then receives the address of the article under its own rules.
        </p>
        <h2>Hosting</h2>
        <p>
          A host that serves these files, such as Cloudflare Pages, may keep its own connection logs. That logging is the host&apos;s, and it is described in the host&apos;s privacy notice. This project does not add a tracker on top.
        </p>
      </div>
    </main>
  );
}
