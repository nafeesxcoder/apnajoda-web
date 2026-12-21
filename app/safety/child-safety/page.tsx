import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Child safety standards · Apnajoda",
  description:
    "Apnajoda prohibits child sexual abuse and exploitation (CSAE) in every form. Read our child safety standards, how we act on them, and how to report a concern.",
  path: "/safety/child-safety/",
});

export default function ChildSafetyPage() {
  return (
    <>
      <section className="block">
      <div className="wrap prose">
        <h1>Child safety standards</h1>
        <p className="lead muted">
          Apnajoda has zero tolerance for child sexual abuse and exploitation (CSAE). This page sets out our standards
          for the Apnajoda app and apnajoda.com, what we do when we find a breach, and how to report a concern.
        </p>

        <nav className="toc" aria-label="On this page">
          <a href="#our-standard">Our standard</a>
          <a href="#who-can-use">Who can use Apnajoda</a>
          <a href="#what-we-do">What we do</a>
          <a href="#how-to-report">How to report</a>
          <a href="#contact">Child safety contact</a>
          <a href="#related">Related pages</a>
        </nav>

        <h2 id="our-standard">Our standard</h2>
        <p>
          Apnajoda prohibits child sexual abuse and exploitation in every form. This applies to the Apnajoda app on
          Google Play and to apnajoda.com. The following are not allowed, anywhere on Apnajoda, including profiles,
          photos, posts, stories, chats and calls:
        </p>
        <ul>
          <li>Child sexual abuse material (CSAM), in any format, including drawings, cartoons and AI-generated images.</li>
          <li>Sexual or sexualised content involving anyone under 18.</li>
          <li>Grooming: any attempt to build trust with a minor for sexual purposes.</li>
          <li>Sextortion, blackmail or threats using sexual images of a minor.</li>
          <li>Child trafficking, or the sexual exploitation of a child in any form.</li>
          <li>Sharing links, invitations or instructions that lead to CSAE material or services.</li>
        </ul>

        <h2 id="who-can-use">Who can use Apnajoda</h2>
        <p>
          Apnajoda is only for adults. Every member must be at least 18 years old. If we believe an account belongs to
          a minor, we remove it.
        </p>

        <h2 id="what-we-do">What we do</h2>
        <p>When we find content or behaviour that breaks this standard, we act straight away:</p>
        <ul>
          <li>We remove the content, and we end the account that posted it or sent it.</li>
          <li>We keep the information the law requires us to keep.</li>
          <li>We report confirmed CSAE to the relevant authorities, as the law requires.</li>
        </ul>

        <h2 id="how-to-report">How to report</h2>
        <p>
          To report a concern in the app, use the Report option on the profile, post, story or message. You can
          also email us at <a href="mailto:contact@apnajoda.com">contact@apnajoda.com</a> with the subject
          &quot;Child safety&quot;. Include the username or a link to the content, if you have it.
        </p>
        <div className="callout">
          <p>
            <strong>If a child is in immediate danger,</strong> contact your local emergency number first. In India,
            dial 112. Then report the matter in the app, so our team can act on it too.
          </p>
        </div>

        <h2 id="contact">Child safety contact</h2>
        <p>
          Our team for child safety issues can be reached at{" "}
          <a href="mailto:contact@apnajoda.com">contact@apnajoda.com</a>. For general complaints, see our{" "}
          <a href="/safety/reporting/">reporting guide</a>.
        </p>

        <h2 id="related">Related pages</h2>
        <p>
          These pages set out the rules that apply to every member, and how we handle reports:{" "}
          <a href="/safety/community-guidelines/">community guidelines</a>,{" "}
          <a href="/safety/reporting/">reporting and blocking</a>, and the{" "}
          <a href="/safety/privacy-security/">privacy and security</a> guide.
        </p>
        <p>
          <em>Last updated: 21 December 2026.</em>
        </p>
      </div>
      </section>
    </>
  );
}
