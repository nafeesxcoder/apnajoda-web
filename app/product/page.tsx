import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Product",
};

const PLAY_URL = "https://play.google.com/store/apps/details?id=com.apnajoda.app";

const FEATURES = [
  {
    title: "Find People",
    text: "Browse verified profiles one card at a time. Boost moves your profile to the top of the deck for 30 minutes.",
    href: "#find-people",
  },
  {
    title: "Kundli matching",
    text: "Add your kundli details and see Gun Milan compatibility before you start a conversation.",
    href: "#kundli",
  },
  {
    title: "Chat, posts and games",
    text: "Message your matches, share posts and stories, and play Ludo together in a room you both can join.",
    href: "#chat",
  },
];

const SAFETY = [
  {
    title: "Verified profiles",
    text: "Pro members can verify a selfie. Our team reviews it, and the blue tick shows once it is approved.",
  },
  {
    title: "Report and block",
    text: "Report any member, post, story or message in the app. We acknowledge every complaint within 24 hours and resolve it within 15 days.",
  },
  {
    title: "Your privacy",
    text: "Profiles, posts, stories and chats are private. Search engines never index them.",
  },
  {
    title: "Real support",
    text: "Email contact@apnajoda.com. We reply within 24 hours, Monday to Saturday.",
  },
];

export default function ProductPage() {
  return (
    <>
      <section className="hero-full">
        <div className="hero-main">
          <h1>
            Dating with
            <br />
            real intent.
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
          Verified members, family-minded matches, one app. <a href="#features">See how it works ↓</a>
        </p>
      </section>

      <section className="block" id="features">
        <div className="wrap">
          <div className="cards">
            {FEATURES.map((feature) => (
              <article className="card" key={feature.title}>
                <h3>{feature.title}</h3>
                <p>{feature.text}</p>
                <p style={{ marginTop: 14 }}>
                  <a href={feature.href}>Learn more →</a>
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="statement">
        <p>Serious people.</p>
        <p>Verified profiles.</p>
        <p>Family-minded matches.</p>
      </section>

      <section className="block" id="find-people">
        <div className="wrap feature-row">
          <div className="feature-text">
            <h2>Find People</h2>
            <p className="muted">
              Swipe through profiles picked for your preferences. Like, pass, or send a super like when someone
              stands out. Free members get 5 likes a day; Plus and Pro have unlimited likes.
            </p>
          </div>
          <div className="feature-media">
            <img src="/screens/discover.png" alt="The Find People screen in Apnajoda" width={540} height={960} loading="lazy" />
          </div>
        </div>
      </section>

      <section className="block" id="kundli">
        <div className="wrap feature-row flip">
          <div className="feature-text">
            <h2>Kundli matching</h2>
            <p className="muted">
              Add your kundli details to see Gun Milan compatibility with the people you are interested in, so
              family-minded matches start with the right information.
            </p>
          </div>
          <div className="feature-media">
            <img src="/screens/kundli.png" alt="The kundli matching screen in Apnajoda" width={540} height={960} loading="lazy" />
          </div>
        </div>
      </section>

      <section className="block" id="chat">
        <div className="wrap feature-row">
          <div className="feature-text">
            <h2>Chat, posts and games</h2>
            <p className="muted">
              Chat with your matches, share posts and stories, and invite a match to a game of Ludo in a room you
              both can join.
            </p>
          </div>
          <div className="feature-media">
            <img src="/screens/chat.png" alt="A chat in Apnajoda" width={540} height={960} loading="lazy" />
          </div>
        </div>
      </section>

      <section className="block" id="safety">
        <div className="wrap">
          <h2>Safety</h2>
          <div className="stack">
            {SAFETY.map((item) => (
              <div className="stack-item" key={item.title}>
                <h3>{item.title}</h3>
                <p className="muted">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="block">
        <div className="wrap feature-row flip">
          <div className="feature-text">
            <h2>Why Apnajoda</h2>
            <p className="muted">
              Apnajoda is for people ready for a real relationship. We ask members to be honest about who they are
              and what they want, and we make it easy to report anyone who is not.
            </p>
            <ol className="steps">
              <li>Create your profile.</li>
              <li>Add your kundli details if you want to.</li>
              <li>Verify your selfie with Pro.</li>
              <li>Start discovering people.</li>
            </ol>
          </div>
          <div className="feature-media">
            <img src="/screens/profile.png" alt="A profile in Apnajoda" width={540} height={960} loading="lazy" />
          </div>
        </div>
      </section>

      <section className="block centered">
        <div className="wrap">
          <h2>Questions about how it works?</h2>
          <div className="actions">
            <a className="button secondary" href="/help/">
              Read the help pages
            </a>
          </div>
          <p className="muted small-note">
            Selfie verification is reviewed by our team. The blue tick is included with Pro.
          </p>
        </div>
      </section>

      <section className="band">
        <p>Verified · Serious · Private · Family-minded</p>
      </section>

      <section className="block centered">
        <div className="wrap">
          <h2>Ready when you are.</h2>
          <div className="actions">
            <a className="button dark big" href={PLAY_URL}>
              Get it on Google Play
            </a>
            <a className="button gray big" href="/app/">
              Open in browser
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
