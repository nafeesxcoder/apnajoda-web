import PageHero from "@/components/PageHero";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Community guidelines · Apnajoda",
  description:
    "The rules for members on Apnajoda: who can join, how to treat people, what is not allowed, and what happens when someone breaks them.",
  path: "/safety/community-guidelines/",
});

export default function CommunityGuidelinesPage() {
  return (
    <>
      <PageHero
        eyebrow="Safety"
        title="Community guidelines"
        text="These guidelines explain how members should behave on Apnajoda, what is not allowed, and what happens when someone breaks the rules. They sit alongside our Terms of Service, and where the two overlap, the Terms apply."
        image="/hero/phones-love.jpg"
        imageAlt="Two cartoon people with phones"
        imageWidth={736}
        imageHeight={736}
        imageSide="left"
      />

      <section className="block">
      <div className="wrap prose">

        <nav className="toc" aria-label="On this page">
          <a href="#who-can-join">Who can join</a>
          <a href="#your-profile">Your profile</a>
          <a href="#how-you-treat-people">How you treat people</a>
          <a href="#not-allowed">What is not allowed</a>
          <a href="#matches">Matches and conversations</a>
          <a href="#when-rules-break">When rules are broken</a>
          <a href="#getting-help">Getting help</a>
        </nav>

        <h2 id="who-can-join">Who can join</h2>
        <p>
          Apnajoda is for adults. You must be at least 18 years old and an Indian resident, and you can have only one
          account. Apnajoda is built for people who are ready for a real relationship, so we ask every member to be
          honest about who they are and what they are looking for.
        </p>
        <p>
          If you believe a minor has created an account, contact us and we will remove it.
        </p>

        <h2 id="your-profile">Your profile</h2>
        <p>Your profile is how other members decide whether to like you, so it needs to be accurate and your own.</p>
        <ul>
          <li>Use only your own photos. Impersonating someone else is not allowed.</li>
          <li>Give truthful information about yourself, including your age.</li>
          <li>Keep your details up to date, such as your city, work and what you are looking for.</li>
          <li>
            Selfie verification is optional. Pro members who are approved get a blue tick, which shows the profile has
            been checked by our team.
          </li>
        </ul>

        <h2 id="how-you-treat-people">How you treat people</h2>
        <p>
          Treat every member with the same respect you would want for yourself. Saying no, or deciding not to continue
          a conversation, is fine. Insulting, threatening or pressuring someone is not.
        </p>
        <ul>
          <li>Do not harass, threaten or abuse other members, in profiles, posts, stories or chats.</li>
          <li>When someone does not want to match or continue talking, accept their answer and move on.</li>
          <li>Do not share another person’s photos, messages or personal details without their consent.</li>
        </ul>

        <h2 id="not-allowed">What is not allowed</h2>
        <p>The following are not allowed anywhere on Apnajoda, including profiles, posts, stories and chats.</p>
        <ul>
          <li>Sexually explicit, violent, hateful or illegal content.</li>
          <li>Scams, spam or commercial solicitation. This includes selling products or services to other members.</li>
          <li>Asking for money, crypto, gift cards, bank details or other financial information.</li>
          <li>Fake accounts, catfishing, or pretending to be someone else.</li>
          <li>Trying to scrape, copy, reverse-engineer or hack the service.</li>
        </ul>
        <div className="callout">
          <p>
            <strong>A money request is a serious warning sign.</strong> If someone asks you for money, crypto, gift cards
            or your financial details, do not send anything, stop the conversation and report them in the app.
          </p>
        </div>

        <h2 id="matches">Matches and conversations</h2>
        <p>
          A conversation opens only when two members like each other. We may filter, review or remove messages and
          content that break these guidelines or our Terms.
        </p>
        <p>
          We recommend keeping early conversations inside Apnajoda until you both feel comfortable. Moving to another
          app very early makes it harder to review a report if something goes wrong.
        </p>

        <h2 id="when-rules-break">When rules are broken</h2>
        <p>
          When a rule is broken, we review the case and may remove content, limit features, or suspend or end an
          account. We can do this with or without notice, as set out in our Terms.
        </p>
        <p>
          We acknowledge every complaint within 24 hours and resolve it within 15 days. A complaint that a photo or post
          shows you in a sexual or intimate way, or that someone is pretending to be you, is acted on within 24 hours.
        </p>
        <p>
          Reports are reviewed privately. The member you report is not notified about the report.{" "}
          <a href="/safety/reporting/">Read how reporting works</a>.
        </p>

        <h2 id="getting-help">Getting help</h2>
        <p>
          To report someone, use the Report option on their profile, post, story or message in the app. If you cannot
          use the app, or you want to make a complaint directly, email our Grievance Officer at{" "}
          <a href="mailto:info@apnajoda.com">info@apnajoda.com</a>.
        </p>
        <p>
          For privacy questions, read our <a href="/privacy.html">Privacy Policy</a>, or the{" "}
          <a href="/safety/privacy-security/">privacy and security</a> guide.
        </p>
      </div>
      </section>
    </>
  );
}
