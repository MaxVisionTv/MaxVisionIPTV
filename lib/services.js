export const services = [
  {
    id: "live-channels",
    photo: { src: "/images/svc-live-channels.png", alt: "Smart TV displaying live TV channels from around the world" },
    title: "Live TV channels",
    short: "25K+ live channels from around the world.",
    body: "Access a massive library of live TV channels covering entertainment, news, kids, music and more from over 30 countries, all in one place.",
    includes: [
      "25,000+ live channels worldwide",
      "HD, FHD & 4K quality streams",
      "Channels from 30+ countries",
      "Updated channel list every week",
    ],
  },
  {
    id: "sports",
    photo: { src: "/images/svc-sports.png", alt: "TV showing live cricket, football, NFL, NBA and F1 sports" },
    title: "Live sports streaming",
    short: "Every match, every league, in real time.",
    body: "Watch live matches and highlights from 30+ countries. Cricket, football, NFL, NBA, F1, UFC and more, with zero buffering during the big moments.",
    includes: [
      "Cricket, football, NFL, NBA & more",
      "Live matches from 30+ countries",
      "PPV events included at no extra cost",
      "Instant replays and highlights",
    ],
  },
  {
    id: "movies",
    photo: { src: "/images/svc-movies.png", alt: "Home theater setup streaming blockbuster movies" },
    title: "Movies & TV shows",
    short: "190K+ movies and series on demand.",
    body: "Blockbusters, indie gems, classic cinema and the latest releases. Our Video On Demand library is updated daily so you never run out of content.",
    includes: [
      "190,000+ movies & TV shows",
      "New releases added daily",
      "Bollywood, Hollywood & regional content",
      "SD, HD, FHD & 4K quality",
    ],
  },
  {
    id: "series",
    photo: { src: "/images/svc-series.png", alt: "TV showing popular series like Game of Thrones and Money Heist" },
    title: "Series & originals",
    short: "Binge-worthy shows updated daily.",
    body: "From the biggest streaming originals to classic TV series. Watch complete seasons of your favourite shows, with new episodes added as they drop.",
    includes: [
      "Complete seasons available",
      "New episodes added daily",
      "International series & dramas",
      "Kids and family shows included",
    ],
  },
  {
    id: "multi-device",
    photo: { src: "/images/svc-multi-device.png", alt: "TV, tablet, phone and laptop all streaming the same content" },
    title: "Multi-device support",
    short: "Watch on any device, anywhere.",
    body: "One subscription works across all your devices. Smart TV, Android box, iPhone, iPad, MacBook, Windows PC, Fire Stick and more.",
    includes: [
      "Smart TV, Android TV & Fire Stick",
      "iPhone, iPad & MacBook",
      "Android phone & tablet",
      "Windows & Linux PC",
    ],
  },
  {
    id: "support",
    photo: { src: "/images/svc-support.png", alt: "24/7 WhatsApp customer support agent ready to help" },
    title: "24/7 customer support",
    short: "We're always here when you need us.",
    body: "Our dedicated support team is available around the clock via WhatsApp. Quick setup help, troubleshooting, and device configuration, all sorted fast.",
    includes: [
      "24/7 WhatsApp support",
      "Remote setup assistance",
      "Troubleshooting & device help",
      "Fast response time guaranteed",
    ],
  },
];

export const usd = (n) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);
