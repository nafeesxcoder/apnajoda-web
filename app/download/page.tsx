import PageHero from "@/components/PageHero";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Download Apnajoda for Android · Apnajoda",
  description:
    "Get Apnajoda on Google Play for Android, or open it in your browser. Free to join, with optional Plus and Pro plans.",
  path: "/download/",
});

const PLAY_URL = "https://play.google.com/store/apps/details?id=com.apnajoda.app";

export default function DownloadPage() {
  return (
    <>
      <PageHero
        eyebrow="Download"
        title="Download Apnajoda"
        text="Choose how you want to use Apnajoda."
        actions={
          <>
            <a className="button" href={PLAY_URL}>
              Get it on Google Play
            </a>
            <a className="button secondary" href="/app/">
              Open in browser
            </a>
          </>
        }
        image="/hero/phones-love.jpg"
        imageAlt="Two cartoon people with phones, saying I love you and I miss you"
        imageWidth={736}
        imageHeight={736}
        imageSide="left"
      />

      <section className="block">
        <div className="wrap">
          <div className="cards">
          <article className="card">
            <h3>Android app</h3>
            <p>Get the app on Google Play. Plus and Pro are bought inside the app through Google Play.</p>
            <p style={{ marginTop: 16 }}>
              <a className="button" href={PLAY_URL}>
                Get it on Google Play
              </a>
            </p>
          </article>
          <article className="card">
            <h3>In your browser</h3>
            <p>No download needed. Open Apnajoda in any modern browser, on a phone or a computer.</p>
            <p style={{ marginTop: 16 }}>
              <a className="button secondary" href="/app/">
                Open in browser
              </a>
            </p>
          </article>
          <article className="card">
            <h3>On your computer</h3>
            <p>Install Apnajoda as a window on your laptop or desktop, or scan a code to open it on your phone.</p>
            <p style={{ marginTop: 16 }}>
              <a href="/desktop/">How to install on a computer</a>
            </p>
          </article>
          </div>
        </div>
      </section>
    </>
  );
}
