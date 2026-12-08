import PageHero from "@/components/PageHero";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Reporting and blocking · Apnajoda",
  description:
    "How to report or block a member, post, story or message on Apnajoda, the reasons you can choose, and what happens after you report.",
  path: "/safety/reporting/",
});

export default function ReportingPage() {
  return (
    <>
      <PageHero
        eyebrow="Safety"
        title="Reporting and blocking"
        text="You can report or block a member, a post, a story or a message from inside the app. This guide explains how to do it, what the reasons mean, and what happens after you send a report."
        image="/hero/help.jpg"
        imageAlt="We can help, written on a chalkboard"
        imageWidth={482}
        imageHeight={350}
        imageSide="left"
      />

      <section className="block">
      <div className="wrap prose">

        <nav className="toc" aria-label="On this page">
          <a href="#how-to-report">How to report</a>
          <a href="#reasons">Reasons you can choose</a>
          <a href="#what-happens">What happens next</a>
          <a href="#blocking">Blocking and unmatching</a>
          <a href="#outside-the-app">Complaints outside the app</a>
        </nav>

        <h2 id="how-to-report">How to report</h2>
        <p>You do not need to prove anything before you report. If you are unsure whether something breaks the rules, report it and let our team decide.</p>
        <ol>
          <li>Open the profile, post, story or message you are concerned about.</li>
          <li>Tap Report.</li>
          <li>Choose the reason that fits best. If none fits, choose the option for something else.</li>
          <li>Add a few details if you can, such as what happened and when. This helps our team review the case.</li>
        </ol>

        <h2 id="reasons">Reasons you can choose</h2>
        <p>When you report a post, story or profile, you can choose from reasons such as:</p>
        <ul>
          <li>
            <strong>Spam</strong>, for repeated, unwanted or promotional content.
          </li>
          <li>
            <strong>Nudity or sexual content</strong>, for explicit images or sexual messages you did not ask for.
          </li>
          <li>
            <strong>Harassment or bullying</strong>, for threats, insults, pressure or repeated unwanted contact.
          </li>
          <li>
            <strong>Hate speech</strong>, for content that attacks people because of who they are.
          </li>
          <li>
            <strong>Fake account or scam</strong>, for someone pretending to be another person, or asking for money or
            financial details.
          </li>
          <li>
            <strong>Something else</strong>, for anything that does not fit the reasons above.
          </li>
        </ul>

        <h2 id="what-happens">What happens next</h2>
        <p>
          Your report is stored and reviewed privately. The member you report is not notified about the report.
        </p>
        <p>
          We acknowledge every complaint within 24 hours and resolve it within 15 days. A complaint that a photo or post
          shows you in a sexual or intimate way, or that someone is pretending to be you, is acted on within 24 hours.
        </p>
        <p>Depending on what we find, we may:</p>
        <ul>
          <li>remove a post, story, photo or message;</li>
          <li>limit or suspend an account, or end it;</li>
          <li>ask a member to verify their identity again before they can continue;</li>
          <li>freeze payment activity while we review a money-related report.</li>
        </ul>
        <p>
          If you have screenshots or other evidence, keep them. They help our team review the case, and we may ask for
          them.
        </p>

        <h2 id="blocking">Blocking and unmatching</h2>
        <p>
          <strong>Block</strong> removes a member quietly from your app, and they are hidden from discovery. You do not
          need to report someone to block them.
        </p>
        <p>
          <strong>Unmatch</strong> ends a match. You can unmatch at any time.
        </p>

        <h2 id="outside-the-app">Complaints outside the app</h2>
        <p>
          If you cannot use the app, or you want to complain about content or another member directly, email our
          Grievance Officer, Nafees Ahmad, at <a href="mailto:info@apnajoda.com">info@apnajoda.com</a>.
        </p>
        <p>
          Please include your username, the username or link you are reporting, and what happened. We acknowledge every
          complaint within 24 hours.
        </p>
        <div className="callout">
          <p>
            <strong>In immediate danger?</strong> Call your local emergency number first. In India, dial 112. Then report
            the member in the app.
          </p>
        </div>
      </div>
      </section>
    </>
  );
}
