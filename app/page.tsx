import { pageMetadata } from "@/lib/seo";

import { LegacyLinkRedirect } from "@/components/LegacyLinkRedirect";
import SiteIcon, { type SiteIconName } from "@/components/SiteIcon";
import type { CSSProperties } from "react";

export const metadata = pageMetadata({
  title: "Apnajoda: serious, verified dating for India",
  description:
    "Apnajoda is a dating app for serious relationships in India. Verified members, kundli matching and private profiles. Free to join.",
  path: "/",
});

const PLAY_URL = "https://play.google.com/store/apps/details?id=com.apnajoda.app";

const FEATURES: { icon: SiteIconName; title: string; text: string }[] = [
  {
    icon: "eye",
    title: "Find people",
    text: "Swipe through profiles picked for your preferences. Like, pass, or send a super like when someone stands out.",
  },
  {
    icon: "star",
    title: "Kundli matching",
    text: "Add your kundli details and see Gun Milan compatibility before you start a conversation.",
  },
  {
    icon: "heart",
    title: "Matches",
    text: "When two people like each other, Apnajoda shows a match screen, so you know the interest is mutual.",
  },
  {
    icon: "image",
    title: "Posts and stories",
    text: "Share posts with the people you match with. Stories stay up for 24 hours, and your matches can react or reply.",
  },
  {
    icon: "chat",
    title: "Chat",
    text: "Message your matches directly from the app, once you have connected.",
  },
  {
    icon: "toggle",
    title: "Games",
    text: "Play games with a match in a room you both can join. More games are on the way.",
  },
];

const SHOWCASE: { title: string; text: string; image: string; alt: string; flip?: boolean }[] = [
  {
    title: "Find people",
    text: "Swipe through profiles picked for your preferences. Free members get 5 likes a day; Plus and Pro have unlimited likes.",
    image: "/screens/discover.png",
    alt: "The Find People screen in Apnajoda",
  },
  {
    title: "Kundli matching",
    text: "Add your kundli details to see Gun Milan compatibility with the people you are interested in, so family-minded matches start with the right information.",
    image: "/screens/kundli.png",
    alt: "The kundli matching screen in Apnajoda",
    flip: true,
  },
  {
    title: "Chat, posts and games",
    text: "Chat with your matches, share posts and stories, and play games together in a room you both can join.",
    image: "/screens/chat.png",
    alt: "A chat in Apnajoda",
  },
];

const STEPS: { icon: SiteIconName; title: string; text: string }[] = [
  {
    icon: "idcard",
    title: "Create your profile",
    text: "Tell people who you are and what you are looking for.",
  },
  {
    icon: "star",
    title: "Add your kundli",
    text: "Optional. Add your kundli details to see Gun Milan compatibility.",
  },
  {
    icon: "heart",
    title: "Discover people",
    text: "Like, pass or send a super like. Free members get 5 likes a day.",
  },
  {
    icon: "chat",
    title: "Match and talk",
    text: "When you both like each other, it is a match, and you can send a message.",
  },
];

const PLANS: {
  id: string;
  icon: SiteIconName;
  name: string;
  tagline: string;
  price: string;
  points: string[];
  note: string;
}[] = [
  {
    id: "free",
    icon: "seedling",
    name: "Free",
    tagline: "Start here, with no payment.",
    price: "₹0",
    points: ["Create a profile and see people", "5 likes a day", "Match and chat"],
    note: "Free to join and use.",
  },
  {
    id: "plus",
    icon: "gem",
    name: "Plus",
    tagline: "More likes and more reach.",
    price: "₹99 for 30 days",
    points: [
      "Unlimited likes",
      "See everyone who liked you",
      "Age filter",
      "1 Boost and 2 Super Likes every week",
    ],
    note: "Renews every 30 days through Google Play.",
  },
  {
    id: "pro",
    icon: "crown",
    name: "Pro",
    tagline: "For the most active members.",
    price: "₹249 for 30 days",
    points: [
      "Everything in Plus",
      "3 Boosts and 5 Super Likes every week",
      "Blue tick once your selfie is approved",
    ],
    note: "Renews every 30 days through Google Play.",
  },
];

