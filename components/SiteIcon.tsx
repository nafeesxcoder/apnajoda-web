import type { ReactNode } from "react";

export type SiteIconName =
  | "seedling"
  | "gem"
  | "crown"
  | "heart"
  | "eye"
  | "sliders"
  | "lift"
  | "star"
  | "verified"
  | "gift"
  | "renew"
  | "card"
  | "cancel"
  | "shield"
  | "lock"
  | "toggle"
  | "lifebuoy"
  | "chat"
  | "pin"
  | "battery"
  | "car"
  | "clock"
  | "flag"
  | "key"
  | "idcard"
  | "receipt"
  | "bell"
  | "trash"
  | "mail"
  | "image"
  | "calendar"
  | "phone"
  | "monitor"
  | "play";

// One stroke weight and one 24px grid for every icon, so they read as a single set.
const SHAPES: Record<SiteIconName, ReactNode> = {
  // Free: a seedling, where you start.
  seedling: (
    <>
      <path d="M12 20v-8.5" />
      <path d="M12 12.5c0-3.3 2.2-5.5 6-5.5 0 3.3-2.2 5.5-6 5.5z" />
      <path d="M12 15.5c0-2.8-2-4.8-5.5-4.8 0 2.8 2 4.8 5.5 4.8z" />
      <path d="M7 20h10" />
    </>
  ),
  // Plus: a cut gem.
  gem: (
    <>
      <path d="M7 4h10l4 5.5L12 20 3 9.5z" />
      <path d="M3 9.5h18" />
      <path d="M9 4l3 5.5L15 4" />
    </>
  ),
  // Pro: a crown.
  crown: (
    <>
      <path d="M4 8.5l4.2 3.7L12 6l3.8 6.2L20 8.5 18.5 18h-13z" />
      <path d="M7.5 21h9" />
    </>
  ),
  // Unlimited likes: a heart with a small spark.
  heart: (
    <>
      <path d="M12 20s-7.5-4.5-7.5-10A4.2 4.2 0 0 1 12 7.6 4.2 4.2 0 0 1 19.5 10c0 5.5-7.5 10-7.5 10z" />
      <path d="M20.5 2.5v3M19 4h3" />
    </>
  ),
  // See who likes you: an eye.
  eye: (
    <>
      <path d="M2.5 12C4.6 8.4 8 6.5 12 6.5s7.4 1.9 9.5 5.5c-2.1 3.6-5.5 5.5-9.5 5.5S4.6 15.6 2.5 12z" />
      <circle cx="12" cy="12" r="2.8" />
    </>
  ),
  // Age filter: two sliders.
  sliders: (
    <>
      <path d="M4 7h9M17 7h3M4 17h3M11 17h9" />
      <circle cx="15" cy="7" r="2" />
      <circle cx="9" cy="17" r="2" />
    </>
  ),
  // Boost: two chevrons lifting you to the top.
  lift: (
    <>
      <path d="M7 10.5L12 5.5l5 5" />
      <path d="M7 17.5l5-5 5 5" />
    </>
  ),
  // Super Like: a five-point star.
  star: (
    <path d="M12 3.4l2.29 6.04 6.46.32-5.04 3.97 1.7 6.27L12 16.5l-5.41 3.54 1.7-6.27-5.04-3.97 6.46-.32z" />
  ),
  // Blue tick: a badge with a check.
  verified: (
    <>
      <circle cx="12" cy="12" r="8.8" />
      <path d="M8.3 12.3l2.5 2.5 4.9-5" />
    </>
  ),
  // Boost and Super Like packs: a gift box.
  gift: (
    <>
      <rect x="3.5" y="8" width="17" height="4" rx="1.2" />
      <path d="M5.5 12v7.5A1.5 1.5 0 0 0 7 21h10a1.5 1.5 0 0 0 1.5-1.5V12" />
      <path d="M12 8v13" />
      <path d="M12 8c-1.5-3-4.8-3.3-4.8-1.1 0 1.4 2.3 1.1 4.8 1.1zM12 8c1.5-3 4.8-3.3 4.8-1.1 0 1.4-2.3 1.1-4.8 1.1z" />
    </>
  ),
  // Renews every 30 days: a circular arrow.
  renew: (
    <>
      <path d="M19.5 12a7.5 7.5 0 1 1-2.2-5.3" />
      <path d="M19.5 4.5v4h-4" />
    </>
  ),
  // Paid through Google Play: a card.
  card: (
    <>
      <rect x="3" y="6" width="18" height="13" rx="2.5" />
      <path d="M3 10.5h18" />
      <path d="M7 15.5h3" />
    </>
  ),
  // Cancel any time: a circle with a slash.
  cancel: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M6 6l12 12" />
    </>
  ),
  // Verification: a shield with a check.
  shield: (
    <>
      <path d="M12 3l7.5 3v5.5c0 4.6-3.2 8.2-7.5 9.5-4.3-1.3-7.5-4.9-7.5-9.5V6z" />
      <path d="M9 12l2 2 4-4" />
    </>
  ),
  // Privacy: a closed padlock.
  lock: (
    <>
      <rect x="5" y="11" width="14" height="9.5" rx="2" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3" />
    </>
  ),
  // Control: a switch you set yourself.
  toggle: (
    <>
      <rect x="2.5" y="7" width="19" height="10" rx="5" />
      <circle cx="16.5" cy="12" r="3" />
    </>
  ),
  // Support: a life ring.
  lifebuoy: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="12" cy="12" r="3.8" />
      <path d="M6 6l3.1 3.1M14.9 14.9L18 18M18 6l-3.1 3.1M9.1 14.9L6 18" />
    </>
  ),
  // Talk in the app first: a speech bubble.
  chat: <path d="M5 5.5h14a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-8.5L7 20.5V16.5H5a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2z" />,
  // Public place: a map pin.
  pin: (
    <>
      <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z" />
      <circle cx="12" cy="10" r="2.4" />
    </>
  ),
  // Keep your phone charged: a battery.
  battery: (
    <>
      <rect x="3" y="8" width="16" height="8" rx="2" />
      <path d="M21 11v2" />
      <path d="M6.5 10.5v3M9.5 10.5v3M12.5 10.5v3" />
    </>
  ),
  // Your own travel: a car.
  car: (
    <>
      <path d="M5 15.5l1.6-4.6A2 2 0 0 1 8.5 9.5h7a2 2 0 0 1 1.9 1.4L19 15.5" />
      <path d="M3.5 15.5h17" />
      <circle cx="7.5" cy="17.5" r="1.5" />
      <circle cx="16.5" cy="17.5" r="1.5" />
    </>
  ),
  // Tell someone your plans, and response times: a clock.
  clock: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </>
  ),
  // Report: a flag.
  flag: (
    <>
      <path d="M5 21V4" />
      <path d="M5 4.5h11l-2 4 2 4H5" />
    </>
  ),
  // Sign in: a key.
  key: (
    <>
      <circle cx="8.5" cy="15.5" r="4.5" />
      <path d="M11.8 12.2L20 4" />
      <path d="M16.5 7.5l2.5 2.5" />
      <path d="M14 10l2 2" />
    </>
  ),
  // Profile and photos: an ID card.
  idcard: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <circle cx="9" cy="11" r="2.2" />
      <path d="M6.5 16c.5-1.4 1.4-2.2 2.5-2.2s2 .8 2.5 2.2" />
      <path d="M15 10h3M15 13.5h3" />
    </>
  ),
  // Payments and refunds: a receipt.
  receipt: (
    <>
      <path d="M5.5 3h13v18l-2.2-1.5-2.2 1.5-2.2-1.5-2.2 1.5-2.2-1.5-2.2 1.5z" />
      <path d="M9 8h6M9 11.5h6M9 15h3.5" />
    </>
  ),
  // App and notifications: a bell.
  bell: (
    <>
      <path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z" />
      <path d="M10 20.5a2 2 0 0 0 4 0" />
    </>
  ),
  // Deleting your account: a bin.
  trash: (
    <>
      <path d="M4 7h16M9.5 7V4.5h5V7" />
      <path d="M6.5 7l1 13h9l1-13" />
      <path d="M10 11v5M14 11v5" />
    </>
  ),
  // Contact: an envelope.
  mail: (
    <>
      <rect x="3" y="5.5" width="18" height="13" rx="2.5" />
      <path d="M4 7l8 6 8-6" />
    </>
  ),
  // Posts and stories: a picture frame.
  image: (
    <>
      <rect x="3.5" y="4.5" width="17" height="15" rx="2.5" />
      <circle cx="9" cy="10" r="1.8" />
      <path d="M4 17.5l4.8-4.6 3.4 3.2 2.6-2.4 5.2 4.3" />
    </>
  ),
  // Events: a calendar.
  calendar: (
    <>
      <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" />
      <path d="M3.5 10h17M8 3v4M16 3v4" />
    </>
  ),
  // The Android app: a phone.
  phone: (
    <>
      <rect x="7" y="2.5" width="10" height="19" rx="2.5" />
      <path d="M11 18.3h2" />
    </>
  ),
  // Using Apnajoda on a computer: a monitor.
  monitor: (
    <>
      <rect x="3" y="4" width="18" height="12" rx="2" />
      <path d="M9 20h6M12 16v4" />
    </>
  ),
  // Google Play: a play triangle, the mark of the Play Store.
  play: <path d="M6 3.8v16.4c0 .7.8 1.1 1.4.7l12.3-8.2c.5-.4.5-1.1 0-1.4L7.4 3.1C6.8 2.7 6 3.1 6 3.8z" />,
};

export default function SiteIcon({ name }: { name: SiteIconName }) {
  return (
    <span className="site-icon">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.6}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        focusable="false"
      >
        {SHAPES[name]}
      </svg>
    </span>
  );
}
