import LegalPage from "@/components/LegalPage";

export const metadata = {
  title: "Refund Policy",
  description: "How cancellations, rescheduling and refunds work at Max Vision: fix-first service, 24-hour free cancellation and refunds for work we can't complete.",
  alternates: { canonical: "/refund" },
};

// REVIEW BEFORE LAUNCH: the time windows below are sensible defaults. Change them to match how the business really works.
const updated = "December 22, 2026";

const summary = [
  { icon: "tool", title: "We fix it first", text: "If something isn't right, we come back and put it right at no charge." },
  { icon: "clock", title: "Cancel free for 24 hours", text: "Change or cancel up to 24 hours before your visit and pay nothing." },
  { icon: "card", title: "Refund if we can't do it", text: "If we can't complete the work, you aren't charged for what wasn't done." },
];

const sections = [
  {
    id: "price",
    title: "Your price is agreed first",
    body: [
      "Before we visit, we send the full price in writing on WhatsApp or email. You only pay what we agreed, and any extra work needs your yes before we start it.",
      "This policy covers our services: TV wall mounting, streaming device and smart TV setup, soundbar and surround, Wi-Fi for streaming and home theater rooms.",
    ],
  },
  {
    id: "cancel",
    title: "Cancelling or rescheduling a visit",
    list: [
      "More than 24 hours before your visit: free to cancel or move to another day, and any deposit is returned in full.",
      "Within 24 hours of your visit, or if no one is home when we arrive: a call-out fee may apply to cover the trip. We tell you the amount when you book.",
      "If we have to cancel or run late, we'll message you straight away, offer a new time and never charge you for it.",
    ],
  },
  {
    id: "fix",
    title: "If something isn't right",
    body: ["Tell us within 7 days of the visit. We'll look at it quickly and, where the problem comes from our work, come back and fix it for free."],
    list: [
      "A TV that isn't level, a loose mount or cables we said we'd hide.",
      "A device, soundbar or Wi-Fi setup that doesn't work the way we agreed.",
      "Settings we changed that you want changed back.",
    ],
  },
  {
    id: "refunds",
    title: "When you get a refund",
    list: [
      "We can't complete the service, for example the wall can't safely hold the TV or the equipment isn't compatible. You're refunded for the work not done.",
      "We tried to fix a problem from our work and couldn't. You're refunded for the part of the service affected.",
      "You were charged more than the price we agreed in writing. We refund the difference.",
    ],
  },
  {
    id: "not-covered",
    title: "What we can't refund",
    list: [
      "Work that was completed as agreed, where you later change your mind or want a different layout.",
      "Faults that come from the TV, device, cables or wall itself, from your internet provider or from an app or streaming service.",
      "Damage or problems caused after we leave, or by changes made by someone else.",
      "Anything you bought from a shop or website. Those are covered by that seller's return policy.",
      "Streaming accounts and subscriptions. Max Vision doesn't sell channels or subscriptions, so please contact the provider you subscribe with.",
    ],
  },
  {
    id: "request",
    title: "How to ask for a refund",
    body: ["Message us on WhatsApp or email, and include:"],
    list: [
      "Your name and the date of your visit.",
      "A short description of what's wrong, with a photo or short video if you can.",
    ],
    after: "We reply within 2 business days. If a refund is agreed, it goes back to the way you paid and usually reaches you within 5 to 10 business days, depending on your bank.",
  },
  {
    id: "rights",
    title: "Your legal rights",
    body: ["Nothing in this policy limits the rights you have under consumer protection laws where you live, including the right to a remedy when a service isn't carried out with due care and skill."],
  },
];

export default function RefundPage() {
  return (
    <LegalPage
      icon="shield"
      label="Fair & Simple"
      title={["Refund", "Policy"]}
      intro="Plain rules for cancelling, fixing and refunding. If anything is unclear, just message us."
      updated={updated}
      summary={summary}
      sections={sections}
      anchor="refund"
      ctaMessage="Hi Max Vision, I have a question about a booking or refund."
    />
  );
}
