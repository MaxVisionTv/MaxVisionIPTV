import LegalPage from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata = {
  title: "Privacy Policy",
  description: "What Max Vision collects when you contact us or book a visit, how we use it and how to ask us to delete it. No ads, no tracking cookies.",
  alternates: { canonical: "/privacy" },
};

// REVIEW BEFORE LAUNCH: this describes the site as it is today (no analytics, no ad trackers, no accounts).
// If you add analytics, ads, a payment system or a booking tool, update the sections below.
const updated = "December 22, 2026";

const summary = [
  { icon: "shield", title: "No tracking", text: "No ads, no analytics cookies and no selling of your details." },
  { icon: "chat", title: "Only what you send", text: "We use your name, contact details and photos only to quote and do your job." },
  { icon: "check", title: "You're in control", text: "Ask us to see, fix or delete what we hold about you at any time." },
];

const sections = [
  {
    id: "who",
    title: "Who we are",
    body: [`This policy explains how ${site.name} handles your information when you use this website or book our TV setup services.`],
    list: [
      ...(site.address ? [`Address: ${site.address}`] : []),
      ...(site.email ? [`Email: ${site.email}`] : []),
      ...(site.phone ? [`Phone / WhatsApp: ${site.phone}`] : []),
    ],
  },
  {
    id: "collect",
    title: "What we collect",
    body: ["We only collect what you choose to give us:"],
    list: [
      "Contact details: your name, email address and phone number when you message us, use a form or book a visit.",
      "Job details: your address, your TV and device models, and the photos or videos of your wall and room that you send so we can quote.",
      "Messages: what you write to us on WhatsApp, by email or in our forms.",
      "Payment details are handled by the payment method you use. We don't store card numbers on this website.",
    ],
  },
  {
    id: "forms",
    title: "Our website and forms",
    body: [
      "The contact and quote forms on this site don't send your details to our servers. When you press send, they open WhatsApp with your message ready, and the message only goes to us when you send it from WhatsApp.",
      "We don't use accounts, advertising trackers or analytics cookies on this site. The only thing saved in your browser is your light or dark theme choice, and it stays on your device.",
    ],
  },
  {
    id: "use",
    title: "How we use your information",
    list: [
      "To reply to you, give you a fixed price and book your visit.",
      "To do the work, using your photos and device details to plan it.",
      "To follow up on a job, handle a question or a refund request, and keep basic business records.",
      "To meet legal and tax obligations.",
    ],
    after: "We don't sell your information, and we don't use it for advertising or share it with marketing companies.",
  },
  {
    id: "share",
    title: "Who we share it with",
    body: ["Only the people who need it to help you:"],
    list: [
      "Our own team members who visit or support you.",
      "Messaging and email providers, such as WhatsApp, that carry the messages you send us. Their own privacy policies apply to those services.",
      "Payment providers, to take or refund a payment.",
      "Authorities, if the law requires it.",
    ],
  },
  {
    id: "keep",
    title: "How long we keep it",
    body: ["We keep job details and messages for as long as we need them to support your setup and for our records, then delete or anonymise them. Photos of your home are deleted once the job is complete and the refund window has passed, unless you ask us to keep them. Records we must keep for tax or legal reasons are kept as long as the law requires."],
  },
  {
    id: "safe",
    title: "Keeping it safe",
    body: ["We keep your messages and photos on password-protected phones and accounts, give access only to the people working on your job, and never ask for passwords to your streaming accounts. When we set up your apps, you sign in yourself or watch us do it, and we sign out of anything we don't need."],
  },
  {
    id: "rights",
    title: "Your choices and rights",
    list: [
      "Ask what information we hold about you.",
      "Ask us to correct it or delete it.",
      "Ask us to stop contacting you.",
    ],
    after: "Message us on WhatsApp or email and we'll act on it within 30 days. Depending on where you live, you may also have rights under your local privacy laws and can contact your privacy regulator.",
  },
  {
    id: "kids",
    title: "Children",
    body: ["Our services are booked by adults. We don't knowingly collect information from children."],
  },
  {
    id: "changes",
    title: "Changes to this policy",
    body: ["If we change how we handle information, we'll update this page and the date at the top."],
  },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      icon="shield"
      label="Your Privacy"
      title={["Privacy", "Policy"]}
      intro="What we collect, why, and how to have it removed. Short and honest."
      updated={updated}
      summary={summary}
      sections={sections}
      anchor="privacy"
      ctaMessage="Hi Max Vision, I have a question about my privacy or my information."
    />
  );
}
