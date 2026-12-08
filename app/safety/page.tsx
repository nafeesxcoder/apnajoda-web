import PageHero from "@/components/PageHero";
import { pageMetadata } from "@/lib/seo";

import SiteIcon, { type SiteIconName } from "@/components/SiteIcon";

export const metadata = pageMetadata({
  title: "Safety and verified profiles · Apnajoda",
  description:
    "How Apnajoda keeps members accountable: verified profiles, private chats, reporting that gets a response, and safety tips for meeting someone.",
  path: "/safety/",
});

const APPROACH: { icon: SiteIconName; eyebrow: string; title: string; text: string }[] = [
  {
    icon: "shield",
    eyebrow: "Verification",
    title: "Verified profiles",
    text: "Pro members can verify a selfie. Our team reviews it, and the blue tick shows once it is approved.",
  },
  {
    icon: "lock",
    eyebrow: "Privacy",
    title: "Private by default",
    text: "Profiles, posts, stories and chats are private, and search engines do not index them.",
  },
  {
    icon: "toggle",
    eyebrow: "Control",
    title: "Block and report",
    text: "Block anyone you do not want to hear from, and report any member, post, story or message in the app.",
  },
  {
    icon: "lifebuoy",
    eyebrow: "Support",
    title: "A team that replies",
    text: "We acknowledge every complaint within 24 hours and resolve it within 15 days.",
  },
];

const GUIDES: { icon: SiteIconName; href: string; title: string; text: string }[] = [
  {
    icon: "chat",
    href: "/safety/community-guidelines/",
    title: "Community guidelines",
    text: "Who can join, how to treat people, what is not allowed, and what happens when someone breaks the rules.",
  },
  {
    icon: "pin",
    href: "/safety/tips/",
    title: "Safety tips",
    text: "What to share, how to spot warning signs, and how to plan a first meeting that is simple and public.",
  },
  {
    icon: "flag",
    href: "/safety/reporting/",
    title: "Reporting and blocking",
    text: "How to report or block someone, the reasons you can choose, and what happens after you send a report.",
  },
  {
    icon: "lock",
    href: "/safety/privacy-security/",
    title: "Privacy and security",
    text: "What we collect for verification and safety, who we share it with, how long we keep it, and your rights.",
  },
];

export default function SafetyPage() {
  return (
    <>
      <PageHero
        eyebrow="Safety"
        title={
          <>
            Safety comes first,
            <br />
            on the app and off it.
          </>
        }
        text="Verified profiles, private chats and reporting that gets a response. Here is how we keep members accountable, and how you can stay in control."
        actions={
          <>
            <a className="button dark big" href="/safety/tips/">
              Read the safety tips
            </a>
            <a className="button gray big" href="/safety/reporting/">
              How reporting works
            </a>
          </>
        }
        image="/hero/heart-door.jpg"
        imageAlt="A red heart with its door open"
        imageWidth={736}
        imageHeight={729}
        imageSide="left"
      />

      <section className="band">
        <p>Verified · Private · Reported · Supported</p>
      </section>

      <section className="block">
        <div className="wrap prose">
          <h2>How safety works at Apnajoda</h2>
          <p>
            Apnajoda is for serious, family-minded matches, so we ask every member to be honest about who they are and
            what they are looking for. Members must be adults, Indian residents, and must use their own photos. Anyone
            who breaks these rules can be removed.
          </p>
          <p>
            Trust is built in several places. Pro members can verify a selfie, which our team reviews before the blue
            tick appears. Profiles and chats are private, and search engines do not index them. You can block someone at
            any time, and every report is reviewed privately.
          </p>
          <p>
            Safety does not stop when the app closes. Meeting someone for the first time is where most of the risk sits,
            so our safety tips go through each step, from your first message to the day you meet and the time after.
          </p>
        </div>
      </section>

      <section className="block" id="approach">
        <div className="wrap">
          <div className="intro">
            <h2>Four things that work together</h2>
            <p className="lead muted">No single check is enough, so each of these covers a different part of your experience.</p>
          </div>
          <div className="glass-stage">
            <div className="steps-grid">
              {APPROACH.map((item) => (
                <article className="glass" key={item.title}>
                  <SiteIcon name={item.icon} />
                  <p className="eyebrow">{item.eyebrow}</p>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="block" id="guides">
        <div className="wrap">
          <div className="intro">
            <h2>Read the full guides</h2>
            <p className="lead muted">Each guide goes into detail on one topic, with the exact steps and what to expect.</p>
          </div>
          <div className="glass-stage">
            <div className="detail-grid">
              {GUIDES.map((guide) => (
                <article className="glass" key={guide.href}>
                  <SiteIcon name={guide.icon} />
                  <h3>{guide.title}</h3>
                  <p>{guide.text}</p>
                  <p style={{ marginTop: 14 }}>
                    <a href={guide.href}>Read the guide →</a>
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="block centered">
        <div className="wrap">
          <h2>In immediate danger?</h2>
          <p className="muted">
            Contact your local emergency number first. In India, dial 112. Then report the member in the app, so our team
            can act on it.
          </p>
        </div>
      </section>

      <section className="block centered">
        <div className="wrap">
          <h2>Need help now?</h2>
          <p className="muted">Browse our help pages for more answers, or write to us using the details in the guides.</p>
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
            <a className="button dark big" href="https://play.google.com/store/apps/details?id=com.apnajoda.app">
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
