import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";

import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://apnajoda.com"),
  title: { default: "Apnajoda", template: "%s · Apnajoda" },
  description: "Apnajoda is a private space for serious, family-minded matches. Verified profiles and meaningful connections.",
  icons: { icon: "/icon-192.png", apple: "/apple-touch-icon.png" },
  openGraph: { siteName: "Apnajoda", type: "website", images: ["/og-image.png"] },
};

export const viewport: Viewport = { themeColor: "#FBF4FF" };

const NAV = [
  { href: "/#product", label: "Product" },
  { href: "/plans/", label: "Subscriptions" },
  { href: "/safety/", label: "Safety" },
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
    <html lang="en">
      <body>
        <header className="site-header">
          <div className="wrap bar">
            <a className="brand" href="/">
              <img src="/icon-192.png" alt="" width={28} height={28} />
              Apnajoda
            </a>
            <nav aria-label="Main">
              {NAV.map((item) => (
                <a key={item.href} href={item.href}>
                  {item.label}
                </a>
              ))}
            </nav>
            <a className="button small log-in" href="/app/">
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
