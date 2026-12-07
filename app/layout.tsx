import type { Metadata, Viewport } from "next";
import { Fraunces, Manrope } from "next/font/google";
import type { ReactNode } from "react";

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
  metadataBase: new URL("https://apnajoda.com"),
  title: { default: "Apnajoda", template: "%s · Apnajoda" },
  description: "Apnajoda is a private space for serious, family-minded matches. Verified profiles and meaningful connections.",
  icons: { icon: "/icon-192.png", apple: "/apple-touch-icon.png" },
  openGraph: { siteName: "Apnajoda", type: "website", images: ["/og-image.png"] },
};

export const viewport: Viewport = { themeColor: "#1c1a21" };

type NavChild = { href: string; label: string; note: string };
type NavItem = { href: string; label: string; children?: NavChild[] };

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

const LEGAL = [
  { href: "/privacy.html", label: "Privacy" },
  { href: "/terms.html", label: "Terms" },
  { href: "/refund.html", label: "Refund & Cancellation" },
  { href: "/shipping.html", label: "Shipping & Delivery" },
  { href: "/pricing.html", label: "Pricing" },
  { href: "/contact.html", label: "Contact" },
  { href: "/deleteuser/", label: "Delete account" },
];

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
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
          <div className="wrap">
            <p>Apnajoda is operated by Nafees Ahmad (Proprietor), Bareilly, Uttar Pradesh, India.</p>
            <nav aria-label="Legal">
              {LEGAL.map((item) => (
                <a key={item.href} href={item.href}>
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
