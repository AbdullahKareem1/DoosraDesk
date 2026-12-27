import Link from "next/link";
import { Logo } from "@/components/logo";
import { categories } from "@/lib/categories";
import { siteConfig } from "@/lib/site";

const desk = [
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/disclaimer", label: "Disclaimer" },
];

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t-4 border-[#e0c36a] bg-[#041711] text-[#f6f3ec]">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-sm text-sm leading-6 text-white/70">{siteConfig.tagline}</p>
                    <div className="mt-5 flex flex-wrap gap-2">
            {siteConfig.social.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/20 px-4 py-2 text-sm font-medium hover:border-[#e0c36a] hover:text-[#e0c36a]"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#e0c36a]">Categories</p>
          <ul className="mt-4 grid gap-2.5 text-sm">
            {categories.map((category) => (
              <li key={category.slug}>
                <Link className="text-white/75 hover:text-white" href={`/category/${category.slug}`}>
                  {category.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#e0c36a]">The desk</p>
          <ul className="mt-4 grid gap-2.5 text-sm">
            {desk.map((item) => (
              <li key={item.href}>
                <Link className="text-white/75 hover:text-white" href={item.href}>{item.label}</Link>
              </li>
            ))}
            <li>
              <a className="text-white/75 hover:text-white" href="/rss.xml">RSS feed</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-6xl px-4 py-5 text-xs text-white/55 sm:px-6">
          © {new Date().getFullYear()} {siteConfig.name}. Independent cricket writing, not affiliated with any board, league, or franchise.
        </p>
      </div>
    </footer>
  );
}