const SAFETY: { icon: SiteIconName; title: string; text: string }[] = [
  {
    icon: "verified",
    title: "Verified profiles",
    text: "Pro members can verify a selfie. Our team reviews it, and the blue tick shows once it is approved.",
  },
  {
    icon: "shield",
    title: "Report and block",
    text: "Report any member, post, story or message in the app. We acknowledge every complaint within 24 hours and resolve it within 15 days.",
  },
  {
    icon: "lock",
    title: "Private by default",
    text: "Profiles, posts, stories and chats are private. Search engines never index them.",
  },
  {
    icon: "lifebuoy",
    title: "Real support",
    text: "Email contact@apnajoda.com. We reply within 24 hours, Monday to Saturday.",
  },
];

// Each word in the moving band carries its icon.
const BAND_ITEMS: { icon: SiteIconName; word: string }[] = [
  { icon: "verified", word: "Verified" },
  { icon: "shield", word: "Serious" },
  { icon: "lock", word: "Private" },
  { icon: "heart", word: "Family-minded" },
];

const FAQ: { q: string; a: string }[] = [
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
    a: "Payments are processed by Google Play, using the payment methods in your Google Play account. Plus and Pro are bought inside the Android app.",
  },
];

export default function Home() {
  return (
    <>
      <LegacyLinkRedirect />

      <section className="home-hero">
        <div className="wrap home-hero-grid">
          <div className="home-hero-copy">
            <p className="page-hero-eyebrow">Serious people · Family-minded</p>
            <h1>
              Serious, verified
              <br />
              dating <em className="hl">for India.</em>
            </h1>
            <p className="lead muted">
              Apnajoda is a dating app for people who want a serious relationship and a match their
              family can respect. Find people you like, check kundli compatibility, and start a
              conversation only once it is a mutual match.
            </p>
            <ul className="home-hero-points">
              <li>
                <strong>Kundli matching.</strong> See Gun Milan compatibility before you start talking.
              </li>
              <li>
                <strong>Mutual matches only.</strong> You can message a member once you both like each
                other.
              </li>
              <li>
                <strong>Private by default.</strong> Profiles, posts, stories and chats are not indexed
                by search engines.
              </li>
            </ul>
            <div className="actions home-hero-actions">
              <a className="button big" href="/download/">
                Get the app
              </a>
              <a className="button gray big" href="/app/">
                Create account
              </a>
            </div>
            <p className="home-hero-note">Available on Google Play. Free members get 5 likes a day.</p>
          </div>
          <div className="home-hero-visual">
            <div className="home-stack">
              <img
                className="hs-1"
                src="/hero/couple-laptops.jpg"
                alt="A man and a woman using laptops"
                width={648}
                height={432}
              />
              <img
                className="hs-3"
                src="/hero/phones-love.jpg"
                alt="Two people messaging each other on their phones"
                width={736}
                height={736}
              />
              <img
                className="hs-2"
                src="/hero/woman-messaging.jpg"
                alt="A woman smiling while she messages on her phone"
                width={736}
                height={736}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="statement">
        <p>Serious people.</p>
        <p>Verified profiles.</p>
        <p>Family-minded matches.</p>
      </section>

      <section className="block" id="product">
        <div className="wrap">
          <div className="intro">
            <h2>Everything you need, in one app</h2>
            <p className="lead muted">Find people, see how your kundli matches, and talk once you are a match.</p>
          </div>
          <div className="glass-stage">
            <div className="cards flow">
              {FEATURES.map((feature) => (
                <article className="glass card-spot feature-card" data-fx="spot" key={feature.title}>
                  <SiteIcon name={feature.icon} />
                  <h3>{feature.title}</h3>
                  <p>{feature.text}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {SHOWCASE.map((row) => (
        <section className="block" key={row.title}>
          <div className={row.flip ? "wrap feature-row flip" : "wrap feature-row"}>
            <div className="feature-text">
              <h2>{row.title}</h2>
              <p className="muted">{row.text}</p>
            </div>
            <div className="feature-media">
              <img src={row.image} alt={row.alt} width={540} height={960} />
            </div>
          </div>
        </section>
      ))}

      <section className="block">
        <div className="wrap">
          <div className="intro">
            <h2>How it works</h2>
            <p className="lead muted">From sign-up to your first match, in four steps.</p>
          </div>
          <div className="glass-stage">
            <div className="steps-grid">
              {STEPS.map((step, index) => (
                <article className="glass card-step" key={step.title}>
                  <SiteIcon name={step.icon} />
                  <p className="eyebrow">Step {index + 1}</p>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="block">
        <div className="wrap">
          <div className="intro">
            <h2>Free, Plus or Pro</h2>
            <p className="lead muted">
              Apnajoda is free to join and use. Plus and Pro are optional extras, bought inside the Android app through
              Google Play.
            </p>
          </div>
          <div className="glass-stage">
            <div className="plan-grid">
              {PLANS.map((plan) => (
                <article className="glass card-tier" data-fx="tilt" key={plan.id}>
                  <SiteIcon name={plan.icon} />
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
            Prices are in Indian Rupees and include applicable GST. <a href="/plans/">Compare the plans</a>
          </p>
        </div>
      </section>

      <section className="block">
        <div className="wrap">
          <div className="intro">
            <h2>Built for safety</h2>
            <p className="lead muted">Verification, privacy and reporting that work in the app.</p>
          </div>
          <div className="glass-stage">
            <div className="steps-grid">
              {SAFETY.map((item) => (
                <article className="glass card-stamp" key={item.title}>
                  <SiteIcon name={item.icon} />
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </div>
          <p className="muted small-note centered">
            <a href="/safety/">Read about safety at Apnajoda</a>
          </p>
        </div>
      </section>

      <section className="block">
        <div className="wrap">
          <div className="intro">
            <h2>Use Apnajoda on your phone or computer</h2>
            <p className="lead muted">Join on Android, or open the web app in your browser on a computer.</p>
          </div>
          <div className="glass-stage">
            <div className="detail-grid">
              <article className="glass card-stamp">
                <SiteIcon name="phone" />
                <h3>Android app</h3>
                <p>Get Apnajoda on Google Play. Plus and Pro are bought inside the app.</p>
                <p style={{ marginTop: 14 }}>
                  <a href={PLAY_URL}>Get it on Google Play →</a>
                </p>
              </article>
              <article className="glass card-stamp">
                <SiteIcon name="monitor" />
                <h3>Computer</h3>
                <p>Open Apnajoda in your browser on a computer and sign in to the web app.</p>
                <p style={{ marginTop: 14 }}>
                  <a href="/desktop/">Use Apnajoda on your computer →</a>
                </p>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section className="block" id="events">
        <div className="wrap">
          <div className="intro">
            <h2>Events</h2>
          </div>
          <div className="glass-stage">
            <div className="glass">
              <SiteIcon name="calendar" />
              <h3>Coming soon</h3>
              <p>Events for members will be listed here once they are ready.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="block">
        <div className="wrap">
          <div className="intro">
            <h2>Common questions</h2>
          </div>
          <div className="faq-list">
            {FAQ.map((item) => (
              <details key={item.q}>
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
          <p className="muted small-note">
            More answers in the <a href="/help/">help center</a>.
          </p>
        </div>
      </section>

      <section className="band" aria-label="Verified, serious, private, family-minded">
        <div className="marquee">
          <div className="marquee-track">
            <p>
              {BAND_ITEMS.map((item, index) => (
                <span key={item.word} className="band-item" style={{ "--i": index } as CSSProperties}>
                  <SiteIcon name={item.icon} />
                  {item.word}
                </span>
              ))}
            </p>
            <p aria-hidden="true">
              {BAND_ITEMS.map((item, index) => (
                <span key={item.word} className="band-item" style={{ "--i": index } as CSSProperties}>
                  <SiteIcon name={item.icon} />
                  {item.word}
                </span>
              ))}
            </p>
          </div>
        </div>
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
