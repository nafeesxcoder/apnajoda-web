import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Help",
};

const FAQ = [
  {
    q: "Is Apnajoda free?",
    a: "Yes. You can create a profile, see people, like, match and chat for free. Plus and Pro are optional extras.",
  },
  {
    q: "How do I cancel Plus or Pro?",
    a: "Cancel in Google Play, under your subscriptions. Cancelling stops the next renewal, and your plan stays active until the current period ends.",
  },
  {
    q: "How do I get a refund?",
    a: "Read our Refund & Cancellation Policy, then contact us if you need help with a payment.",
  },
  {
    q: "How do I get the blue tick?",
    a: "Get Pro, then verify your selfie in the app. Once it is approved, the blue tick shows on your profile.",
  },
  {
    q: "Where do I pay?",
    a: "Payments are processed by Google Play, using the payment methods in your Google Play account. Premium is bought inside the Android app.",
  },
  {
    q: "How do I delete my account?",
    a: "Use the account deletion page, or email info@apnajoda.com with the subject 'Delete my account'.",
  },
  {
    q: "How do I contact support?",
    a: "Email contact@apnajoda.com for help with your account, a payment or a refund. We reply within 24 hours, Monday to Saturday.",
  },
];

export default function HelpPage() {
  return (
    <section className="block">
      <div className="wrap">
        <h1>Help</h1>
        <p className="lead muted">Answers to the questions we are asked most.</p>

        {FAQ.map((item) => (
          <details key={item.q}>
            <summary>{item.q}</summary>
            <p>{item.a}</p>
          </details>
        ))}

        <p className="muted" style={{ marginTop: 24 }}>
          Still stuck? <a href="/contact.html">Contact us</a>, or read the <a href="/terms.html">Terms of Service</a>.
        </p>
      </div>
    </section>
  );
}
