import PageHero from "@/components/PageHero";
import { pageMetadata } from "@/lib/seo";
import QRCode from "qrcode";

export const metadata = pageMetadata({
  title: "Apnajoda on your laptop or computer · Apnajoda",
  description:
    "Use Apnajoda on your laptop or computer. Open it in Chrome or Edge, or install it as an app from your browser.",
  path: "/desktop/",
});

const APP_URL = "https://apnajoda.com/app/";

export default async function DesktopPage() {
  // The code is drawn at build time, so the page needs no script to show it.
  const qr = await QRCode.toString(APP_URL, {
    type: "svg",
    margin: 1,
    color: { dark: "#14102E", light: "#FFFFFF" },
  });

  return (
    <>
      <PageHero
        eyebrow="Computer"
        title="Apnajoda on your computer"
        text="Apnajoda runs in any modern browser, so you do not need to download anything to use it on a laptop or desktop."
        actions={
          <a className="button" href="/app/">
            Open in browser
          </a>
        }
        image="/hero/laptop-heart.jpg"
        imageAlt="A laptop with hearts on the screen"
        imageWidth={735}
        imageHeight={490}
      />

      <section className="block">
        <div className="wrap">
          <div className="cards">
          <article className="card">
            <h3>Open it in your browser</h3>
            <p>Click Open in browser and sign in to your Apnajoda account.</p>
          </article>
          <article className="card">
            <h3>Install it (optional)</h3>
            <p>
              In Chrome or Edge, click the install icon at the right of the address bar. If you do not see it, open the
              browser menu (the three dots) and choose Install Apnajoda. Apnajoda then opens in its own window, from
              your desktop or Start menu.
            </p>
          </article>
          <article className="card">
            <h3>Open it on your phone</h3>
            <p>Scan this code with your phone camera to open the same address there.</p>
            <div className="qr" dangerouslySetInnerHTML={{ __html: qr }} />
          </article>
          </div>
        </div>
      </section>
    </>
  );
}
