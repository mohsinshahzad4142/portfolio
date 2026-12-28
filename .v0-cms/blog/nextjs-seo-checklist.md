---
title: "Next.js SEO checklist: metadata, sitemap and structured data"
description: "A practical Next.js SEO checklist covering metadata, canonical URLs, sitemap, robots, JSON-LD structured data and Core Web Vitals."
date: '2026-12-27'
status: draft
tags:
  - Next.js
  - SEO
  - Technical SEO
---

Next.js gives you good SEO primitives, but they only help when every route uses them correctly. This checklist covers the technical foundation: unique metadata, crawlable routes, structured data and performance signals.

Use it as a pre-launch review or as an audit list for an existing App Router project.

## 1. One title and description per route

Every indexable page needs a unique title under 60 characters and a description under 155 characters. In the App Router, export `metadata` from the page or use `generateMetadata` for dynamic routes.

```ts
// app/services/nextjs-seo/page.tsx
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Next.js SEO & Performance Optimization Services",
  description:
    "Next.js SEO and performance optimization: metadata, canonical URLs, sitemap, JSON-LD and Core Web Vitals fixes.",
  alternates: { canonical: "https://example.com/services/nextjs-seo" },
  openGraph: {
    title: "Next.js SEO & Performance Optimization Services",
    description: "Technical SEO and Core Web Vitals work for Next.js websites.",
    url: "https://example.com/services/nextjs-seo",
    type: "website",
  },
};
```

A shared helper keeps limits consistent across routes:

- trim titles and descriptions to the recommended length at a word boundary;
- set a canonical URL for every page;
- set Open Graph and Twitter images so shared links render correctly;
- make `robots` explicit (`index: false` only when a page should stay out of search).

Watch for layout-level metadata leaking into child routes. If `/services` sets a canonical in `app/services/layout.tsx`, every child page should set its own canonical or inherit an incorrect one.

## 2. Rendering: make sure the content is in the HTML

Search engines can render JavaScript, but relying on client-side fetching for primary content adds delay and risk. Check what the server HTML contains before hydration:

- Are product titles, service descriptions and article text present in the initial response?
- Do items behind filter tabs exist in the HTML, or only after a click?
- Does the page work if a third-party request fails?

For filters, render the full list on the server and let client state hide or show items. For charts or dashboards, keep the key numbers and headings in server-rendered text where possible.

## 3. Heading structure

Each page should have one `<h1>` that describes the page, followed by `<h2>` sections and `<h3>` subsections. Heading order matters for assistive technology and gives search engines a clearer outline.

A common bug: a page has an `<h1>`, then a grid of `<h3>` cards, and only later an `<h2>`. Audit heading tags in the rendered output rather than in the source, and check they follow the visual hierarchy.

## 4. Canonical URLs and indexation

- Set `metadataBase` in the root layout so relative canonicals resolve correctly.
- Use one canonical URL per page. Choose the version you want indexed and make internal links point to it.
- For duplicate or thin pages (alternate cards, profile variants, old URLs), either redirect to the canonical page or add `noindex` and a canonical pointing to the preferred URL.
- Do not disallow a URL in `robots.txt` if you need search engines to see a `noindex` tag. Blocked pages cannot be deindexed through a meta tag.

## 5. `sitemap.ts` and `robots.ts`

The App Router supports both as generated routes.

```ts
// app/sitemap.ts
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://example.com";

  return [
    { url: `${base}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/services`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/projects`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/blog`, changeFrequency: "weekly", priority: 0.8 },
  ];
}
```

Include only indexable, canonical URLs. Do not list `noindex` pages, thanks pages or private areas.

```ts
// app/robots.ts
import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/admin"],
    },
    sitemap: "https://example.com/sitemap.xml",
  };
}
```

For dynamic routes such as blog posts or project case studies, add published entries to the sitemap and skip drafts.

## 6. JSON-LD structured data

Structured data helps search engines understand entities on the page. Match the schema type to the actual content:

- `Person` for the site owner on the home and about pages.
- `Service` on service pages, with the provider linked to the `Person` node.
- `BlogPosting` for articles, with `headline`, dates, `author` and `image`.
- `BreadcrumbList` on nested pages.
- `FAQPage` when the questions and answers are visible on the page.

Use a stable `@id` for the person so other schema types can reference it:

```json
{
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": "https://example.com/#person",
  "name": "Your Name",
  "url": "https://example.com"
}
```

Keep one source of truth for each entity. If the root layout already outputs a `Person` node, service pages should reference it instead of repeating a second description. Validate changes with a structured data testing tool and confirm that schema matches visible content.

## 7. Core Web Vitals

Technical SEO and performance overlap. Focus on the metrics Google reports:

- **LCP** — use `next/image` with proper `sizes`, avoid unoptimized hero images and keep server response fast.
- **CLS** — reserve space for images and embeds with explicit dimensions, and avoid injecting banners above content.
- **INP** — reduce client JavaScript on every page, defer non-critical widgets and keep event handlers small.

Load fonts through `next/font` with `display: "swap"`. Audit third-party scripts and remove anything that is not used on that route.

## 8. Internal linking

Links pass context and help crawlers discover pages. Make sure:

- service pages link to related projects and articles;
- project case studies link to the services used to build them;
- articles link to relevant services;
- navigation and footer links use descriptive text.

A small related-links module driven by tags or a shared map is easier to maintain than ad-hoc links.

## 9. Verify after deployment

- Submit the sitemap in Google Search Console and check the Pages report for exclusions.
- Inspect a few URLs to confirm the canonical, metadata and structured data.
- Run PageSpeed Insights on mobile and desktop for key templates.
- Re-crawl the site after large routing changes.

SEO is not a one-time task. Schedule a review after each significant release to catch regressions before they affect indexing.
