import PageHero from "@/components/PageHero";
import { pageMetadata } from "@/lib/seo";

import HelpSearch, { type HelpItem } from "@/components/HelpSearch";
import SiteIcon, { type SiteIconName } from "@/components/SiteIcon";

export const metadata = pageMetadata({
  title: "Help and support · Apnajoda",
  description:
    "Answers about your account, profile, verification, Plus and Pro, payments, safety, privacy and the app, with a search box.",
  path: "/help/",
});

type Category = {
  id: string;
  icon: SiteIconName;
  title: string;
  intro: string;
  items: { question: string; answer: string }[];
};

const CATEGORIES: Category[] = [
  {
    id: "account",
    icon: "key",
    title: "Account and sign-in",
    intro: "Joining Apnajoda, signing in, and getting back into your account.",
    items: [
      {
        question: "Who can use Apnajoda?",
        answer:
          "You must be at least 18 years old and an Indian resident. Each person can have one account, and every member must be a real person using their own details.",
      },
      {
        question: "How do I sign in?",
        answer:
          "Sign in with the mobile number or email you used to create your account. We send a code to confirm it is you, and you enter it in the app.",
      },
      {
        question: "I forgot my password. What do I do?",
        answer:
          "Use the password reset option on the sign-in screen. We send a code to your mobile number, or to your email if you sign in by email, so you can choose a new password.",
      },
      {
        question: "Can I get my account back after I delete it?",
        answer:
          "Yes, within 30 days. Sign in again within 30 days and your account is restored. After 30 days it is permanently deleted, and it cannot be recovered.",
      },
    ],
  },
  {
    id: "profile",
    icon: "idcard",
    title: "Profile and photos",
    intro: "What goes on your profile, and how to share it safely.",
    items: [
      {
        question: "What information goes on my profile?",
        answer:
          "Your first name, age, gender, city, profession, religion, community, bio and hobbies, and what you are looking for, such as marriage or a long-term relationship. You can also answer the Intent Passport questions about timeline, children, family and relocation.",
      },
      {
        question: "Can I use photos of someone else?",
        answer:
          "No. Use only your own photos. Impersonating someone else is not allowed, and a profile that does not belong to its owner can be removed.",
      },
      {
        question: "Who can see my profile?",
        answer:
          "Profiles, posts, stories and chats are private, and search engines do not index them. You can read more in Safety, under Privacy and security.",
      },
      {
        question: "Can I share my profile with my family?",
        answer:
          "Yes. You can create a private share link. It shows a limited card with your first name, age, city, work, up to three photos, a short about section and your intent. It never shows your username, phone number or religion, and it expires after 7 days.",
      },
    ],
  },
  {
    id: "verification",
    icon: "verified",
    title: "Verification and blue tick",
    intro: "How selfie verification works, and what the blue tick means.",
    items: [
      {
        question: "What is selfie verification?",
        answer:
          "Pro members can take a selfie in a random pose. Our team compares it with your profile photos to confirm you are a real person. Your verification selfie is never shown to other members.",
      },
      {
        question: "How do I get the blue tick?",
        answer:
          "Get Pro, then verify your selfie in the app. Once it is approved, the blue tick shows on your profile while Pro is active. It goes away when Pro ends.",
      },
      {
        question: "Does the blue tick cost extra?",
        answer: "No. The blue tick comes with the Pro plan, once your selfie verification is approved.",
      },
    ],
  },
  {
    id: "matches",
    icon: "chat",
    title: "Matches and chat",
    intro: "Likes, matches, chats, posts, stories and games.",
    items: [
      {
        question: "How do I match with someone?",
        answer:
          "A conversation opens only when two members like each other. Until then, you can browse people and like the ones you are interested in.",
      },
      {
        question: "How many likes do I get for free?",
        answer: "Free members get 5 likes a day. Plus and Pro have unlimited likes.",
      },
      {
        question: "What can I send in chat?",
        answer:
          "You can send text, photos, videos, voice notes and GIFs. You can also share your location, which is optional, and it is shared only with the person you are chatting with.",
      },
      {
        question: "Can I unmatch someone?",
        answer: "Yes, at any time. Unmatching ends the match.",
      },
      {
        question: "What are posts and stories?",
        answer:
          "Posts let you share with the people you match with, and you can like or comment on what they share. A story is a photo or a text that stays up for 24 hours, and your matches can react or reply.",
      },
      {
        question: "Can I play games with a match?",
        answer: "Yes. You can invite a match to play a game together, in a room you both can join.",
      },
    ],
  },
  {
    id: "plans",
    icon: "gem",
    title: "Plus, Pro and Boosts",
    intro: "What each plan includes, and how Boosts and Super Likes work.",
    items: [
      {
        question: "Is Apnajoda free?",
        answer:
          "Yes. You can create a profile, see people, like, match and chat for free. Plus and Pro are optional extras.",
      },
      {
        question: "What is Plus?",
        answer:
          "Plus costs ₹99 for 30 days. It gives you unlimited likes, a list of everyone who has liked you, an age filter, and 1 Boost and 2 Super Likes every week.",
      },
      {
        question: "What is Pro?",
        answer:
          "Pro costs ₹249 for 30 days. It includes everything in Plus, plus 3 Boosts and 5 Super Likes every week, and the blue tick once your selfie verification is approved.",
      },
      {
        question: "What does a Boost do?",
        answer: "A Boost moves your profile to the top of the deck for 30 minutes.",
      },
      {
        question: "When should I use a Super Like?",
        answer: "Use a Super Like when someone stands out to you.",
      },
      {
        question: "When do my weekly Boosts and Super Likes arrive?",
        answer: "They are added each Monday while your plan is active.",
      },
      {
        question: "Are Boosts and Super Likes refundable?",
        answer:
          "No. Boosts and Super Likes are used up when you use them, so once used they are not refunded.",
      },
    ],
  },
  {
    id: "payments",
    icon: "receipt",
    title: "Payments and refunds",
    intro: "How you pay, how to cancel, and how refunds work.",
    items: [
      {
        question: "Where do I pay?",
        answer:
          "Plus, Pro and the Boost and Super Like packs are bought inside the Android app, through Google Play, in Indian Rupees. Prices include GST where it applies. This website does not take payments.",
      },
      {
        question: "How do I cancel Plus or Pro?",
        answer:
          "Cancel in Google Play, under your subscriptions. Cancelling stops the next renewal, and your plan stays active until the current period ends.",
      },
      {
        question: "Do my plans renew automatically?",
        answer:
          "Yes. Plus and Pro run for 30 days and renew through Google Play every 30 days until you cancel.",
      },
      {
        question: "How do I get a refund?",
        answer:
          "Read our Refund and Cancellation Policy first, then contact us if you need help with a payment. Boosts and Super Likes that have already been used are not refunded.",
      },
    ],
  },
  {
    id: "safety",
    icon: "flag",
    title: "Safety and reporting",
    intro: "Reporting, blocking, and what to do if you feel unsafe.",
    items: [
      {
        question: "How do I report someone?",
        answer:
          "Tap Report on the profile, post, story or message, choose the reason that fits best, and add details if you can. The full steps are in Safety, under Reporting and blocking.",
      },
      {
        question: "How do I block someone?",
        answer:
          "Blocking removes the member quietly from your app, and they are hidden from discovery. You do not need to report someone to block them.",
      },
      {
        question: "How long do reports take?",
        answer:
          "We acknowledge every complaint within 24 hours and resolve it within 15 days. A complaint that a photo or post shows you in a sexual or intimate way, or that someone is pretending to be you, is acted on within 24 hours.",
      },
      {
        question: "What if I am in danger?",
        answer:
          "Call your local emergency number first. In India, dial 112. Then report the member in the app, so our team can review the case.",
      },
    ],
  },
  {
    id: "privacy",
    icon: "lock",
    title: "Privacy and your data",
    intro: "What we keep, how long we keep it, and your rights.",
    items: [
      {
        question: "Do you sell my data?",
        answer: "No. We never sell your data to advertisers.",
      },
      {
        question: "How long do you keep my data?",
        answer:
          "While your account is active, we keep your account and profile data. After you delete your account and 30 days pass, it is permanently deleted. Payment records are kept for 8 years to comply with Indian tax law.",
      },
      {
        question: "Can I get a copy of my data?",
        answer:
          "Yes. Email info@apnajoda.com and ask for a copy of your data. You can also correct or delete your data from Profile, then Settings.",
      },
      {
        question: "Where can I read the full policy?",
        answer: "Our Privacy Policy explains everything in full, including who we share data with and why.",
      },
    ],
  },
  {
    id: "app",
    icon: "bell",
    title: "App and notifications",
    intro: "Notifications, using Apnajoda in a browser, and the Android app.",
    items: [
      {
        question: "How do I get notifications?",
        answer:
          "Notifications are optional. If you allow them in your browser or phone settings, we send you new matches, new messages and your daily picks.",
      },
      {
        question: "Can I use Apnajoda in a browser?",
        answer: "Yes. The browser version is at apnajoda.com/app. The Android app is on Google Play.",
      },
      {
        question: "The app will not open. What should I do?",
        answer:
          "Try the browser version at apnajoda.com/app. If the Android app still does not open, email contact@apnajoda.com with your phone model and what you see.",
      },
    ],
  },
  {
    id: "delete",
    icon: "trash",
    title: "Deleting your account",
    intro: "How to delete your account, and what is removed.",
    items: [
      {
        question: "How do I delete my account?",
        answer:
          "Go to Profile, then Settings, then Delete Account. Your account is hidden at once. You can also use the account deletion page on our website.",
      },
      {
        question: "I cannot open the app. How do I delete my account?",
        answer:
          "Email info@apnajoda.com with the subject “Delete my account” from your registered mobile number or email. We delete your account and its data within 30 days.",
      },
      {
        question: "What is deleted?",
        answer:
          "After 30 days, your account, profile, photos, verification selfie, likes and matches are permanently deleted. Messages you sent stay in the other person’s chat history, as they do in any messaging app.",
      },
    ],
  },
];

