import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Safety",
};

export default function SafetyPage() {
  return (
    <section className="block">
      <div className="wrap">
        <h1>Safety</h1>
        <p className="lead muted">
          Apnajoda is for serious relationships, so we keep the people in it accountable.
        </p>

        <div className="cards">
          <article className="card">
            <h3>Verified profiles</h3>
            <p>
              Pro members can verify a selfie. Once it is approved, the blue tick shows on the profile. Approval is done
              by our team.
            </p>
          </article>
          <article className="card">
            <h3>Report and block</h3>
            <p>
              Use Report on any member, post, story or message in the app. We acknowledge every complaint within 24
              hours and resolve it within 15 days.
            </p>
          </article>
          <article className="card">
            <h3>Your privacy</h3>
            <p>
              Profiles, posts, stories and chats are private, and search engines do not index them. Read our{" "}
              <a href="/privacy.html">Privacy Policy</a>.
            </p>
          </article>
          <article className="card">
            <h3>Complaints</h3>
            <p>
              Email our Grievance Officer, Nafees Ahmad, at <a href="mailto:info@apnajoda.com">info@apnajoda.com</a>.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
