// Every editable thing on the site, page by page. The admin forms, the checks on save and the search all read this.
// A new field needs an entry here and a value in defaults.js.
const text = (name, label, max = 120, more = {}) => ({ type: "text", name, label, max, ...more });
const area = (name, label, max = 400, more = {}) => ({ type: "textarea", name, label, max, ...more });
const heading = (name = "heading", label = "Heading") => ({ type: "heading", name, label });
const toggle = (name, label, hint) => ({ type: "toggle", name, label, hint });
const icon = (name = "icon", label = "Icon") => ({ type: "icon", name, label });
const link = (name, label) => ({ type: "link", name, label, hint: "Pick a page, or paste a full https:// address." });
// New items go to the top of a list. addLast is for lists that read in order, like steps.
const strings = (name, label, more = {}) => ({ type: "strings", name, label, max: 200, limit: 12, ...more });
const list = (name, label, item, fields, more = {}) => ({ type: "list", name, label, item, fields, title: "title", min: 1, limit: 12, ...more });
const image = (name, label, size, more = {}) => ({ type: "image", name, label, ...size, ...more });

const badge = () => text("badge", "Small label above the heading", 40);
const show = () => toggle("show", "Show this section on the website");
const body = (label = "Text under the heading", max = 300) => area("text", label, max);
const message = (name = "message", more = {}) =>
  area(name, "WhatsApp message", 300, { hint: "Already typed in WhatsApp when someone taps the button. Leave empty to use the usual message from Business details.", ...more });
const iconCard = (label = "Text", max = 200) => [icon(), text("title", "Title", 60), area("text", label, max)];

// Picture sizes. "ratio" is what the admin sees; "crop: false" keeps the picture's own shape.
const WIDE = { w: 1600, h: 900, ratio: "16:9" };
const CUTOUT = { transparent: true };
const SIZES = {
  heroCutout: { ...WIDE, ...CUTOUT, hint: "Use a PNG with a transparent background so it floats on the page." },
  wide: { ...WIDE, hint: "A wide photo. Keep the important part near the middle." },
  service: { w: 1440, h: 1080, ratio: "4:3", hint: "The title sits on the bottom part of this picture." },
  package: { w: 1600, h: 1000, ratio: "16:10", hint: "Keep the important part a little above the middle." },
  banner: { w: 1824, h: 864, ratio: "19:9", hint: "The heading sits on the bottom left, so keep that area calm." },
  poster: { w: 700, h: 1000, ratio: "7:10", hint: "A tall poster." },
  platform: { w: 400, h: 200, ratio: "2:1", ...CUTOUT, hint: "A logo on a transparent background." },
  support: { w: 1500, h: 1000, ratio: "3:2", ...CUTOUT, hint: "Use a PNG with a transparent background. The person should touch the bottom edge." },
  faqArt: { w: 1500, h: 1000, ratio: "3:2", ...CUTOUT, hint: "Use a PNG with a transparent background." },
  device: { w: 800, h: 800, ratio: "Any shape", crop: false, ...CUTOUT, hint: "Use a PNG with a transparent background, cropped close to the device." },
  logo: { w: 1200, h: 150, ratio: "About 8:1", crop: false, ...CUTOUT, hint: "Shown on a light bar. Use a PNG with a transparent background and no empty space around the logo." },
  footerLogo: { w: 1200, h: 240, ratio: "About 5:1", crop: false, hint: "Shown on the dark footer. Use a light logo on a black background." },
  share: { w: 1200, h: 630, ratio: "1.91:1", hint: "Seen when a link to the site is shared on WhatsApp or Facebook. Leave empty to keep the current one." },
};

const seo = {
  key: "seo",
  label: "Google listing",
  icon: "search",
  about: "The title and text people see on Google. Visitors don't see this on the page itself.",
  fields: [
    text("title", "Page title", 70, { hint: "Best under 60 characters.", optional: true }),
    area("description", "Description", 200, { hint: "Best between 120 and 160 characters." }),
  ],
};

