# DoosraDesk

Cricket blog. Next.js static export, Cloudflare Pages ke liye.

## Apne computer par chalana

```bash
npm install
npm run dev
```

Browser mein `http://localhost:3000` kholein.

## Nayi post likhna

1. `content/posts/` mein nayi file banayein, jaise `net-run-rate-explained.mdx`.
   File ka naam hi URL banega: `/posts/net-run-rate-explained`.
2. Sab se upar yeh likhein:

```md
---
title: "Post ka title"
description: "Ek ya do line ka khulasa (Google mein dikh sakta hai)"
date: "2027-01-05"
author: "Aap ka naam"
category: "PSL"
tags:
  - psl
featured: false
cover: "/covers/psl.svg"
---
```

3. Us ke neeche post likhein. Headings ke liye `##` aur `###` use karein.

- `category` in mein se ek ho: `Match Analysis`, `Player Stories`, `PSL`, `International`, `Records & Stats`.
- `cover`: `public/covers/` ki koi file. Apni image use karein to wahan rakh dein.
- `featured: true` wali post homepage par sab se upar aati hai.
- Post update karein to `updated: "YYYY-MM-DD"` line add karein.

## Sample posts

Jin posts mein `sample: true` hai woh sirf design dikhane ke liye hain. Un par
`noindex` laga hai aur woh sitemap aur RSS mein nahi aati. Apni posts mein
`sample:` line na likhein. Apni pehli asli posts daalne ke baad samples delete kar dein.

## Deploy se pehle (`lib/site.ts`)

- `url`: aap ka asli address (jaise `https://aap-ka-project.pages.dev`)
- `contactEmail`: aap ki email (yeh website par sab ko nazar aayegi)
- `googleVerification`: Search Console ke HTML tag ki `content` value

## Cloudflare Pages settings

- Build command: `npm run build`
- Output folder: `out`
- Node version `.nvmrc` mein set hai.
