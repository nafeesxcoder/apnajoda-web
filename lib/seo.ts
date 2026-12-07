import type { Metadata } from "next";

// The one place that decides what search engines and link previews see for each page.
// Paths end in "/" because the site is exported with trailingSlash.
export const SITE_URL = "https://apnajoda.com";
export const SITE_NAME = "Apnajoda";

const OG_IMAGE = {
  url: `${SITE_URL}/og-image.png`,
  width: 1200,
  height: 630,
  alt: "Apnajoda: serious, verified dating for India",
};

export function pageMetadata({
  title,
  description,
  path,
}: {
  /** The full document title, including the brand, e.g. "Safety tips · Apnajoda". */
  title: string;
  description: string;
  /** The page's own path, e.g. "/safety/tips/". */
  path: string;
}): Metadata {
  const url = `${SITE_URL}${path}`;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      type: "website",
      locale: "en_IN",
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [OG_IMAGE.url],
    },
  };
}
