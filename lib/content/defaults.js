// The site's original words and pictures. They fill the database the first time (scripts/seed.mjs)
// and stand in for any section the database can't return.
import { faqs } from "../faqs.js";
import { installDevices } from "../installation.js";
import { everyPackage, packages } from "../packages.js";
import { addOns, plans } from "../plans.js";
import { services } from "../services.js";
import { nav, site } from "../site.js";
import { privacy, refund } from "./policies.js";

const img = (src, w, h, alt = "") => ({ src: `/images/${src}`, w, h, alt });
const head = (before, gold = "", after = "") => ({ before, gold, after });

const TRIAL = "Hi Max Vision, I'd like to start a free trial.";
const QUESTION = "Hi Max Vision, I have a question:";
const INSTALL = "Hi Max Vision, I need help installing an app on my device:";
const support = img("faq-support.png", 1536, 1024, "Support team member with a headset at a laptop");

const navIcons = { "/": "home", "/services": "tv", "/plans": "card", "/installation": "tool", "/faq": "chat", "/contact": "headset" };
const serviceIcons = { "live-channels": "tv", sports: "bolt", movies: "play", series: "layers", "multi-device": "stick", support: "chat" };
const packageIcons = ["monitor", "layers", "bolt"];

const logos = [
  ["Prime Video", "prime-video"], ["Disney+", "disney-plus"], ["HBO Max", "hbo-max"], ["Hulu", "hulu"], ["Apple TV+", "apple-tv"],
  ["JioHotstar", "jiohotstar"], ["Paramount+", "paramount-plus"], ["Stan", "stan"], ["Funimation", "funimation"], ["Netflix", "netflix"],
];
const posters = [
  ["Avatar", "avatar"], ["Avengers", "avengers"], ["Spider-Man", "spider-man"], ["Back to the Future", "back-to-the-future"],
  ["Batman v Superman", "batman-v-superman"], ["Dark Knight", "dark-knight"], ["Harry Potter", "harry-potter"], ["Captain America", "captain-america"],
  ["Deadpool", "deadpool"], ["Fast and Furious", "fast-and-furious"], ["Godfather", "godfather"], ["Die Hard", "die-hard"],
  ["Blade Runner", "blade-runner"], ["Creed", "creed"], ["Conjuring", "conjuring"], ["American Psycho", "american-psycho"],
];

