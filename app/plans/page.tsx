import PageHero from "@/components/PageHero";
import { pageMetadata } from "@/lib/seo";

import SiteIcon, { type SiteIconName } from "@/components/SiteIcon";

export const metadata = pageMetadata({
  title: "Plus and Pro plans · Apnajoda",
  description:
    "Apnajoda is free to join. Plus and Pro add more likes, more reach and a blue tick, bought inside the Android app through Google Play.",
  path: "/plans/",
});

const PLAY_URL = "https://play.google.com/store/apps/details?id=com.apnajoda.app";

const TIERS: {
  id: "free" | "plus" | "pro";
  name: string;
  icon: SiteIconName;
  tagline: string;
  price: string;
  points: string[];
}[] = [
  {
    id: "free",
    name: "Free",
    icon: "seedling",
    tagline: "Start here, with no payment.",
    price: "₹0",
    points: ["Create a profile and see people", "5 likes a day", "Match and chat"],
  },
  {
    id: "plus",
    name: "Plus",
    icon: "gem",
    tagline: "More likes and more reach.",
    price: "₹99 for 30 days",
    points: [
      "Unlimited likes",
      "See everyone who liked you",
      "Age filter",
      "1 Boost and 2 Super Likes every week",
    ],
  },
  {
    id: "pro",
    name: "Pro",
    icon: "crown",
    tagline: "For the most active members.",
    price: "₹249 for 30 days",
    points: [
      "Everything in Plus",
      "3 Boosts and 5 Super Likes every week",
      "Blue tick once your selfie is approved",
    ],
  },
];

const COMPARE: { feature: string; free: string; plus: string; pro: string }[] = [
  { feature: "Price", free: "₹0", plus: "₹99 for 30 days", pro: "₹249 for 30 days" },
  { feature: "Likes", free: "5 a day", plus: "Unlimited", pro: "Unlimited" },
  { feature: "See who liked you", free: "Not included", plus: "Yes", pro: "Yes" },
  { feature: "Age filter", free: "Not included", plus: "Yes", pro: "Yes" },
  { feature: "Boosts each week", free: "Not included", plus: "1", pro: "3" },
  { feature: "Super Likes each week", free: "Not included", plus: "2", pro: "5" },
  { feature: "Blue tick", free: "Not included", plus: "Not included", pro: "Yes, once your selfie is approved" },
  { feature: "Renewal", free: "None", plus: "Every 30 days", pro: "Every 30 days" },
];

const PLUS_FEATURES: { icon: SiteIconName; title: string; text: string }[] = [
  {
    icon: "heart",
    title: "Unlimited likes",
    text: "Free members get 5 likes a day. Plus removes that limit, so you can keep liking the people who fit what you are looking for.",
  },
  {
    icon: "eye",
    title: "See who likes you",
    text: "Open the list of everyone who has already liked you, so you know who is interested before you swipe.",
  },
  {
    icon: "sliders",
    title: "Age filter",
    text: "Set the age range of the people you see, so the deck stays close to the ages you are looking for.",
  },
  {
    icon: "lift",
    title: "Boosts and Super Likes",
    text: "Every week you get 1 Boost and 2 Super Likes. A Boost moves your profile to the top of the deck for 30 minutes. Use a Super Like when someone stands out to you.",
  },
];

const PRO_FEATURES: { icon: SiteIconName; title: string; text: string }[] = [
  {
    icon: "star",
    title: "More Boosts and Super Likes",
    text: "Pro gives you 3 Boosts and 5 Super Likes every week, on top of everything in Plus.",
  },
  {
    icon: "verified",
    title: "Blue tick",
    text: "Get Pro, then verify your selfie in the app. Our team reviews it, and the blue tick shows on your profile once it is approved.",
  },
];

const PACKS: { icon: SiteIconName; name: string; detail: string; price: string }[] = [
  { icon: "lift", name: "1 Boost", detail: "Moves your profile to the top of the deck for 30 minutes.", price: "₹49" },
  { icon: "gift", name: "5 Boosts", detail: "Save ₹46 compared with buying them one at a time.", price: "₹199" },
  { icon: "star", name: "1 Super Like", detail: "Stand out to one person with a single super like.", price: "₹29" },
  { icon: "gift", name: "5 Super Likes", detail: "Save ₹26 compared with buying them one at a time.", price: "₹119" },
];

const BILLING: { icon: SiteIconName; title: string; text: string }[] = [
  {
    icon: "renew",
    title: "Renews every 30 days",
    text: "Plus and Pro renew automatically every 30 days through Google Play until you cancel.",
  },
  {
    icon: "card",
    title: "Paid through Google Play",
    text: "Payments are handled by Google Play, using the payment methods in your Google Play account. This website does not take payments.",
  },
  {
    icon: "cancel",
    title: "Cancel any time",
    text: "Cancel in Google Play at any time. Cancelling stops the next renewal.",
  },
];

