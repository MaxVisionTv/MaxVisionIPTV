export const terms = [1, 2, 3];

export const plans = [
  {
    name: "2 Year Plan",
    badge: "Most Popular",
    price: 250,
    duration: "2 years",
    popular: true,
    features: [
      "25K+ Channels",
      "190K+ Movies & TV Shows",
      "SD/HD/4K Quality",
      "Buffer-Free Streaming",
      "Multi-Device Login",
      "Standard Support",
    ],
  },
  {
    name: "5 Year Plan",
    badge: "Most Value",
    price: 350,
    duration: "5 years",
    popular: false,
    features: [
      "25K+ Channels",
      "190K+ Movies & TV Shows",
      "SD/HD/4K Quality",
      "Buffer-Free Streaming",
      "Multi-Device Login",
      "Priority Support",
    ],
  },
];

export const years = (n) => `${n} year${n === 1 ? "" : "s"}`;

export const addOns = [
  { icon: "layers", title: "Extra connection", text: "Add one more simultaneous connection.", price: 49, unit: "each" },
  { icon: "monitor", title: "Device setup help", text: "We help you install on a new device.", price: 0, unit: "free" },
];