const SEARCH_ITEMS: HelpItem[] = CATEGORIES.flatMap((category) =>
  category.items.map((item) => ({ question: item.question, answer: item.answer, category: category.title })),
);

export default function HelpPage() {
  const browse = (
    <div className="help-page">
      <div role="navigation" aria-label="Topics">
        <p className="eyebrow">Browse by topic</p>
        <div className="topic-list">
          {CATEGORIES.map((category) => (
            <a className="topic-row" href={`#${category.id}`} key={category.id}>
              <SiteIcon name={category.icon} />
              <span>
                <strong>{category.title}</strong>
                <small>{category.items.length} answers</small>
              </span>
              <span className="topic-arrow" aria-hidden="true">
                →
              </span>
            </a>
          ))}
        </div>
      </div>

      {CATEGORIES.map((category) => (
        <section className="faq-section" id={category.id} key={category.id}>
          <div className="faq-head">
            <SiteIcon name={category.icon} />
            <h2>{category.title}</h2>
          </div>
          <p className="muted">{category.intro}</p>
          <div className="faq-list">
            {category.items.map((item) => (
              <details key={item.question}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </section>
      ))}

      <section className="faq-section" id="contact">
        <div className="faq-head">
          <SiteIcon name="mail" />
          <h2>Still need help?</h2>
        </div>
        <p className="muted">Tell us what you need, and we will reply.</p>
        <div className="help-note">
          <SiteIcon name="mail" />
          <p>
            <strong>Support.</strong> Email <a href="mailto:contact@apnajoda.com">contact@apnajoda.com</a> for help
            with your account, a payment or a refund. We reply within 24 hours, Monday to Saturday.
          </p>
        </div>
        <div className="help-note">
          <SiteIcon name="flag" />
          <p>
            <strong>Complaints.</strong> Email our Grievance Officer, Nafees Ahmad, at{" "}
            <a href="mailto:info@apnajoda.com">info@apnajoda.com</a>. The full process is in{" "}
            <a href="/safety/reporting/">Reporting and blocking</a>.
          </p>
        </div>
      </section>
    </div>
  );

  return (
    <>
      <PageHero
        eyebrow="Support"
        title="How can we help?"
        text="Answers about your account, your profile, Plus and Pro, payments, safety, privacy and the app."
        image="/hero/help.jpg"
        imageAlt="We can help, written on a chalkboard"
        imageWidth={482}
        imageHeight={350}
      />

      <HelpSearch items={SEARCH_ITEMS}>{browse}</HelpSearch>
    </>
  );
}
