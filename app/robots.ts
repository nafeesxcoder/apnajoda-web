import type { MetadataRoute } from "next";

import { SITE_URL } from "@/lib/seo";

// The site is a static export, so this file is written once at build time.
export const dynamic = "force-static";

// Public pages are open to search engines. Members' profiles, posts, stories, chats and
// shared links are private, so they are never crawled.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/api/",
        "/uploads/",
        "/*?share=",
        "/*?post=",
        "/*?story=",
        "/*?chat=",
        "/*?ludo=",
        "/*?invite=",
        "/*?screen=",
      ],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
