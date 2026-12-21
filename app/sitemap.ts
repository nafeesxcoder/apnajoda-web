import type { MetadataRoute } from "next";

import { SITE_URL } from "@/lib/seo";

// The site is a static export, so this file is written once at build time.
export const dynamic = "force-static";

// Every page a search engine should find. The legal pages are static HTML files in public/,
// so they are listed here by hand. The delete-account page is left out on purpose.
const PAGES: { path: string; priority: number }[] = [
  { path: "/", priority: 1 },
  { path: "/product/", priority: 0.9 },
  { path: "/plans/", priority: 0.8 },
  { path: "/desktop/", priority: 0.8 },
  { path: "/download/", priority: 0.8 },
  { path: "/safety/", priority: 0.8 },
  { path: "/safety/tips/", priority: 0.6 },
  { path: "/safety/reporting/", priority: 0.6 },
  { path: "/safety/community-guidelines/", priority: 0.6 },
  { path: "/safety/child-safety/", priority: 0.6 },
  { path: "/safety/privacy-security/", priority: 0.6 },
  { path: "/help/", priority: 0.7 },
  { path: "/pricing.html", priority: 0.5 },
  { path: "/contact.html", priority: 0.5 },
  { path: "/privacy.html", priority: 0.4 },
  { path: "/terms.html", priority: 0.4 },
  { path: "/refund.html", priority: 0.4 },
  { path: "/shipping.html", priority: 0.4 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map(({ path, priority }) => ({ url: `${SITE_URL}${path}`, priority }));
}
