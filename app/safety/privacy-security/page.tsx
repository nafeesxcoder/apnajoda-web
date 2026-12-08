import PageHero from "@/components/PageHero";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Privacy and security · Apnajoda",
  description:
    "What Apnajoda collects for safety and verification, who we share it with, how long we keep it, how we protect it, and your rights.",
  path: "/safety/privacy-security/",
});

export default function PrivacySecurityPage() {
  return (
    <>
      <PageHero
        eyebrow="Safety"
        title="Privacy and security"
        text={
          <>
            This guide explains what we collect for safety and verification, who we share it with, how long we keep
            it, and what you can do about it. It is a plain summary. The full details are in our{" "}
            <a href="/privacy.html">Privacy Policy</a>.
          </>
        }
        image="/hero/heart-lock.jpg"
        imageAlt="A heart with a lock on a keyboard"
        imageWidth={235}
        imageHeight={157}
      />

      <section className="block">
      <div className="wrap prose">

        <nav className="toc" aria-label="On this page">
          <a href="#selfie-verification">Selfie verification</a>
          <a href="#what-we-collect">What we collect</a>
          <a href="#who-we-share-with">Who we share with</a>
          <a href="#location-and-contacts">Location and contacts</a>
          <a href="#share-links">Family share links</a>
          <a href="#how-long">How long we keep data</a>
          <a href="#security">Security</a>
          <a href="#your-rights">Your rights</a>
          <a href="#children">Children</a>
        </nav>

        <h2 id="selfie-verification">Selfie verification</h2>
        <p>
          Pro members can verify a selfie. We ask you to take a selfie in a random pose, and our team compares it with
          your profile photos to confirm you are a real person.
        </p>
        <p>
          Your verification selfie is never shown to other members. Once it is approved, the blue tick shows on your
          profile while your Pro plan is active. The blue tick goes away when Pro ends.
        </p>

        <h2 id="what-we-collect">What we collect</h2>
        <p>We collect only what we need to run the app, show you relevant people, keep members safe and take payments.</p>
        <ul>
          <li>
            <strong>Account:</strong> your mobile number, a username and a password. Passwords are stored as a hash, never
            in plain text.
          </li>
          <li>
            <strong>Profile:</strong> your first name, age, gender, city, profession, religion, community, bio, hobbies,
            and what you are looking for.
          </li>
          <li>
            <strong>Activity:</strong> likes, matches, chat messages, and the photos, videos and voice notes you send in
            chat.
          </li>
          <li>
            <strong>Device:</strong> browser type, device model and approximate region, used for security and to prevent
            abuse.
          </li>
          <li>
            <strong>Payments:</strong> we do not store your card or bank details. Google Play processes payments and sends
            us a purchase token, an order ID, the product, and your subscription status.
          </li>
        </ul>

        <h2 id="who-we-share-with">Who we share with</h2>
        <p>We share only limited information, with these groups:</p>
        <ul>
          <li>
            <strong>Google Play</strong>, to process and renew your purchases.
          </li>
          <li>
            <strong>Cloud hosting providers</strong>, which host our servers, database and media files under contract.
          </li>
          <li>
            <strong>Twilio</strong>, which sends your mobile number the codes you need to sign in or reset your password.
          </li>
          <li>
            <strong>Resend</strong>, which receives your email address if you sign in by email.
          </li>
          <li>
            <strong>GIPHY</strong>, which receives the words you type when you search for a GIF in chat, and nothing else
            about you.
          </li>
          <li>
            <strong>Browser and phone push services</strong>, run by Google, Apple, Mozilla or Microsoft, which deliver
            the notifications you allow.
          </li>
          <li>
            <strong>Courts and law enforcement</strong>, when the law requires it.
          </li>
        </ul>
        <p>We never sell your data to advertisers.</p>

        <h2 id="location-and-contacts">Location and contacts</h2>
        <p>
          <strong>Location</strong> is optional. We use it only when you choose to share your location in a chat, and only
          with that person.
        </p>
        <p>
          <strong>Contacts</strong> are optional too. If you use “Find friends from contacts”, your phone contacts are sent
          to our server once, to match them against existing members. They are not stored.
        </p>

        <h2 id="share-links">Family share links</h2>
        <p>
          You can share your own profile through a private link, and a member you have matched with can share theirs with
          you. The link shows a limited card: first name, age, city, work, up to three photos, a short about section and
          intent.
        </p>
        <p>
          The card never shows a username, phone number or religion. Each link expires after 7 days.
        </p>

        <h2 id="how-long">How long we keep data</h2>
        <p>
          While your account is active, we keep your account and profile data. When you delete your account, it is hidden
          at once. You can restore it by signing in again within 30 days.
        </p>
        <p>
          After 30 days, your account, profile, photos, verification selfie, likes and matches are permanently deleted,
          along with the photo files on our servers. Messages you sent stay in the other person’s chat history, as they
          do in any messaging app.
        </p>
        <p>
          Payment records, such as the plan, amount, date and payment reference, are kept for 8 years to comply with
          Indian tax law.
        </p>

        <h2 id="security">Security</h2>
        <ul>
          <li>Passwords are hashed with bcrypt.</li>
          <li>Data sent between your device and our servers is encrypted with HTTPS.</li>
          <li>Access to our production systems is restricted.</li>
        </ul>
        <p>
          Keep your password to yourself, and do not share one-time codes with anyone. If you think someone has accessed
          your account, contact us at <a href="mailto:contact@apnajoda.com">contact@apnajoda.com</a> straight away.
        </p>

        <h2 id="your-rights">Your rights</h2>
        <ul>
          <li>Access, correct or delete your data from Profile, then Settings, then Delete Account.</li>
          <li>Request a copy of your data by emailing <a href="mailto:info@apnajoda.com">info@apnajoda.com</a>.</li>
          <li>Withdraw your consent by deleting your account.</li>
          <li>
            Cannot open the app? Email <a href="mailto:info@apnajoda.com">info@apnajoda.com</a> with the subject “Delete my
            account” from your registered mobile number or email. We delete your account and its data within 30 days.
          </li>
          <li>
            If we do not resolve your concern, you can complain to the Data Protection Board of India.
          </li>
        </ul>

        <h2 id="children">Children</h2>
        <p>
          Apnajoda is for adults aged 18 and above. We do not knowingly collect data from minors. If you believe a minor
          has created an account, contact us and we will remove it.
        </p>
      </div>
      </section>
    </>
  );
}
