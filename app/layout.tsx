import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Outfit } from "next/font/google";
import type { CSSProperties, ReactNode } from "react";

import AppQrCode from "@/components/AppQrCode";
import BackToTop from "@/components/BackToTop";
import CardFx from "@/components/CardFx";
import HeaderScroll from "@/components/HeaderScroll";
import NavMenus from "@/components/NavMenus";
import SiteIcon, { type SiteIconName } from "@/components/SiteIcon";
import { SITE_NAME, SITE_URL } from "@/lib/seo";

import "./globals.css";

// Bricolage Grotesque for headings (a bold, slightly quirky grotesque); Outfit for body text and buttons.
const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const body = Outfit({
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
      { href: "/safety/child-safety/", label: "Child safety", note: "Zero tolerance for child abuse" },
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
      { href: "/safety/child-safety/", label: "Child safety" },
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

const PLAY_URL = "https://play.google.com/store/apps/details?id=com.apnajoda.app";

// Short promises shown as chips across the top of the footer.
const TRUST: { icon: SiteIconName; label: string }[] = [
  { icon: "verified", label: "Verified profiles" },
  { icon: "lock", label: "Private by default" },
  { icon: "heart", label: "Family-minded" },
  { icon: "pin", label: "Made in India" },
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
  // Every footer link as a numbered list, so search engines see the site's main sections together.
  {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Apnajoda site navigation",
    itemListElement: FOOTER_COLUMNS.flatMap((column) => column.links).map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      url: `${SITE_URL}${item.href}`,
    })),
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
        <header className="site-header" id="top">
          {/* Phones and tablets: the menu icon toggles this checkbox, so the panel opens without JavaScript. */}
          <input id="menu-toggle" className="menu-toggle" type="checkbox" />
          <div className="wrap">
            <div className="bar">
              <a className="brand" href="/">
                <img src="/apnajoda-logo-rose.png" alt="Apnajoda" width={160} height={46} />
              </a>
              <nav aria-label="Main">
                {NAV.map((item, index) =>
                  item.children ? (
                    <details className="nav-item" key={item.href} style={{ "--i": index } as CSSProperties}>
                      <summary>{item.label}</summary>
                      <div className="nav-menu" data-fx="spot">
                        <div className="nav-menu-head">
                          <span>{item.label}</span>
                          <span>{item.children.length} pages</span>
                        </div>
                        {item.children.map((child, childIndex) => (
                          <a key={child.href} href={child.href} style={{ "--n": childIndex } as CSSProperties}>
                            <span>{child.label}</span>
                            <small>{child.note}</small>
                          </a>
                        ))}
                      </div>
                    </details>
                  ) : (
                    <a key={item.href} href={item.href} style={{ "--i": index } as CSSProperties}>
                      {item.label}
                    </a>
                  ),
                )}
              </nav>
              <div className="bar-end">
                <a className="button small log-in" href="/app/?login=1">
                  Log in
                </a>
                <label className="menu-button" htmlFor="menu-toggle" aria-label="Open menu">
                  <span className="burger" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                  </span>
                </label>
              </div>
            </div>
          </div>
        </header>
        <HeaderScroll />
        <NavMenus />
        <CardFx />
        {/* Closes the phone panel when a link is tapped or Escape is pressed. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "document.addEventListener('click',function(e){var t=document.getElementById('menu-toggle');if(t&&t.checked&&e.target.closest&&e.target.closest('.bar nav a')){t.checked=false}});document.addEventListener('keydown',function(e){var t=document.getElementById('menu-toggle');if(t&&e.key==='Escape'){t.checked=false}});",
          }}
        />
        <main>{children}</main>
        <footer className="site-footer">
          <div className="wrap footer-chips" role="list" aria-label="What Apnajoda stands for">
            {TRUST.map((item) => (
              <span key={item.label} className="footer-chip" role="listitem">
                <SiteIcon name={item.icon} />
                {item.label}
              </span>
            ))}
          </div>
          <div className="wrap footer-grid">
            <div className="footer-brand">
              <a className="brand" href="/">
                <img src="/apnajoda-logo-rose.png" alt="Apnajoda" width={160} height={46} />
              </a>
              <p className="footer-lede">
                Apnajoda is a dating app for serious relationships in India, with verified members, kundli matching and
                private profiles.
              </p>
              <address className="footer-address">
                Operated by Nafees Ahmad (Proprietor)
                <br />
                Bareilly, Uttar Pradesh, India
              </address>
              <p className="footer-currency">English · Prices in Indian rupees (INR)</p>
            </div>
            {FOOTER_COLUMNS.map((column) => (
              <nav key={column.title} className="footer-col" aria-label={`${column.title} links`}>
                <h2>{column.title}</h2>
                {column.links.map((item) => (
                  <a key={item.href} href={item.href}>
                    {item.label}
                  </a>
                ))}
              </nav>
            ))}
            <nav className="footer-col footer-social-col" aria-label="Social links">
              <h2>Social</h2>
              {SOCIAL.map((item) => (
                <a key={item.href} href={item.href} target="_blank" rel="noopener noreferrer">
                  {item.label}
                </a>
              ))}
            </nav>
            <div className="footer-col footer-app">
              <h2>Get the app</h2>
              <AppQrCode url={PLAY_URL} />
              <p>Scan the code with your phone camera to install Apnajoda from Google Play.</p>
              <a className="footer-chip footer-store" href={PLAY_URL} target="_blank" rel="noopener noreferrer">
                <SiteIcon name="play" />
                Google Play
              </a>
              <a href="/desktop/">Use it on a computer</a>
            </div>
          </div>
          <div className="wrap footer-bottom">
            <div className="footer-legal">
              <p>© {YEAR} Apnajoda. All rights reserved.</p>
              <nav aria-label="Legal">
                {LEGAL.map((item) => (
                  <a key={item.href} href={item.href}>
                    {item.label}
                  </a>
                ))}
              </nav>
            </div>
          </div>
          <p className="footer-wordmark" aria-hidden="true">
            Apnajoda
          </p>
          <p className="footer-credit">
            Powered by{" "}
            <a href="https://uniqueweblayer.com/" target="_blank" rel="noopener noreferrer">
              UniqueWebLayer
            </a>
          </p>
        </footer>
        <BackToTop />
      </body>
    </html>
  );
}
