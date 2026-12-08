import PageHero from "@/components/PageHero";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Features and how it works · Apnajoda",
  description:
    "Find verified people, match kundlis, chat, share posts and stories, and play games with your matches on Apnajoda.",
  path: "/product/",
});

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
    title: "Chat",
    text: "Message your matches directly from the app, once you have connected.",
    href: "#chat",
  },
  {
    title: "Posts",
    text: "Share posts with the people you match with, and like or comment on what they share.",
    href: "#chat",
  },
  {
    title: "Stories",
    text: "Post a photo or a text story that stays up for 24 hours. Your matches can react or reply.",
    href: "#chat",
  },
  {
    title: "Games",
    text: "Play games with a match in a room you both can join.",
    href: "#chat",
  },
];

const HOW = [
  {
    title: "Create your profile",
    text: "Tell people who you are and what you are looking for.",
  },
  {
    title: "Add your kundli",
    text: "Optional. Add your kundli details to see Gun Milan compatibility.",
  },
  {
    title: "Discover people",
    text: "Like, pass or send a super like. Free members get 5 likes a day.",
  },
  {
    title: "Match and talk",
    text: "When you both like each other, it is a match, and you can send a message.",
  },
];

const PLANS = [
  {
    name: "Free",
    tagline: "Start here. Join, see people and match, with no payment.",
    price: "₹0",
    points: ["Create a profile and see people", "5 likes a day", "Match and chat"],
    note: "Free to join and use.",
  },
  {
    name: "Plus",
    tagline: "For more likes, more reach, and to see who already likes you.",
    price: "₹99 for 30 days",
    points: [
      "Unlimited likes",
      "See everyone who liked you",
      "Age filter",
      "1 Boost and 2 Super Likes every week",
    ],
    note: "Renews every 30 days through Google Play. Cancel any time in Google Play.",
  },
  {
    name: "Pro",
    tagline: "For the most active members, with a blue tick once verified.",
    price: "₹249 for 30 days",
    points: [
      "Everything in Plus",
      "3 Boosts and 5 Super Likes every week",
      "Blue tick once your selfie verification is approved",
    ],
    note: "Renews every 30 days through Google Play. Cancel any time in Google Play.",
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

const FAQ = [
  {
    q: "Is Apnajoda free?",
    a: "Yes. You can create a profile, see people, like, match and chat for free. Plus and Pro are optional extras.",
  },
  {
    q: "How do I get the blue tick?",
    a: "Get Pro, then verify your selfie in the app. Once it is approved, the blue tick shows on your profile.",
  },
  {
    q: "Where do I pay?",
    a: "Payments are processed by Google Play, using the payment methods in your Google Play account. Premium is bought inside the Android app.",
  },
];

export default function ProductPage() {
  return (
    <>
      <PageHero
        eyebrow="Product"
        title={
          <>
            Dating with
            <br />
            real intent.
          </>
        }
        text="Verified members, family-minded matches, one app."
        actions={
          <>
            <a className="button gray big" href="/download/">
              Get the app
            </a>
            <a className="button dark big" href="/app/">
              Create account
            </a>
          </>
        }
        note={<a href="#features">See how it works ↓</a>}
        image="/hero/woman-messaging.jpg"
        imageAlt="A woman messaging on her phone and thinking of a match"
        imageWidth={736}
        imageHeight={736}
        imageSide="left"
      />

      <section className="block" id="features">
        <div className="wrap">
          <div className="glass-stage">
            <div className="cards flow">
              {FEATURES.map((feature) => (
                <article className="glass feature-card" key={feature.title}>
                  <h3>{feature.title}</h3>
                  <p>{feature.text}</p>
                  <p style={{ marginTop: 14 }}>
                    <a href={feature.href}>Learn more →</a>
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="statement">
        <p>Serious people.</p>
        <p>Verified profiles.</p>
        <p>Family-minded matches.</p>
      </section>

      <section className="block" id="how">
        <div className="wrap">
          <div className="intro">
            <h2>How it works</h2>
            <p className="lead muted">From sign-up to your first match, in four steps.</p>
          </div>
          <div className="glass-stage">
            <div className="steps-grid">
              {HOW.map((step, index) => (
                <article className="glass" key={step.title}>
                  <p className="eyebrow">Step {index + 1}</p>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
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
            <img src="/screens/discover.png" alt="The Find People screen in Apnajoda" width={540} height={960} />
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
            <img src="/screens/kundli.png" alt="The kundli matching screen in Apnajoda" width={540} height={960} />
          </div>
        </div>
      </section>

      <section className="block" id="match">
        <div className="wrap feature-row">
          <div className="feature-text">
            <h2>Matches</h2>
            <p className="muted">
              When two people like each other, Apnajoda shows a match screen. You can send a message straight away,
              or keep swiping and come back to your matches later.
            </p>
          </div>
          <div className="feature-media">
            <img src="/screens/match.png" alt="A match screen in Apnajoda" width={540} height={960} />
          </div>
        </div>
      </section>

      <section className="block" id="chat">
        <div className="wrap feature-row flip">
          <div className="feature-text">
            <h2>Chat, posts and games</h2>
            <p className="muted">
              Chat with your matches, share posts and stories, and play games together in a room you both can
              join.
            </p>
          </div>
          <div className="feature-media">
            <img src="/screens/chat.png" alt="A chat in Apnajoda" width={540} height={960} />
          </div>
        </div>
      </section>

      <section className="block" id="plans">
        <div className="wrap">
          <div className="intro">
            <h2>Free, Plus or Pro</h2>
            <p className="lead muted">
              Apnajoda is free to join and use. Plus and Pro are optional extras, bought inside the Android app
              through Google Play.
            </p>
          </div>
          <div className="glass-stage">
            <div className="plan-grid">
              {PLANS.map((plan) => (
                <article className="glass" key={plan.name}>
                  <h3>{plan.name}</h3>
                  <p className="plan-tagline">{plan.tagline}</p>
                  <p className="price">{plan.price}</p>
                  <ul className="checks">
                    {plan.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                  <p className="plan-note">{plan.note}</p>
                </article>
              ))}
            </div>
          </div>
          <p className="muted small-note centered">
            Prices are in Indian Rupees and include applicable GST. <a href="/plans/">Compare plans and boosts</a>
          </p>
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
        <div className="wrap feature-row">
          <div className="feature-text">
            <h2>Why Apnajoda</h2>
            <p className="muted">
              Apnajoda is for people ready for a real relationship. We ask members to be honest about who they are
              and what they want, and we make it easy to report anyone who is not.
            </p>
          </div>
          <div className="feature-media">
            <img src="/screens/profile.png" alt="A profile in Apnajoda" width={540} height={960} />
          </div>
        </div>
      </section>

      <section className="block">
        <div className="wrap">
          <h2>Common questions</h2>
          {FAQ.map((item) => (
            <details key={item.q}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
          <p className="muted small-note">
            More answers in the <a href="/help/">help pages</a>.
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
