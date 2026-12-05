import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Plans",
};

const PACKS = [
  { name: "1 Boost", detail: "One boost to reach the top of the deck", price: "₹49" },
  { name: "5 Boosts", detail: "Save ₹46", price: "₹199" },
  { name: "1 Super Like", detail: "Stand out with one super like", price: "₹29" },
  { name: "5 Super Likes", detail: "Save ₹26", price: "₹119" },
];

export default function PlansPage() {
  return (
    <section className="block">
      <div className="wrap">
        <h1>Plans</h1>
        <p className="lead muted">
          Apnajoda is free to join and use. Plus and Pro are optional extras, bought inside the Android app through
          Google Play. Prices are in Indian Rupees and include applicable GST.
        </p>

        <div className="cards">
          <article className="card">
            <h3>Free</h3>
            <p className="price">₹0</p>
            <p>Create a profile, see people, like (5 likes a day), match and chat.</p>
          </article>
          <article className="card">
            <h3>Plus</h3>
            <p className="price">₹99 for 30 days</p>
            <p>Unlimited likes, see everyone who liked you, age filter, 1 Boost and 2 Super Likes every week.</p>
          </article>
          <article className="card">
            <h3>Pro</h3>
            <p className="price">₹249 for 30 days</p>
            <p>
              Everything in Plus, 3 Boosts and 5 Super Likes every week, and the blue tick once your selfie
              verification is approved.
            </p>
          </article>
        </div>

        <h2 style={{ marginTop: 40 }}>Boosts and Super Likes</h2>
        <p className="muted">One-time packs, for when you want a little more reach.</p>
        <table>
          <thead>
            <tr>
              <th>Pack</th>
              <th>Price</th>
            </tr>
          </thead>
          <tbody>
            {PACKS.map((pack) => (
              <tr key={pack.name}>
                <td>
                  <strong>{pack.name}</strong>
                  <br />
                  <span className="muted">{pack.detail}</span>
                </td>
                <td>{pack.price}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <p className="muted" style={{ marginTop: 24 }}>
          Plus and Pro renew automatically every 30 days through Google Play until you cancel. Cancel any time in Google
          Play; cancelling stops the next renewal. This website does not take payments.{" "}
          <a href="/pricing.html">Full pricing and terms</a>
        </p>
      </div>
    </section>
  );
}
