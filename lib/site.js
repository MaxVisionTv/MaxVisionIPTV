// Business details. Fill in the nulls when the client confirms them:
// anything left null is simply not shown on the site.
export const site = {
  name: "Max Vision",
  tagline: "Premium IPTV Service",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  country: "Australia",
  // Digits only, with country code, e.g. "12025550123".
  // Every WhatsApp button and the contact form send to this number.
  // Taken from the current maxvisiontv.au site; change it here if the USA business gets its own.
  whatsapp: "61485004013",
  phone: "+61 485004013", // from the current maxvisiontv.au site
  address: "6, Central Park Ave, Chippendale, 2008, Australia", // from the current maxvisiontv.au site
  email: "info@maxvisiontv.au", // from the current maxvisiontv.au site; change it if the USA business gets its own
  serviceArea: null, // e.g. "Dallas–Fort Worth, Texas"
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
