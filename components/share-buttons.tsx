"use client";

import { useState } from "react";

export function ShareButtons({ url, title }: { url: string; title: string }) {
  const [copied, setCopied] = useState(false);
  const shareText = encodeURIComponent(`${title} ${url}`);
  const shareUrl = encodeURIComponent(url);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="flex flex-wrap gap-2">
      <ShareLink href={`https://twitter.com/intent/tweet?text=${shareText}`}>X</ShareLink>
      <ShareLink href={`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`}>Facebook</ShareLink>
      <ShareLink href={`https://wa.me/?text=${shareText}`}>WhatsApp</ShareLink>
      <button
        type="button"
        onClick={copyLink}
        className="rounded-full border bg-card px-3 py-1.5 text-sm font-medium hover:border-[#c4a15a]"
      >
        {copied ? "Link copied" : "Copy link"}
      </button>
    </div>
  );
}

function ShareLink({ href, children }: { href: string; children: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="rounded-full border bg-card px-3 py-1.5 text-sm font-medium hover:border-[#c4a15a]"
    >
      {children}
    </a>
  );
}
