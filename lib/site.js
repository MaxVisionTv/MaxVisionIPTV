// Business details. Fill in the nulls when the client confirms them:
// anything left null is simply not shown on the site.
export const site = {
  name: "Max Vision",
  tagline: "Premium IPTV Service",
  // The one address Google and link previews should use. Written here, not in the hosting settings, so it can't go missing.
  url: "https://www.maxvisiontv.com",
  country: "USA",
  // Digits only, with country code, e.g. "12025550123".
  // Every WhatsApp button and the contact form send to this number.
  // Still the maxvisiontv.au number: replace phone, whatsapp and email with the USA business's own.
  whatsapp: "61485004013",
  phone: "+61 485004013",
  address: "United States", // replace with the real USA street address when there is one
  email: "info@maxvisiontv.au",
  serviceArea: "United States",
  hours: null, // e.g. "Mon–Sat, 9am–7pm"
  // Full profile links. An icon appears in the footer for each one filled in.
  social: { youtube: null, instagram: null, facebook: null, x: null },
};

export function whatsappLink(message = "Hi Max Vision, I'd like help setting up my TV.") {
  const text = encodeURIComponent(message);
  return site.whatsapp
    ? `https://wa.me/${site.whatsapp}?text=${text}`
    : `https://wa.me/?text=${text}`;
}

export const nav = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/plans", label: "Plans" },
  { href: "/installation", label: "Installation" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];
