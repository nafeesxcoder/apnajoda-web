import type { Metadata, Viewport } from "next";
import { Fraunces, Manrope } from "next/font/google";
import type { ReactNode } from "react";

import { SITE_NAME, SITE_URL } from "@/lib/seo";

import "./globals.css";

// Fraunces for headings (soft, editorial serif); Manrope for body text and buttons.
const display = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const body = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_NAME, template: "%s · Apnajoda" },
  description: "Apnajoda is a private space for serious, family-minded matches. Verified profiles and meaningful connections.",
  icons: { icon: "/icon-192.png", apple: "/apple-touch-icon.png" },
  openGraph: { siteName: SITE_NAME, type: "website", images: ["/og-image.png"] },
};

export const viewport: Viewport = { themeColor: "#1c1a21" };

type NavChild = { href: string; label: string; note: string };
type NavItem = { href: string; label: string; children?: NavChild[] };
type FooterLink = { href: string; label: string };

const NAV: NavItem[] = [
  { href: "/product/", label: "Product" },
  { href: "/plans/", label: "Subscriptions" },
  {
    href: "/safety/",
    label: "Safety",
    children: [
      { href: "/safety/", label: "Safety overview", note: "How we keep members accountable" },
      { href: "/safety/community-guidelines/", label: "Community guidelines", note: "The rules everyone agrees to" },
      { href: "/safety/tips/", label: "Safety tips", note: "Before, during and after a date" },
      { href: "/safety/reporting/", label: "Reporting and blocking", note: "What happens after you report" },
      { href: "/safety/privacy-security/", label: "Privacy and security", note: "What we keep, and for how long" },
    ],
  },
  { href: "/help/", label: "Support" },
  { href: "/download/", label: "Download" },
  { href: "/#events", label: "Events" },
];

const FOOTER_COLUMNS: { title: string; links: FooterLink[] }[] = [
  {
    title: "Product",
    links: [
      { href: "/product/", label: "Features" },
      { href: "/plans/", label: "Plus and Pro" },
      { href: "/desktop/", label: "Laptop and computer" },
      { href: "/download/", label: "Download" },
      { href: "/app/", label: "Open the app" },
    ],
  },
  {
    title: "Safety",
    links: [
      { href: "/safety/", label: "Safety overview" },
      { href: "/safety/community-guidelines/", label: "Community guidelines" },
      { href: "/safety/tips/", label: "Safety tips" },
      { href: "/safety/reporting/", label: "Reporting and blocking" },
      { href: "/safety/privacy-security/", label: "Privacy and security" },
    ],
  },
  {
    title: "Help",
    links: [
      { href: "/help/", label: "Help and support" },
      { href: "/contact.html", label: "Contact us" },
      { href: "/deleteuser/", label: "Delete your account" },
    ],
  },
];

const LEGAL: FooterLink[] = [
  { href: "/privacy.html", label: "Privacy" },
  { href: "/terms.html", label: "Terms" },
  { href: "/refund.html", label: "Refund & Cancellation" },
  { href: "/shipping.html", label: "Shipping & Delivery" },
  { href: "/pricing.html", label: "Pricing" },
];

const SOCIAL: FooterLink[] = [
  { href: "https://www.instagram.com/apnajoda", label: "Instagram" },
  { href: "https://www.facebook.com/apnajoda", label: "Facebook" },
  { href: "https://www.linkedin.com/company/apnajoda", label: "LinkedIn" },
];

// Structured data that tells search engines who runs the site and what it is called.
const STRUCTURED_DATA = [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/apnajoda-logo.png`,
    sameAs: SOCIAL.map((item) => item.href),
    address: {
      "@type": "PostalAddress",
      addressLocality: "Bareilly",
      addressRegion: "Uttar Pradesh",
      addressCountry: "IN",
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    inLanguage: "en-IN",
  },
];

const YEAR = new Date().getFullYear();

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN" className={`${display.variable} ${body.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA).replace(/</g, "\\u003c") }}
        />
        <header className="site-header">
          <div className="wrap bar">
            <a className="brand" href="/">
              <img src="/apnajoda-logo-rose.png" alt="Apnajoda" width={160} height={46} />
            </a>
            <nav aria-label="Main">
              {NAV.map((item) =>
                item.children ? (
                  <div className="nav-item" key={item.href}>
                    <a href={item.href} aria-haspopup="true">
                      {item.label}
                    </a>
                    <div className="nav-menu">
                      {item.children.map((child) => (
                        <a key={child.href} href={child.href}>
                          <span>{child.label}</span>
                          <small>{child.note}</small>
                        </a>
                      ))}
                    </div>
                  </div>
                ) : (
                  <a key={item.href} href={item.href}>
                    {item.label}
                  </a>
                ),
              )}
            </nav>
            <a className="button small log-in" href="/app/?login=1">
              Log in
            </a>
          </div>
        </header>
        <main>{children}</main>
        <footer className="site-footer">
          <div className="wrap footer-grid">
            <div className="footer-brand">
              <a className="brand" href="/">
                <img src="/apnajoda-logo-rose.png" alt="Apnajoda" width={160} height={46} />
              </a>
              <p>Serious, verified dating for India. Private by default, for people who are looking for something real.</p>
            </div>
            {FOOTER_COLUMNS.map((column) => (
              <nav key={column.title} className="footer-col" aria-label={column.title}>
                <h2>{column.title}</h2>
                {column.links.map((item) => (
                  <a key={item.href} href={item.href}>
                    {item.label}
                  </a>
                ))}
              </nav>
            ))}
          </div>
          <div className="wrap footer-bottom">
            <div className="footer-legal">
              <p>
                © {YEAR} Apnajoda. Operated by Nafees Ahmad (Proprietor), Bareilly, Uttar Pradesh, India.
              </p>
              <nav aria-label="Legal">
                {LEGAL.map((item) => (
                  <a key={item.href} href={item.href}>
                    {item.label}
                  </a>
                ))}
              </nav>
            </div>
            <nav className="footer-social" aria-label="Social">
              {SOCIAL.map((item) => (
                <a key={item.href} href={item.href} target="_blank" rel="noopener noreferrer">
                  {item.label}
                </a>
              ))}
            </nav>
          </div>
        </footer>
      </body>
    </html>
  );
}