export const defaults = {
  site: {
    business: {
      name: site.name,
      whatsapp: site.whatsapp,
      message: "Hi Max Vision, I'd like to know more about your plans.",
      phone: site.phone,
      email: site.email,
      address: site.address,
      hours: site.hours || "",
      serviceArea: site.serviceArea,
      currency: "$",
    },
    social: { youtube: "", instagram: "", facebook: "", x: "" },
    theme: { accent: "", background: "", dark: "" }, // empty: the original colours
    branding: {
      logo: { src: "/logo-light.png", w: 977, h: 122, alt: "" },
      footerLogo: { src: "/logo.png", w: 971, h: 192, alt: "" },
    },
    header: {
      links: nav.map((n) => ({ ...n, icon: navIcons[n.href], show: true })),
      button: "Start Free Trial",
      message: TRIAL,
    },
    footer: {
      showCta: true,
      heading: head("Ready to start", "streaming?"),
      text: "Message us on WhatsApp and we'll get you set up in minutes.",
      button: "Message us on WhatsApp",
      message: "",
      about: "Premium IPTV service with 25K+ channels, 190K+ movies and live sports streaming in 4K on all your devices.",
      linksTitle: "Quick Links",
      contactTitle: "Get in Touch",
      privacyLabel: "Privacy Policy",
      refundLabel: "Refund Policy",
      bigWord: "Maxvision",
      disclaimer:
        "Fire TV, Apple TV, Roku, Chromecast, Google TV, Netflix, Disney+, Prime Video, YouTube and other names belong to their owners, who are not affiliated with us.",
      copyright: "Max Vision",
    },
    seo: {
      title: "Max Vision | Premium IPTV Service — 25K+ Channels & 190K+ Movies",
      suffix: "Max Vision",
      description: "Max Vision IPTV — 25K+ live channels, 190K+ movies & TV shows, live sports, 4K streaming on all devices. Start your free trial today.",
      shareImage: null,
    },
    "not-found": {
      heading: "No signal on this page.",
      text: "The link may be old or mistyped. The home page is working fine.",
      button: "Go to the home page",
      help: "Ask on WhatsApp",
    },
  },

  home: {
    layout: {
      order: ["ticker", "services", "platforms", "reasons", "packages", "banner", "steps", "posters", "devices", "faq", "cta"].map((id) => ({ id, show: true })),
    },
    hero: {
      badge: "Premium IPTV Service",
      line1: "Enjoy Top",
      line2: "Entertainment with",
      gold: "Flawless Streaming",
      text: "Welcome to Max Vision. Enjoy Top-Rated Channels, Movies and TV Shows From Around The Globe With The Best Streaming Experience across all your devices.",
      button: "Start Free Trial",
      message: TRIAL,
      button2: "View Plans",
      link2: "/plans",
      slides: [
        { image: img("home-hero.png", 1664, 945) },
        { image: img("home-hero-2.png", 1536, 1024) },
        { image: img("home-hero-3.png", 1665, 933) },
      ],
      chip1: "4K Ultra HD quality",
      chip2: "Buffer-free streaming",
      highlights: [
        { icon: "tv", title: "25K+ Channels", text: "Live TV from 30+ countries" },
        { icon: "play", title: "190K+ Movies", text: "Updated daily, 4K quality" },
        { icon: "bolt", title: "Zero Buffering", text: "99.9% uptime guaranteed" },
      ],
    },
    ticker: { items: ["25K+ Live Channels", "190K+ Movies & Shows", "Live Sports Streaming", "4K Ultra HD Quality", "Multi-Device Support", "24/7 WhatsApp Support"] },
    services: { badge: "Our Services", heading: head("Everything you need,", "all in one place"), more: "Learn more" },
    platforms: {
      heading: head("All Your Favourite", "Platforms"),
      text: "Access content from every major streaming platform, all in one place.",
      logos: logos.map(([name, file]) => ({ name, image: img(`logos/${file}.png`, 100, 50, name) })),
    },
    reasons: {
      heading: head("Why Choose", "Max Vision"),
      text: "We bring you the best possible experience built with state of the art technology.",
      items: [
        { icon: "tv", title: "25K+ Channels", text: "Access a massive global library of live TV channels from every region on earth." },
        { icon: "layers", title: "190K+ Movies & Shows", text: "Never run out of content with our huge Video On Demand library, updated daily." },
        { icon: "monitor", title: "High-Quality Streaming", text: "Enjoy crisp SD, HD, FHD, and stunning 4K streaming quality on supported content." },
        { icon: "bolt", title: "Buffer-Free Streaming", text: "Ultra-fast server network ensures 99.9% uptime with no buffering during big matches." },
        { icon: "stick", title: "Multi-Device Support", text: "Watch smoothly on your Smart TV, Android box, iOS, Mac, Windows, and Tablet." },
        { icon: "chat", title: "24/7 Support", text: "Our dedicated support team is available around the clock to assist you via WhatsApp." },
      ],
    },
    packages: {
      badge: "Content Library",
      heading: head("What do you", "watch most?"),
      text: "Sports, movies or series — Max Vision has it all. Explore what's included in every plan.",
      button: "View Plans",
      items: packages.map((p) => ({ id: p.id, tag: p.watch, title: p.title, text: p.short, photo: { ...p.photo, w: p.id === "series-pack" ? 1050 : 1400, h: p.id === "series-pack" ? 1400 : 1050 }, includes: p.includes })),
      extras: everyPackage.map(([title, text], i) => ({ icon: packageIcons[i], title, text })),
    },
    banner: { heading: head("Unlimited entertainment.", "One subscription."), image: img("living-room-2.jpg", 1821, 864, "Warm living room with entertainment setup") },
    steps: {
      badge: "How It Works",
      heading: head("Start streaming in", "4 easy steps"),
      items: [
        { icon: "chat", title: "Message us", text: "Send us a WhatsApp message and tell us which plan you'd like." },
        { icon: "card", title: "Pick a plan", text: "Choose your subscription — 2 Year or 5 Year — and complete payment." },
        { icon: "tool", title: "Get set up", text: "We send you login details and help you install on all your devices." },
        { icon: "play", title: "Start watching", text: "Enjoy 25K+ channels, 190K+ movies and live sports instantly." },
      ],
    },
    posters: { caption: "Collection", items: posters.map(([name, file]) => ({ name, image: img(`posters/${file}.jpg`, 351, 500, name) })) },
    devices: { badge: "Devices", heading: head("Watch on any device.", "Anywhere."), text: "One subscription works on all your devices. We help you install and get started." },
    faq: { badge: "FAQ", heading: head("Good to", "know"), text: "Quick answers before you message us.", button: "See All FAQs" },
    cta: {
      badge: "Ready When You Are",
      heading: head("Ready to start", "streaming?"),
      text: "Message us on WhatsApp and we'll get you set up in minutes.",
      button: "Message us on WhatsApp",
      message: "",
      image: support,
    },
    seo: { title: "", description: "Max Vision IPTV — 25K+ live channels, 190K+ movies & shows, live sports, 4K streaming on all devices. Start your free trial today." },
  },

  services: {
    hero: {
      badge: "What We Offer",
      heading: head("Premium IPTV", "entertainment"),
      text: "Enjoy unlimited entertainment with premium OTT apps — all in one place, with a sleek viewing experience.",
    },
    list: { items: services.map((s) => ({ ...s, icon: serviceIcons[s.id], photo: { ...s.photo, w: 1448, h: 1086 } })) },
    setup: {
      show: true,
      badge: "Setup Devices",
      heading: head("Works on", "every device"),
      text: "We support all major devices and software, including Smart TV, Android TV, Tablets, Android Phone, iPhone, Windows, Linux and Mac.",
      button: "Setup Help",
      message: "Hi Max Vision, I need help setting up on my {device}.",
      items: [
        { icon: "mobile", title: "iPhone / iPad / MacBook", text: "Stream on all Apple devices with our easy setup guide." },
        { icon: "tv", title: "Android / Google TV", text: "Full support for Android phones, tablets and Google TV." },
        { icon: "monitor", title: "Samsung / LG Smart TV", text: "Direct app setup on Samsung and LG Smart TVs." },
      ],
    },
    cta: {
      show: true,
      badge: "Ready to Start?",
      heading: head("Start your", "free trial", "today"),
      text: "Join Max Vision IPTV for a free 24-hour trial. Experience 25K+ channels and 190K+ movies before you subscribe.",
      button: "Start Free Trial",
      message: TRIAL,
      button2: "See Plans",
      link2: "/plans",
    },
    seo: { title: "IPTV Services: Live TV, Movies & Sports", description: "See what Max Vision IPTV includes: 25K+ live channels, 190K+ movies & shows, live sports, series and multi-device support with 24/7 customer care." },
  },

  plans: {
    hero: { badge: "Plans", heading: head("Choose Your", "Plan"), text: "Getting Started with Max Vision is Quick and Easy.", image: img("plans-hero.jpg", 1672, 941) },
    prices: {
      items: plans,
      button: "Get Started",
      message: "Hi Max Vision, I'd like the {plan} ({price}).",
      helpText: "Can't decide? We're here to help.",
      helpButton: "Start with Free Trial",
      helpMessage: "",
    },
    included: {
      show: true,
      badge: "Every Plan Includes",
      heading: head("Everything you need,", "nothing extra"),
      items: [
        { icon: "tv", title: "25K+ Live Channels", text: "Access live TV channels from every region on earth, all in one place." },
        { icon: "layers", title: "190K+ Movies & Shows", text: "Massive Video On Demand library with the latest movies and TV shows, updated daily." },
        { icon: "monitor", title: "SD/HD/4K Quality", text: "Enjoy crisp picture quality from SD to stunning 4K on supported content." },
        { icon: "bolt", title: "Buffer-Free Streaming", text: "Ultra-fast servers ensure smooth playback with 99.9% uptime, even during big matches." },
        { icon: "stick", title: "Multi-Device Login", text: "Watch on your Smart TV, Android box, iOS, Mac, Windows and Tablet." },
        { icon: "chat", title: "24/7 Support", text: "Our dedicated support team is available around the clock via WhatsApp." },
      ],
    },
    addons: { show: true, badge: "Add-ons", heading: head("Need a little", "extra?"), text: "Add these to any plan whenever you need them.", items: addOns },
    help: {
      show: true,
      badge: "Not Sure Which Plan?",
      heading: head("Tell us about your home.", "We'll suggest one."),
      text: "Message us on WhatsApp and we'll match a plan to your TVs and devices.",
      button: "Ask on WhatsApp",
      message: "Hi Max Vision, I'd like help choosing a plan.",
      image: support,
    },
    devices: { show: true, heading: head("Works With", "Your Devices") },
    seo: { title: "IPTV Plans & Prices", description: "Compare Max Vision IPTV plans and prices. Every plan has 25K+ channels, 190K+ movies & shows, 4K quality and multi-device support." },
  },

  installation: {
    hero: {
      badge: "Step-by-Step Setup",
      heading: head("Complete", "Installation Guide"),
      text: "Easily set up your streaming apps on your Smart TV, Firestick, Android, iPhone and more with our simple, step-by-step guides.",
      button: "Choose Your Device",
      button2: "Get Setup Help",
      message: INSTALL,
      image: img("install-hero.png", 1400, 808),
      highlights: [
        { icon: "bolt", title: "Quick Setup", text: "4 easy steps" },
        { icon: "shield", title: "Works on All Devices", text: "TV, Mobile & Tablet" },
        { icon: "headset", title: "Need Help?", text: "We're here to help" },
      ],
    },
    flow: {
      show: true,
      items: [
        { icon: "monitor", title: "Choose Device", text: "Pick your device below" },
        { icon: "gear", title: "Follow Steps", text: "Easy step-by-step guide" },
        { icon: "play", title: "Install App", text: "Download and set up the app" },
        { icon: "check", title: "Start Watching", text: "Sign in and enjoy" },
      ],
    },
    devices: {
      heading: head("Select", "Your Device"),
      text: "Choose your device below to view the installation guide.",
      items: installDevices.map((d) => ({ ...d, steps: d.steps.map((s) => ({ image: null, ...s })) })),
    },
    help: {
      show: true,
      badge: "Still Stuck?",
      heading: head("Having trouble?", "We're here to help."),
      text: "Message us on WhatsApp and we'll walk you through it.",
      button: "Contact Support",
      message: INSTALL,
      image: support,
    },
    seo: { title: "IPTV Setup Guide: Smart TV, Firestick & Phone", description: "Set up Max Vision IPTV step by step on Smart TVs, Firestick, Android TV, Android phones and tablets, iPhone and iPad. Help is on WhatsApp." },
  },

  faq: {
    hero: {
      badge: "Help Center",
      heading: head("Frequently Asked", "Questions"),
      text: "Find quick answers to common queries about setup, billing, content, devices, and more.",
      left: img("faq-tv.png", 1536, 1024),
      right: img("faq-popcorn.png", 1536, 1024),
    },
    search: { placeholder: "Search your question...", all: "All Questions", empty: "No question matches that.", emptyLink: "Ask us on WhatsApp" },
    questions: {
      categories: [
        { name: "General", icon: "info" },
        { name: "Content", icon: "play" },
        { name: "Billing", icon: "card" },
        { name: "Technical", icon: "tool" },
      ],
      items: faqs.map((f) => ({ ...f, home: Boolean(f.home) })),
    },
    help: {
      show: true,
      heading: "Need More Help?",
      text: "Can't find your answer? Our team is always ready to assist you.",
      button: "Chat on WhatsApp",
      message: QUESTION,
      points: [
        { icon: "bolt", title: "Quick Response" },
        { icon: "shield", title: "Friendly Support" },
        { icon: "headset", title: "Setup & Troubleshooting" },
        { icon: "clock", title: "24/7 Support" },
      ],
    },
    topics: {
      show: true,
      badge: "Popular Topics",
      heading: head("Quick Answers to", "Popular Questions"),
      text: "Explore the most asked questions by our customers.",
      more: "Explore",
      items: [
        { icon: "play", title: "Subscriptions & Pricing", text: "Plans, durations and how to pay.", href: "/plans" },
        { icon: "gear", title: "Setup & Installation", text: "Install on your TV, Firestick, phone and more.", href: "/installation" },
        { icon: "trophy", title: "Sports & Movies", text: "Live sports, PPV events and 190K+ movies.", href: "/services" },
        { icon: "headset", title: "Technical Support", text: "Buffering, sound and picture problems.", href: "/installation" },
      ],
    },
    cta: {
      show: true,
      badge: "Still Have a Question?",
      heading: head("Contact Our", "Support Team"),
      text: "Get instant help on WhatsApp from our expert team.",
      button: "Chat on WhatsApp",
      message: "",
      image: support,
    },
    seo: { title: "IPTV FAQ: Setup, Billing & Devices", description: "Quick answers about Max Vision IPTV: setup, billing, channels, movies, internet speed and supported devices. Still stuck? Ask us on WhatsApp." },
  },

  contact: {
    hero: {
      badge: "Contact Us",
      line1: "Get in Touch with",
      gold: "Maxvisiontv",
      text: "We're here 24/7 to help with your Max Vision experience — setup, support, or any questions.",
      image: img("contact-hero.jpg", 1672, 941, "Bright living room with a wall-mounted TV showing streaming apps, above a soundbar"),
      points: [
        { icon: "headset", title: "24/7 Support" },
        { icon: "bolt", title: "Quick Response" },
        { icon: "shield", title: "Reliable Help" },
      ],
    },
    info: {
      heading: "Contact Information",
      text: "Reach out to us anytime through the details below.",
      phoneNote: "Call or WhatsApp us for instant support",
      emailNote: "Send us an email anytime",
      button: "Chat With Us on WhatsApp",
      message: QUESTION,
    },
    form: {
      heading: "Send Us a Message",
      text: "Fill out the form below and our team will get back to you shortly.",
      nameLabel: "Your Name",
      namePlaceholder: "Enter your name",
      emailLabel: "Email Address",
      emailPlaceholder: "Enter your email",
      messageLabel: "Message",
      messagePlaceholder: "Type your message here...",
      button: "Send Message",
      note: "This opens WhatsApp with your message filled in. You press send.",
    },
    process: {
      show: true,
      heading: head("Our", "Support Process"),
      text: "Simple, fast, and reliable assistance whenever you need it.",
      items: [
        { icon: "chat", title: "Reach Out", text: "Contact us via WhatsApp, email, or the form above." },
        { icon: "headset", title: "Get Assistance", text: "Our team will understand your query and guide you." },
        { icon: "check", title: "Quick Resolution", text: "We'll get you back on track as soon as possible." },
      ],
    },
    offers: {
      show: true,
      heading: head("Contact Us Today for", "Amazing Offers"),
      text: "Have a question or need help? Drop your email and we'll reach out to you.",
      placeholder: "Enter your email address",
      button: "Submit",
      message: "Hi Max Vision, please send me your offers.",
    },
    seo: { title: "Contact Us: WhatsApp, Phone & Email", description: "Contact Max Vision IPTV by WhatsApp, phone or email. Ask about plans, a free trial, setup help or your subscription, and we'll get back to you." },
  },
  privacy,
  refund,
};