const supportCta = (key, label, about) => ({
  key,
  label,
  icon: "headset",
  about,
  fields: [show(), badge(), heading(), body(), text("button", "Button text", 40), message(), image("image", "Picture", SIZES.support)],
});

const legal = (key, label, about) => ({
  key,
  label,
  icon: "shield",
  path: `/${key}`,
  about,
  sections: [
    { key: "hero", label: "Top of the page", icon: "home", fields: [icon(), badge(), heading(), body(), text("updated", "Last updated", 40, { hint: "Change this whenever you change the policy." })] },
    { key: "summary", label: "Short summary cards", icon: "grid", fields: [show(), list("items", "Cards", "card", iconCard(), { limit: 6 })] },
    {
      key: "sections",
      label: "Policy sections",
      icon: "book",
      about: "You can write {name}, {address}, {email} or {phone} and it is filled in from Business details.",
      fields: [
        list("items", "Sections", "section", [
          { type: "id", name: "id", from: "title" },
          text("title", "Title", 100),
          strings("body", "Paragraphs", { long: true, max: 1500, item: "paragraph", min: 0, addLast: true }),
          strings("list", "Bullet points", { long: true, max: 600, item: "point", min: 0, limit: 20, addLast: true }),
          area("after", "Text after the bullet points", 1000, { optional: true }),
        ], { limit: 30, addLast: true }),
      ],
    },
    { key: "cta", label: "Questions box", icon: "chat", fields: [show(), heading(), body(), text("button", "Button text", 40), message(), text("contactButton", "Contact page button", 40)] },
    seo,
  ],
});

export const HOME_SECTIONS = {
  ticker: "Moving text strip",
  services: "Services",
  platforms: "Platform logos",
  reasons: "Why choose us",
  packages: "Content library",
  banner: "Big picture banner",
  steps: "How it works",
  posters: "Movie posters",
  devices: "Devices",
  faq: "Common questions",
  cta: "Support banner",
};

