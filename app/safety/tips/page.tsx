import PageHero from "@/components/PageHero";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Safety tips · Apnajoda",
  description:
    "Safety tips for meeting someone you met on Apnajoda: what to share, how to spot warning signs, and how to plan a first meeting.",
  path: "/safety/tips/",
});

export default function SafetyTipsPage() {
  return (
    <>
      <PageHero
        eyebrow="Safety"
        title="Safety tips"
        text="Meeting someone from an app can be exciting and a little uncertain. These tips cover each stage, from your first look at a profile to the day you meet, so you stay in control at every step."
        image="/hero/couple-laptops.jpg"
        imageAlt="A man and a woman using laptops"
        imageWidth={648}
        imageHeight={432}
      />

      <section className="block">
      <div className="wrap prose">

        <nav className="toc" aria-label="On this page">
          <a href="#before-you-match">Before you match</a>
          <a href="#while-you-chat">While you chat</a>
          <a href="#before-you-meet">Before you meet</a>
          <a href="#on-the-day">On the day</a>
          <a href="#after-the-date">After the date</a>
          <a href="#when-unsafe">When something feels wrong</a>
        </nav>

        <h2 id="before-you-match">Before you match</h2>
        <p>
          Your profile is the first thing people see. Share enough to show who you are, but leave out anything you
          would not want a stranger to know, such as your home address, your daily routine or your exact workplace.
        </p>
        <ul>
          <li>Use clear photos of yourself, and make sure they are your own.</li>
          <li>Check that a profile holds together. The photos, age, work and what they say should match.</li>
          <li>If a profile feels off, trust that feeling, and report it.</li>
        </ul>

        <h2 id="while-you-chat">While you chat</h2>
        <p>
          Take your time. There is no need to rush into phone calls, video chats or meeting in person. A good match
          will respect your pace.
        </p>

        <h3>Keep the conversation in Apnajoda at first</h3>
        <p>
          Early conversations inside the app keep your chats reviewable if something goes wrong. Share your phone
          number or social handles only when you choose to, and only with someone you trust.
        </p>

        <h3>Watch for money requests</h3>
        <p>
          Never send money, crypto, gift cards or financial details to anyone you meet here, however urgent or believable
          the story sounds. Stop the conversation and report it.
        </p>

        <h3>Notice pressure</h3>
        <p>Be careful with anyone who:</p>
        <ul>
          <li>pushes you to meet quickly, or to move somewhere private;</li>
          <li>asks you to keep things secret;</li>
          <li>asks for private photos or personal information;</li>
          <li>makes you feel guilty for saying no.</li>
        </ul>

        <h3>Protect your personal details</h3>
        <p>
          Do not share your password, one-time codes, bank details, passport or other ID with anyone. Keep your exact
          address private until you know someone well and trust them.
        </p>

        <h2 id="before-you-meet">Before you meet</h2>
        <p>
          A first meeting should be simple, public and easy to leave. Make these choices before you set out, not on the
          way.
        </p>
        <ul>
          <li>Choose a public place you already know well, such as a café or a busy restaurant.</li>
          <li>Share only the general area with your match until trust is built, not your exact address.</li>
          <li>Tell a friend or family member who you are meeting, where and when. Agree when you will check in with them.</li>
          <li>Arrange your own travel to and from the meeting, so you can leave whenever you want.</li>
          <li>Keep your phone charged, and make sure someone can reach you during the day.</li>
        </ul>
        <div className="callout">
          <p>
            <strong>Use your own judgment.</strong> Apnajoda helps adults meet, but we do not guarantee a match or any
            particular outcome, and we are not responsible for the conduct of any member. Meet in public places, and
            trust yourself.
          </p>
        </div>

        <h2 id="on-the-day">On the day</h2>
        <p>
          Trust your instincts. If you feel uncomfortable at any point, you can leave, end the meeting and contact
          someone you trust. You do not need to explain yourself to anyone.
        </p>
        <ul>
          <li>Do not go to a private place, such as someone’s home or a hotel room, on a first meeting.</li>
          <li>Keep an eye on your drink, and do not drink so much that you lose track of where you are.</li>
          <li>Let your friend know when you have arrived, and again when you are heading home.</li>
        </ul>

        <h2 id="after-the-date">After the date</h2>
        <p>
          If the date did not go well, or the person behaved badly, you can unmatch or block them in the app. Blocking
          removes a member quietly from your app, and they are hidden from discovery. You can also report them.
        </p>
        <p>
          If someone followed you, threatened you or made you feel unsafe, report them in the app, and contact the
          police or your local emergency number. Keep any messages, photos or screenshots, as they help when we review
          the case.
        </p>

        <h2 id="when-unsafe">When something feels wrong</h2>
        <p>
          If you are in immediate danger, call your local emergency number first. In India, dial 112. Then report the
          member in the app so that our team can review the case. The Safety Center in the app also has an emergency
          help option.
        </p>
        <p>
          You can read how reporting works in <a href="/safety/reporting/">Reporting and blocking</a>, and what we keep
          about you in <a href="/safety/privacy-security/">Privacy and security</a>.
        </p>
      </div>
      </section>
    </>
  );
}
