import type { Metadata } from "next";

import { LegacyLinkRedirect } from "@/components/LegacyLinkRedirect";

export const metadata: Metadata = {
  title: { absolute: "Apnajoda: serious, verified dating for India" },
};

export default function Home() {
  return (
    <>
      <LegacyLinkRedirect />
      <section className="hero">
        <div className="wrap">
          <h1>Serious, verified dating for India</h1>
          <p className="lead">
            Meaningful connections, meaningful futures. Apnajoda is a private space for people who want a real
            relationship, not a casual swipe.
          </p>
          <div className="actions">
            <a className="button" href="/app/">
              Open Apnajoda in your browser
            </a>
            <a className="button secondary" href="/download/">
              Get the Android app
            </a>
          </div>
        </div>
      </section>

      <section className="block">
        <div className="wrap">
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
    </>
  );
}
