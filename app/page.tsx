import type { Metadata } from "next";

import { LegacyLinkRedirect } from "@/components/LegacyLinkRedirect";

export const metadata: Metadata = {
  title: { absolute: "Apnajoda: serious, verified dating for India" },
};

export default function Home() {
  return (
    <>
      <LegacyLinkRedirect />

      <section className="hero-full">
        <div className="hero-main">
          <h1>
            Serious, verified
            <br />
            dating for India.
          </h1>
          <div className="actions hero-actions">
            <a className="button gray big" href="/download/">
              Get the app
            </a>
            <a className="button dark big" href="/app/">
              Create account
            </a>
          </div>
        </div>
        <p className="hero-note">
          Someone on Apnajoda might be your next serious match. <a href="#product">Find out how ↓</a>
        </p>
      </section>

      <section className="block" id="product">
        <div className="wrap">
          <h2>Built for serious relationships</h2>
          <div className="cards">
            <article className="card">
              <h3>Verified members</h3>
              <p>
                Pro members can verify a selfie. Once it is approved, the blue tick shows on the profile, so you know
                who you are talking to.
              </p>
            </article>
            <article className="card">
              <h3>Serious intent</h3>
              <p>Built for people who want a real relationship and a family-minded match.</p>
            </article>
            <article className="card">
              <h3>Private by default</h3>
              <p>Profiles, posts, stories and chats are private. Search engines never index them.</p>
            </article>
          </div>
          <p style={{ marginTop: 20 }}>
            <a href="/desktop/">Use Apnajoda on your computer →</a>
          </p>
        </div>
      </section>

      <section className="block">
        <div className="wrap">
          <h2>Free to join</h2>
          <p className="muted">
            Create your profile, see people, like, match and chat for free. Plus and Pro are optional extras with more
            likes, boosts and filters.
          </p>
          <a href="/plans/">See the plans</a>
        </div>
      </section>

      <section className="block" id="events">
        <div className="wrap">
          <h2>Events</h2>
          <p className="muted">Coming soon.</p>
        </div>
      </section>
    </>
  );
}
