// Words of the privacy and refund pages. {name}, {address}, {email} and {phone} are filled in from Business details.
const head = (before, gold = "") => ({ before, gold, after: "" });
const updated = "December 23, 2026";
const full = (sections) => sections.map((s) => ({ id: s.id, title: s.title, body: s.body || [], list: s.list || [], after: s.after || "" }));
const questions = {
  heading: head("Questions?", "Just ask."),
  text: "Message us and a real person will answer.",
  button: "Message us on WhatsApp",
};

const privacySummary = [
  { icon: "shield", title: "No tracking", text: "No ads, no analytics cookies and no selling of your details." },
  { icon: "chat", title: "Only what you send", text: "We use your name and contact details only to reply to you and set up your subscription." },
  { icon: "check", title: "You're in control", text: "Ask us to see, fix or delete what we hold about you at any time." },
];

const privacySections = [
  {
    id: "who",
    title: "Who we are",
    body: ["This policy explains how {name} handles your information when you use this website or subscribe to our streaming service."],
    list: [
      "Address: {address}",
      "Email: {email}",
      "Phone / WhatsApp: {phone}",
    ],
  },
  {
    id: "collect",
    title: "What we collect",
    body: ["We only collect what you choose to give us:"],
    list: [
      "Contact details: your name, email address and phone number when you message us, use a form or subscribe.",
      "Setup details: the plan you choose and the TV or device models you tell us about, so we can help you install.",
      "Messages: what you write to us on WhatsApp, by email or in our forms.",
      "Payment details are handled by the payment method you use. We don't store card numbers on this website.",
    ],
  },
  {
    id: "forms",
    title: "Our website and forms",
    body: [
      "The forms on this site don't send your details to our servers. When you press send, they open WhatsApp with your message ready, and the message only goes to us when you send it from WhatsApp.",
      "We don't use accounts, advertising trackers or analytics cookies on this site. The only thing saved in your browser is your light or dark theme choice, and it stays on your device.",
    ],
  },
  {
    id: "use",
    title: "How we use your information",
    list: [
      "To reply to you, confirm your plan and price, and set up your subscription.",
      "To help you install the service and fix problems on your devices.",
      "To follow up on your subscription, handle a question or a refund request, and keep basic business records.",
      "To meet legal and tax obligations.",
    ],
    after: "We don't sell your information, and we don't use it for advertising or share it with marketing companies.",
  },
  {
    id: "share",
    title: "Who we share it with",
    body: ["Only the people who need it to help you:"],
    list: [
      "Our own team members who support you.",
      "Messaging and email providers, such as WhatsApp, that carry the messages you send us. Their own privacy policies apply to those services.",
      "Payment providers, to take or refund a payment.",
      "Authorities, if the law requires it.",
    ],
  },
  {
    id: "keep",
    title: "How long we keep it",
    body: ["We keep setup details and messages for as long as we need them to support your subscription and for our records, then delete or anonymise them. Records we must keep for tax or legal reasons are kept as long as the law requires."],
  },
  {
    id: "safe",
    title: "Keeping it safe",
    body: ["We keep your messages on password-protected phones and accounts, give access only to the people helping you, and never ask for passwords to your other streaming accounts."],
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
    body: ["Our subscriptions are for adults to buy. We don't knowingly collect information from children."],
  },
  {
    id: "changes",
    title: "Changes to this policy",
    body: ["If we change how we handle information, we'll update this page and the date at the top."],
  },
];

const refundSummary = [
  { icon: "tool", title: "We fix it first", text: "If your subscription isn't working as it should, we help you get it running at no charge." },
  { icon: "clock", title: "Cancel before setup", text: "Cancel any time before we send your login details and get all your money back." },
  { icon: "card", title: "Refund if we can't fix it", text: "If the problem is on our side and we can't solve it, we refund the part that was affected." },
];

const refundSections = [
  {
    id: "price",
    title: "Try it first, then pay once",
    body: [
      "You can ask for a free 24-hour trial before you buy, so you can check the channels, the picture quality and your own devices.",
      "Before you pay, we confirm your plan, its length and the full price with you on WhatsApp. This policy covers the subscription plans and add-ons you buy from {name}.",
    ],
  },
  {
    id: "cancel",
    title: "Cancelling your order",
    list: [
      "Before we send your login details: free to cancel, and you get back everything you paid.",
      "After we send your login details: your subscription has started, so the rules below apply.",
      "You pay once for the whole plan, so there are no monthly payments to cancel.",
    ],
  },
  {
    id: "fix",
    title: "If something isn't right",
    body: ["Tell us within 7 days of getting your login details. We'll look at it quickly and, where the problem is on our side, fix it for free. For example:"],
    list: [
      "Your login details don't work.",
      "The service doesn't run on a device we told you it supports.",
      "Something included in your plan is missing.",
    ],
  },
  {
    id: "refunds",
    title: "When you get a refund",
    list: [
      "We couldn't give you the subscription you paid for. You get a full refund.",
      "We tried to fix a problem on our side and couldn't. You're refunded for the part of the service affected.",
      "You were charged twice, or more than the price we agreed in writing. We refund the difference.",
    ],
  },
  {
    id: "not-covered",
    title: "What we can't refund",
    list: [
      "A subscription that works as agreed, where you later change your mind.",
      "Problems that come from your TV, device or internet connection, or from another app or service.",
      "Problems caused by changes that you or someone else made to the setup.",
      "Anything you bought from another shop or website. Those are covered by that seller's return policy.",
    ],
  },
  {
    id: "request",
    title: "How to ask for a refund",
    body: ["Message us on WhatsApp or email, and include:"],
    list: [
      "Your name, your plan and the date you paid.",
      "A short description of what's wrong, with a photo or short video if you can.",
    ],
    after: "We reply within 2 business days. If a refund is agreed, it goes back to the way you paid and usually reaches you within 5 to 10 business days, depending on your bank.",
  },
  {
    id: "rights",
    title: "Your legal rights",
    body: ["Nothing in this policy limits the rights you have under consumer protection laws where you live, including the right to a remedy when a service isn't provided with due care and skill."],
  },
];

export const privacy = {
  hero: { icon: "shield", badge: "Your Privacy", heading: head("Privacy", "Policy"), text: "What we collect, why, and how to have it removed. Short and honest.", updated },
  summary: { show: true, items: privacySummary },
  sections: { items: full(privacySections) },
  cta: { show: true, ...questions, contactButton: "Contact page", message: "Hi Max Vision, I have a question about my privacy or my information." },
  seo: { title: "Privacy Policy", description: "What Max Vision collects when you contact us or subscribe, how we use it and how to ask us to delete it. No ads, no tracking cookies." },
};

export const refund = {
  hero: { icon: "shield", badge: "Fair & Simple", heading: head("Refund", "Policy"), text: "Plain rules for cancelling, fixing and refunding. If anything is unclear, just message us.", updated },
  summary: { show: true, items: refundSummary },
  sections: { items: full(refundSections) },
  cta: { show: true, ...questions, contactButton: "Contact page", message: "Hi Max Vision, I have a question about my subscription or a refund." },
  seo: { title: "Refund Policy", description: "How cancellations and refunds work for Max Vision subscriptions: when you can cancel, what we fix for free and how to ask for a refund." },
};