export default function PlansPage() {
  return (
    <>
      <PageHero
        eyebrow="Plans"
        title={
          <>
            Subscriptions
            <br />
            that fit how you date.
          </>
        }
        text="Free to join and use. Plus and Pro are optional extras, bought inside the Android app through Google Play."
        actions={
          <>
            <a className="button dark big" href="#tiers">
              See the tiers
            </a>
            <a className="button gray big" href="/download/">
              Get the app
            </a>
          </>
        }
        image="/hero/laptop-heart.jpg"
        imageAlt="A laptop with hearts on the screen"
        imageWidth={735}
        imageHeight={490}
      />

      <section className="block" id="tiers">
        <div className="wrap">
          <div className="intro">
            <h2>Free, Plus or Pro</h2>
            <p className="lead muted">Prices are in Indian Rupees and include applicable GST.</p>
          </div>
          <div className="glass-stage">
            <div className="plan-grid">
              {TIERS.map((tier) => (
                <article className="glass" key={tier.id}>
                  <SiteIcon name={tier.icon} />
                  <h3>{tier.name}</h3>
                  <p className="plan-tagline">{tier.tagline}</p>
                  <p className="price">{tier.price}</p>
                  <ul className="checks">
                    {tier.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                  {tier.id === "free" ? (
                    <p className="plan-note">Free to join and use.</p>
                  ) : (
                    <p style={{ marginTop: 14 }}>
                      <a href={`#${tier.id}`}>Learn more →</a>
                    </p>
                  )}
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="block" id="compare">
        <div className="wrap">
          <div className="intro">
            <h2>Compare the tiers</h2>
            <p className="lead muted">What each plan includes, side by side.</p>
          </div>
          <div className="glass compare-wrap">
            <table>
              <thead>
                <tr>
                  <th>Feature</th>
                  <th>Free</th>
                  <th>Plus</th>
                  <th>Pro</th>
                </tr>
              </thead>
              <tbody>
                {COMPARE.map((row) => (
                  <tr key={row.feature}>
                    <td>
                      <strong>{row.feature}</strong>
                    </td>
                    <td>{row.free}</td>
                    <td>{row.plus}</td>
                    <td>{row.pro}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="block" id="plus">
        <div className="wrap">
          <div className="intro">
            <h2>Plus</h2>
            <p className="lead muted">₹99 for 30 days. Everything in Free, and more.</p>
          </div>
          <div className="glass-stage">
            <div className="detail-grid">
              {PLUS_FEATURES.map((feature) => (
                <article className="glass" key={feature.title}>
                  <SiteIcon name={feature.icon} />
                  <h3>{feature.title}</h3>
                  <p>{feature.text}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="block" id="pro">
        <div className="wrap">
          <div className="intro">
            <h2>Pro</h2>
            <p className="lead muted">₹249 for 30 days. Everything in Plus, and more.</p>
          </div>
          <div className="glass-stage">
            <div className="detail-grid">
              {PRO_FEATURES.map((feature) => (
                <article className="glass" key={feature.title}>
                  <SiteIcon name={feature.icon} />
                  <h3>{feature.title}</h3>
                  <p>{feature.text}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="block" id="packs">
        <div className="wrap">
          <div className="intro">
            <h2>Boosts and Super Likes</h2>
            <p className="lead muted">One-time packs, for when you want a little more reach. They do not renew.</p>
          </div>
          <div className="glass-stage">
            <div className="steps-grid">
              {PACKS.map((pack) => (
                <article className="glass" key={pack.name}>
                  <SiteIcon name={pack.icon} />
                  <h3>{pack.name}</h3>
                  <p>{pack.detail}</p>
                  <p className="price">{pack.price}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="block" id="billing">
        <div className="wrap">
          <div className="intro">
            <h2>How billing works</h2>
            <p className="lead muted">Plus and Pro are subscriptions. Here is what to expect.</p>
          </div>
          <div className="glass-stage">
            <div className="plan-grid">
              {BILLING.map((item) => (
                <article className="glass" key={item.title}>
                  <SiteIcon name={item.icon} />
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </div>
          <p className="muted small-note centered">
            <a href="/pricing.html">Full pricing and terms</a> · <a href="/refund.html">Refund and cancellation</a>
          </p>
        </div>
      </section>

      <section className="block centered">
        <div className="wrap">
          <h2>Questions about plans?</h2>
          <p className="muted">Read about billing, cancelling and the blue tick in our help pages.</p>
          <div className="actions">
            <a className="button gray big" href="/help/">
              Visit help
            </a>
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