export const pages = [
  {
    key: "home",
    label: "Home",
    icon: "home",
    path: "/",
    about: "The first page visitors see.",
    sections: [
      {
        key: "layout",
        label: "Section order",
        icon: "layers",
        about: "Tap a number to move a section up or down, or switch a section off. On a computer you can also drag it. The top picture always stays first.",
        fields: [{ type: "order", name: "order", label: "Sections, from top to bottom", options: HOME_SECTIONS }],
      },
      {
        key: "hero",
        label: "Top of the page",
        icon: "monitor",
        about: "The big heading, buttons and sliding pictures at the very top.",
        fields: [
          badge(),
          text("line1", "Heading, line 1", 40),
          text("line2", "Heading, line 2", 40),
          text("gold", "Heading, gold words", 40),
          area("text", "Text", 400),
          text("button", "Main button text", 40),
          message(),
          text("button2", "Second button text", 40),
          link("link2", "Second button opens"),
          list("slides", "Sliding pictures", "picture", [image("image", "Picture", SIZES.heroCutout)], { title: null, limit: 8 }),
          text("chip1", "Floating label, top left", 40, { optional: true }),
          text("chip2", "Floating label, bottom right", 40, { optional: true }),
          list("highlights", "Three short points", "point", iconCard("Text", 80), { limit: 3 }),
        ],
      },
      { key: "ticker", label: "Moving text strip", icon: "send", about: "The dark strip of words that keeps moving.", fields: [strings("items", "Words", { item: "phrase", max: 60, limit: 20 })] },
      {
        key: "services",
        label: "Services heading",
        icon: "tv",
        about: "The service cards themselves are changed on the Services page, and update here too.",
        fields: [badge(), heading(), text("more", "Link text on each card", 30)],
        related: { page: "services", section: "list", label: "Change the service cards" },
      },
      {
        key: "platforms",
        label: "Platform logos",
        icon: "play",
        fields: [
          heading(),
          body(),
          list("logos", "Logos", "logo", [text("name", "Name", 40), image("image", "Logo", SIZES.platform)], { title: "name", limit: 30, min: 4 }),
        ],
      },
      { key: "reasons", label: "Why choose us", icon: "trophy", fields: [heading(), body(), list("items", "Reasons", "reason", iconCard())] },
      {
        key: "packages",
        label: "Content library",
        icon: "layers",
        about: "Sports, films and series cards.",
        fields: [
          badge(),
          heading(),
          body(),
          text("button", "Button text on each card", 40),
          list("items", "Cards", "card", [
            { type: "id", name: "id", from: "title" },
            text("tag", "Label on the picture", 30),
            text("title", "Title", 60),
            area("text", "Text", 200),
            image("photo", "Picture", SIZES.package),
            strings("includes", "What's included", { item: "point", max: 120 }),
          ], { limit: 9 }),
          list("extras", "Small boxes under the cards", "box", iconCard(), { limit: 6, min: 0 }),
        ],
      },
      { key: "banner", label: "Big picture banner", icon: "monitor", fields: [heading(), image("image", "Picture", SIZES.banner)] },
      { key: "steps", label: "How it works", icon: "bolt", fields: [badge(), heading(), list("items", "Steps", "step", iconCard(), { limit: 8, addLast: true })] },
      {
        key: "posters",
        label: "Movie posters",
        icon: "flame",
        fields: [
          text("caption", "Small text under every name", 30, { optional: true }),
          list("items", "Posters", "poster", [text("name", "Movie name", 60), image("image", "Poster", SIZES.poster)], { title: "name", limit: 40, min: 6 }),
        ],
      },
      {
        key: "devices",
        label: "Devices heading",
        icon: "stick",
        about: "The devices themselves are changed on the Installation page, and update here too.",
        fields: [badge(), heading(), body()],
        related: { page: "installation", section: "devices", label: "Change the devices" },
      },
      {
        key: "faq",
        label: "Common questions",
        icon: "info",
        about: "Which questions show here is set on the FAQ page, with the switch on each question.",
        fields: [badge(), heading(), body(), text("button", "Button text", 40)],
        related: { page: "faq", section: "questions", label: "Change the questions" },
      },
      { ...supportCta("cta", "Support banner"), fields: supportCta().fields.slice(1) },
      seo,
    ],
  },
  {
    key: "services",
    label: "Services",
    icon: "tv",
    path: "/services",
    about: "What you offer. These cards also show on the home page.",
    sections: [
      { key: "hero", label: "Top of the page", icon: "home", fields: [badge(), heading(), body()] },
      {
        key: "list",
        label: "Service cards",
        icon: "grid",
        about: "These cards show on the Services page and on the home page.",
        fields: [
          list("items", "Services", "service", [
            { type: "id", name: "id", from: "title" },
            text("title", "Title", 60),
            image("photo", "Picture", SIZES.service),
            icon(),
            area("short", "Short text (home page)", 120),
            area("body", "Full text (Services page)", 500),
            strings("includes", "What's included", { item: "point", max: 120 }),
          ], { limit: 18 }),
        ],
      },
      {
        key: "setup",
        label: "Setup devices",
        icon: "stick",
        fields: [
          show(), badge(), heading(), body(),
          list("items", "Cards", "card", iconCard()),
          text("button", "Button text", 40),
          message("message", { hint: "Write {device} where the card's title should appear." }),
        ],
      },
      {
        key: "cta",
        label: "Free trial banner",
        icon: "chat",
        fields: [show(), badge(), heading(), body(), text("button", "Main button text", 40), message(), text("button2", "Second button text", 40), link("link2", "Second button opens")],
      },
      seo,
    ],
  },
  {
    key: "plans",
    label: "Plans & Prices",
    icon: "card",
    path: "/plans",
    about: "Subscription plans, prices and add-ons.",
    sections: [
      {
        key: "prices",
        label: "Plans and prices",
        icon: "card",
        about: "If you change a plan's name or length, also check the FAQ answers and the steps on the home page: they mention the plans in words.",
        fields: [
          list("items", "Plans", "plan", [
            text("name", "Plan name", 40),
            { type: "number", name: "price", label: "Price", min: 0, max: 100000 },
            text("duration", "Duration", 30, { hint: "Shown after the price, like \"2 years\"." }),
            text("badge", "Label on top of the card", 30),
            toggle("popular", "Highlight this plan", "Gives the card a gold glow and a gold button."),
            strings("features", "What's included", { item: "point", max: 100, limit: 20 }),
          ], { title: "name", limit: 6 }),
          text("button", "Button text on each plan", 40),
          message("message", { hint: "Write {plan} and {price} where the plan's name and price should appear." }),
          text("helpText", "Line under the plans", 120),
          text("helpButton", "Button under the plans", 40),
          message("helpMessage"),
        ],
      },
      { key: "hero", label: "Top of the page", icon: "home", fields: [badge(), heading(), body(), image("image", "Picture", { ...SIZES.wide, hint: "A dark picture works best: its edges fade into the dark background." })] },
      { key: "included", label: "Every plan includes", icon: "shield", fields: [show(), badge(), heading(), list("items", "Points", "point", iconCard())] },
      {
        key: "addons",
        label: "Add-ons",
        icon: "layers",
        fields: [
          show(), badge(), heading(), body(),
          list("items", "Add-ons", "add-on", [
            icon(),
            text("title", "Title", 60),
            area("text", "Text", 200),
            { type: "number", name: "price", label: "Price", min: 0, max: 100000 },
            text("unit", "Words next to the price", 20, { hint: "Like \"each\". Write \"from\" to show it before the price. A price of 0 shows as \"Free\".", optional: true }),
          ]),
        ],
      },
      supportCta("help", "Help choosing a plan"),
      {
        key: "devices",
        label: "Works with your devices",
        icon: "stick",
        about: "The devices themselves are changed on the Installation page.",
        fields: [show(), heading()],
        related: { page: "installation", section: "devices", label: "Change the devices" },
      },
      seo,
    ],
  },
  {
    key: "installation",
    label: "Installation",
    icon: "tool",
    path: "/installation",
    about: "Setup guides for every device.",
    sections: [
      {
        key: "hero",
        label: "Top of the page",
        icon: "home",
        fields: [
          badge(), heading(), body(),
          text("button", "Main button text", 40),
          text("button2", "WhatsApp button text", 40),
          message(),
          image("image", "Picture", SIZES.heroCutout),
          list("highlights", "Three short points", "point", iconCard("Text", 80), { limit: 3 }),
        ],
      },
      { key: "flow", label: "Four stages", icon: "bolt", fields: [show(), list("items", "Stages", "stage", iconCard("Text", 80), { limit: 4, addLast: true })] },
      {
        key: "devices",
        label: "Devices and guides",
        icon: "stick",
        about: "These devices also show on the home page and the Plans page.",
        fields: [
          heading(), body(),
          list("items", "Devices", "device", [
            { type: "id", name: "id", from: "label" },
            text("label", "Device name", 40),
            image("photo", "Picture", SIZES.device),
            icon(),
            area("summary", "Short text", 160),
            list("steps", "Setup steps", "step", [
              text("title", "Title", 60),
              area("lead", "Short text", 200),
              strings("points", "What to do", { item: "instruction", max: 200, addLast: true }),
              image("image", "Picture", { ...WIDE, hint: "Without a picture, the device is shown instead." }, { optional: true }),
            ], { limit: 10, addLast: true }),
            area("tip", "Tip", 300, { optional: true }),
          ], { title: "label", limit: 14 }),
        ],
      },
      supportCta("help", "Help banner"),
      seo,
    ],
  },
  {
    key: "faq",
    label: "FAQ",
    icon: "chat",
    path: "/faq",
    about: "Questions and answers.",
    sections: [
      {
        key: "questions",
        label: "Questions",
        icon: "chat",
        fields: [
          list("items", "Questions", "question", [
            text("q", "Question", 160),
            area("a", "Answer", 1500),
            { type: "choice", name: "category", label: "Topic", from: "categories" },
            icon(),
            toggle("home", "Also show on the home page"),
          ], { title: "q", limit: 80 }),
          list("categories", "Topics", "topic", [text("name", "Name", 30), icon()], { title: "name", limit: 8, hint: "The buttons above the questions. If you rename a topic, pick it again on its questions." }),
        ],
      },
      {
        key: "search",
        label: "Search box",
        icon: "search",
        fields: [
          text("placeholder", "Grey hint in the box", 60), text("all", "Button that shows every topic", 30),
          text("empty", "When nothing is found", 100), text("emptyLink", "WhatsApp link after it", 40),
        ],
      },
      { key: "hero", label: "Top of the page", icon: "home", fields: [badge(), heading(), body(), image("left", "Left picture", SIZES.faqArt), image("right", "Right picture", SIZES.faqArt)] },
      {
        key: "help",
        label: "Help card",
        icon: "headset",
        fields: [show(), text("heading", "Heading", 60), body("Text"), text("button", "Button text", 40), message(), list("points", "Points", "point", [icon(), text("title", "Title", 60)], { limit: 6 })],
      },
      {
        key: "topics",
        label: "Popular topics",
        icon: "flame",
        fields: [show(), badge(), heading(), body(), text("more", "Link text on each card", 30), list("items", "Cards", "card", [...iconCard(), link("href", "Opens")], { limit: 8 })],
      },
      supportCta("cta", "Support banner"),
      seo,
    ],
  },
  {
    key: "contact",
    label: "Contact",
    icon: "headset",
    path: "/contact",
    about: "The contact page and its forms.",
    sections: [
      {
        key: "hero",
        label: "Top of the page",
        icon: "home",
        fields: [
          badge(),
          text("line1", "Heading, line 1", 40),
          text("gold", "Heading, gold words", 40),
          body("Text"),
          image("image", "Picture", { ...SIZES.wide, hint: "The text covers the left side, so keep the important part on the right." }),
          list("points", "Points", "point", [icon(), text("title", "Title", 40)], { limit: 4 }),
        ],
      },
      {
        key: "info",
        label: "Contact information card",
        icon: "phone",
        about: "The phone number, email and address come from Business details.",
        fields: [
          text("heading", "Heading", 60), body("Text"),
          text("phoneNote", "Line under the phone number", 80), text("emailNote", "Line under the email", 80),
          text("button", "Button text", 40), message(),
        ],
        related: { page: "site", section: "business", label: "Change phone, email or address" },
      },
      {
        key: "form",
        label: "Message form",
        icon: "mail",
        fields: [
          text("heading", "Heading", 60), body("Text"),
          text("nameLabel", "Name: label", 40), text("namePlaceholder", "Name: grey hint", 60),
          text("emailLabel", "Email: label", 40), text("emailPlaceholder", "Email: grey hint", 60),
          text("messageLabel", "Message: label", 40), text("messagePlaceholder", "Message: grey hint", 60),
          text("button", "Button text", 40), text("note", "Small line by the button", 120, { hint: "Also shows under the email box in the offers banner." }),
        ],
      },
      { key: "process", label: "Support process", icon: "bolt", fields: [show(), heading(), body(), list("items", "Steps", "step", iconCard(), { limit: 6, addLast: true })] },
      {
        key: "offers",
        label: "Offers banner",
        icon: "flame",
        fields: [show(), heading(), body(), text("placeholder", "Email box: grey hint", 60), text("button", "Button text", 30), message()],
      },
      seo,
    ],
  },
  legal("privacy", "Privacy Policy", "How you handle people's information."),
  legal("refund", "Refund Policy", "Cancellations and refunds."),
  {
    key: "site",
    label: "Whole Website",
    icon: "gear",
    path: "/",
    about: "Things that show on every page: contact details, logo, menu and footer.",
    sections: [
      {
        key: "business",
        preview: { target: "footer" },
        label: "Business details",
        icon: "phone",
        about: "Change these once and they update everywhere on the website.",
        fields: [
          text("name", "Business name", 60),
          { type: "digits", name: "whatsapp", label: "WhatsApp number", hint: "With the country code and no + or spaces, like 12025550123. Every WhatsApp button uses it." },
          area("message", "Usual WhatsApp message", 300, { hint: "Used by buttons that don't have their own message." }),
          text("phone", "Phone number", 30, { hint: "As it should look on the page.", optional: true }),
          { type: "email", name: "email", label: "Email", optional: true },
          text("address", "Address", 200, { optional: true }),
          text("hours", "Opening hours", 80, { hint: "Shown in the footer. Leave empty to hide.", optional: true }),
          text("serviceArea", "Area you serve", 80, { hint: "Used by Google.", optional: true }),
          text("currency", "Currency sign", 4, { hint: "Shown before every price." }),
        ],
      },
      {
        key: "social",
        preview: { target: "footer" },
        label: "Social media",
        icon: "user",
        about: "An icon shows in the footer for each one you fill in.",
        fields: ["YouTube", "Instagram", "Facebook", "X"].map((n) => ({ type: "url", name: n.toLowerCase(), label: n, hint: "The full address, starting with https://", optional: true })),
      },
      { key: "branding", preview: { target: "header" }, label: "Logo", icon: "shield", fields: [image("logo", "Logo in the top bar", SIZES.logo), image("footerLogo", "Logo in the footer", SIZES.footerLogo)] },
      {
        key: "theme",
        preview: { target: "hero" },
        label: "Theme colours",
        icon: "sun",
        about: "The colours of the whole website. The admin keeps its own look.",
        fields: [
          { type: "color", name: "accent", label: "Main", hint: "Buttons, icons, borders and the gold words." },
          { type: "color", name: "background", label: "Page", hint: "Behind the text on every page. It always stays light, so the text can be read." },
          { type: "color", name: "dark", label: "Dark", hint: "The footer, dark bands and dark buttons. It always stays dark, so white text can be read." },
        ],
      },
      {
        key: "header",
        label: "Menu",
        icon: "layers",
        about: "The links in the top bar. The footer shows the same links.",
        fields: [
          list("links", "Menu links", "link", [text("label", "Name", 24), link("href", "Opens"), icon("icon", "Icon (phone menu)"), toggle("show", "Show in the menu")], { title: "label", limit: 8 }),
          text("button", "Button text", 30),
          message(),
        ],
      },
      {
        key: "footer",
        label: "Footer",
        icon: "grid",
        fields: [
          toggle("showCta", "Show the box at the top of the footer"),
          heading("heading", "Box heading"), body("Box text"), text("button", "Box button text", 40), message(),
          area("about", "Text under the logo", 300),
          text("linksTitle", "Links heading", 40), text("contactTitle", "Contact heading", 40),
          text("privacyLabel", "Privacy Policy link", 40), text("refundLabel", "Refund Policy link", 40),
          text("bigWord", "Big faded word", 16, { optional: true }),
          area("disclaimer", "Small print", 600, { optional: true }),
          text("copyright", "Name after the © and year", 60),
        ],
      },
      {
        key: "seo",
        label: "Google and sharing",
        icon: "search",
        about: "Used for the home page and as a fallback for the others.",
        fields: [
          text("title", "Website title", 90),
          text("suffix", "Name added after other page titles", 40, { hint: "Like \"Plans | Max Vision\"." }),
          area("description", "Description", 200),
          image("shareImage", "Sharing picture", SIZES.share, { optional: true }),
        ],
      },
      { key: "not-found", preview: { path: "/not-found-example" }, label: "Page not found", icon: "info", about: "What people see when a link is wrong.", fields: [text("heading", "Heading", 80), area("text", "Text", 200), text("button", "Button text", 40), text("help", "WhatsApp button text", 40)] },
    ],
  },
];

export const getPage = (key) => pages.find((p) => p.key === key);
export const getSection = (page, section) => getPage(page)?.sections.find((s) => s.key === section);

export const PAGE_LINKS = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/plans", label: "Plans" },
  { href: "/installation", label: "Installation" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/refund", label: "Refund Policy" },
];
