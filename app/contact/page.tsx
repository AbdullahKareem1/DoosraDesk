import { ContactForm } from "@/components/contact-form";
import { createMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site";

export const metadata = createMetadata({
  title: "Contact",
  description: "Contact DoosraDesk. The form opens your email app and does not store the message on the site.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="font-display text-5xl font-extrabold uppercase sm:text-6xl">Contact</h1>
      <p className="mt-3 max-w-2xl leading-7 text-muted">
        For a correction, a tip, or a question, write to {siteConfig.contactEmail}.
      </p>
      <div className="mt-8">
        <ContactForm />
      </div>
    </main>
  );
}
