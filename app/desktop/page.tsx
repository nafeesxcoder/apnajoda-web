import type { Metadata } from "next";
import QRCode from "qrcode";

export const metadata: Metadata = {
  title: "Apnajoda on your computer",
};

const APP_URL = "https://apnajoda.com/app/";

export default async function DesktopPage() {
  // The code is drawn at build time, so the page needs no script to show it.
  const qr = await QRCode.toString(APP_URL, {
    type: "svg",
    margin: 1,
    color: { dark: "#14102E", light: "#FFFFFF" },
  });

  return (
    <section className="block">
      <div className="wrap">
        <div className="intro">
          <h1>Apnajoda on your computer</h1>
          <p className="lead muted">
            Apnajoda runs in any modern browser, so you do not need to download anything to use it on a laptop or
            desktop.
          </p>
          <div className="actions">
            <a className="button" href="/app/">
              Open in browser
            </a>
          </div>
        </div>

        <div className="cards">
          <article className="card">
            <h3>1. Open it in your browser</h3>
            <p>Click Open in browser and sign in to your Apnajoda account.</p>
          </article>
          <article className="card">
            <h3>2. Install it (optional)</h3>
            <p>
              In Chrome or Edge, click the install icon at the right of the address bar. Apnajoda then opens in its own
              window, from your desktop or Start menu.
            </p>
          </article>
          <article className="card">
            <h3>3. Or open it on your phone</h3>
            <p>Scan this code with your phone camera to open the same address there.</p>
            <div className="qr" dangerouslySetInnerHTML={{ __html: qr }} />
          </article>
        </div>
      </div>
    </section>
  );
}
