import Image from "next/image";
import Link from "next/link";
import Devices from "@/components/Devices";
import MoviePosters from "@/components/MoviePosters";
import StreamingLogos from "@/components/StreamingLogos";
import FaqList from "@/components/FaqList";
import HeroSlider from "@/components/HeroSlider";
import Icon from "@/components/Icon";
import Sparkles from "@/components/Sparkles";
import WhatsAppButton from "@/components/WhatsAppButton";
import { faqs } from "@/lib/faqs";
import { everyPackage, packages } from "@/lib/packages";
import { services } from "@/lib/services";
import { site } from "@/lib/site";
// To change a picture, replace its file and keep the name.
import heroPhoto from "@/public/images/home-hero.png";
import heroPhoto2 from "@/public/images/home-hero-2.png";
import heroPhoto3 from "@/public/images/home-hero-3.png";
import supportPhoto from "@/public/images/faq-support.png";

export const metadata = {
  description: "Max Vision IPTV — 25K+ live channels, 190K+ movies & shows, live sports, 4K streaming on all devices. Start your free trial today.",
  alternates: { canonical: "/" },
};

const gold = "gold-text";
const badge = "inline-flex items-center gap-2 rounded-full bg-[#f9ecd4] px-4 py-1.5 font-semibold";
const card = "rounded-3xl bg-white/85 ring-1 ring-inset ring-[#eadbc4] shadow-[0_24px_50px_-34px_rgb(90_60_20/0.55)]";

const highlights = [
  { icon: "tv", title: "25K+ Channels", text: "Live TV from 30+ countries" },
  { icon: "play", title: "190K+ Movies", text: "Updated daily, 4K quality" },
  { icon: "bolt", title: "Zero Buffering", text: "99.9% uptime guaranteed" },
];

const reasons = [
  { icon: "tv", title: "25K+ Channels", text: "Access a massive global library of live TV channels from every region on earth." },
  { icon: "layers", title: "190K+ Movies & Shows", text: "Never run out of content with our huge Video On Demand library, updated daily." },
  { icon: "monitor", title: "High-Quality Streaming", text: "Enjoy crisp SD, HD, FHD, and stunning 4K streaming quality on supported content." },
  { icon: "bolt", title: "Buffer-Free Streaming", text: "Ultra-fast server network ensures 99.9% uptime with no buffering during big matches." },
  { icon: "stick", title: "Multi-Device Support", text: "Watch smoothly on your Smart TV, Android box, iOS, Mac, Windows, and Tablet." },
  { icon: "chat", title: "24/7 Support", text: "Our dedicated support team is available around the clock to assist you via WhatsApp." },
];

const steps = [
  { icon: "chat", title: "Message us", text: "Send us a WhatsApp message and tell us which plan you'd like." },
  { icon: "card", title: "Pick a plan", text: "Choose your subscription — 2 Year or 5 Year — and complete payment." },
  { icon: "tool", title: "Get set up", text: "We send you login details and help you install on all your devices." },
  { icon: "play", title: "Start watching", text: "Enjoy 25K+ channels, 190K+ movies and live sports instantly." },
];

const packageIcons = ["monitor", "layers", "bolt"];
const ticker = ["25K+ Live Channels", "190K+ Movies & Shows", "Live Sports Streaming", "4K Ultra HD Quality", "Multi-Device Support", "24/7 WhatsApp Support"];

// Soft gold glow that drifts at its own speed behind a section.
function Orb({ className, from, to }) {
  return <span aria-hidden="true" className={`px-view pointer-events-none absolute -z-10 rounded-full bg-[radial-gradient(closest-side,rgb(248_213_138/0.6),transparent)] blur-2xl ${className}`} style={{ "--px-from": from, "--px-to": to }} />;
}

function Heading({ icon, label, children }) {
  return (
    <div className="text-center">
      <p className={badge}><Icon name={icon} className="size-5 text-[#a86f1f]" />{label}</p>
      <h2 className="h-section mt-4 font-bold">{children}</h2>
    </div>
  );
}

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    name: site.name,
    url: site.url,
    logo: `${site.url}/logo.png`,
    description: "Premium IPTV service with 25K+ channels, 190K+ movies and live sports streaming in 4K.",
    ...(site.phone && { telephone: site.phone }),
    ...(site.email && { email: site.email }),
    ...(site.serviceArea && { areaServed: site.serviceArea }),
  };

  return (
    <div className="theme-cream bg-paper overflow-x-clip">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

      <section className="relative overflow-hidden lg:flex lg:min-h-[calc(100svh-5.5rem)] lg:items-center">
        <Sparkles parallax />
        {/* Soft gold waves behind the heading. */}
        <div aria-hidden="true" className="px-scroll pointer-events-none absolute inset-0" style={{ "--px-to": "280px" }}>
        <svg viewBox="0 0 1440 560" preserveAspectRatio="none" aria-hidden="true" className="wave-drift absolute -left-[30%] top-0 h-full w-[160%] sm:-left-[10%] sm:w-[120%] lg:-left-[5%] lg:w-[110%]">
          <defs>
            <linearGradient id="home-wave-a" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#f6d79d" stopOpacity="0.75" />
              <stop offset="1" stopColor="#fdf9f3" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="home-wave-b" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#fbe7bd" stopOpacity="0.9" />
              <stop offset="1" stopColor="#fdf9f3" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M0 250C200 170 400 330 690 260S1190 110 1440 230V560H0z" fill="url(#home-wave-a)" />
          <path d="M0 350C260 280 520 410 820 342S1260 270 1440 330V560H0z" fill="url(#home-wave-b)" />
        </svg>
        </div>

        <div className="wrap relative grid items-center gap-0 pb-14 pt-5 lg:grid-cols-[1fr_1.1fr] lg:gap-8 lg:py-8">
          {/* On phones this wrapper dissolves, so heading, button, picture and the rest can be ordered freely. */}
          <div className="px-scroll-lg max-lg:contents" style={{ "--px-to": "70px" }}>
            <p className={`${badge} fade-up max-lg:order-1 max-lg:justify-self-start`}><Icon name="tv" className="size-5 text-[#a86f1f]" />Premium IPTV Service</p>
            <h1 className="h-hero fade-up mt-5 font-bold max-lg:order-2" style={{ "--i": 1, fontSize: "clamp(min(2.9rem, 13.5vw, 6.2svh), min(5.9vw, 7.4vh), 5.75rem)" }}>
              Enjoy Top{" "}<br className="hidden sm:block" />Entertainment with{" "}
              <span className="relative sm:inline-block">
                <span className={gold}>Flawless Streaming</span>
                {/* Gold brush stroke that draws itself under the words. */}
                <svg viewBox="0 0 400 24" preserveAspectRatio="none" aria-hidden="true" className="pointer-events-none absolute -bottom-3 left-0 hidden h-4 w-full sm:block">
                  <defs>
                    <linearGradient id="swoosh" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0" stopColor="#a86f1f" stopOpacity="0" />
                      <stop offset="0.2" stopColor="#d9a233" />
                      <stop offset="0.6" stopColor="#f8d58a" />
                      <stop offset="1" stopColor="#c08a28" />
                    </linearGradient>
                  </defs>
                  <path className="draw" pathLength="1" d="M4 17C80 6 190 4 396 11" fill="none" stroke="url(#swoosh)" strokeWidth="5" strokeLinecap="round" />
                </svg>
              </span>
            </h1>
            <div className="fade-up mt-5 max-lg:order-3 lg:hidden" style={{ "--i": 2 }}>
              <WhatsAppButton className="btn-gold font-semibold" message="Hi Max Vision, I'd like to start a free trial.">Start Free Trial</WhatsAppButton>
            </div>
            <p className="fade-up mt-7 max-w-xl text-lg leading-relaxed text-ink-soft max-lg:order-5" style={{ "--i": 2 }}>Welcome to Max Vision. Enjoy Top-Rated Channels, Movies and TV Shows From Around The Globe With The Best Streaming Experience across all your devices.</p>

            <ul className="fade-up mt-7 grid gap-5 border-t border-[#e3d3b8] pt-6 max-lg:order-6 sm:grid-cols-3 sm:gap-6" style={{ "--i": 3 }}>
              {highlights.map((h) => (
                <li key={h.title} className="flex items-center gap-4 sm:flex-col sm:items-start sm:gap-3">
                  <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-[#fbe7bd] text-[#a86f1f] shadow-[0_10px_20px_-12px_rgb(168_111_31/0.7)]"><Icon name={h.icon} className="size-6" /></span>
                  <span className="leading-snug">
                    <strong className="block text-lg">{h.title}</strong>
                    <span className="block text-base text-ink-soft lg:[@media(max-height:800px)]:hidden">{h.text}</span>
                  </span>
                </li>
              ))}
            </ul>

            <div className="fade-up mt-8 flex flex-wrap gap-4 max-lg:order-7" style={{ "--i": 4 }}>
              <WhatsAppButton className="btn-gold font-semibold" message="Hi Max Vision, I'd like to start a free trial.">Start Free Trial</WhatsAppButton>
              <Link href="/plans" className="btn btn-quiet bg-white font-semibold">View Plans</Link>
            </div>
          </div>

          <div className="px-scroll-lg hero-art max-lg:order-4 max-lg:mt-6" style={{ "--px-to": "-170px" }}>
            <div aria-hidden="true" className="pop-in relative isolate mx-auto w-full max-w-lg lg:max-w-none" style={{ "--from-x": "48px" }}>
              {/* Glowing gold arc behind the TV. */}
              <span style={{ "--mx-d": "-34px", "--my-d": "-20px" }} className="mpx halo absolute inset-x-[6%] -top-[4%] bottom-[10%] -z-10 rounded-full bg-[radial-gradient(closest-side,rgb(248_213_138/0.55),rgb(251_231_189/0.25)_60%,transparent)] ring-1 ring-[#e3aa45]/40 shadow-[0_0_90px_10px_rgb(248_213_138/0.55)]" />
              <HeroSlider slides={[{ src: heroPhoto }, { src: heroPhoto2 }, { src: heroPhoto3 }]} />
              <p className="mpx float absolute -top-[3%] left-[2%] hidden items-center gap-2.5 rounded-2xl bg-white/90 py-2 pl-2 pr-4 text-base font-semibold shadow-[0_18px_40px_-18px_rgb(90_60_20/0.6)] ring-1 ring-inset ring-[#eadbc4] backdrop-blur sm:flex" style={{ "--d": "0.4s", "--mx-d": "42px", "--my-d": "26px" }}>
                <span className="grid size-9 place-items-center rounded-xl bg-linear-to-br from-[#e3aa45] to-[#a86f1f] text-white"><Icon name="monitor" className="size-5" /></span>
                4K Ultra HD quality
              </p>
              <p className="mpx float absolute -bottom-[6%] right-[6%] hidden items-center gap-2.5 rounded-2xl bg-white/90 py-2 pl-2 pr-4 text-base font-semibold shadow-[0_18px_40px_-18px_rgb(90_60_20/0.6)] ring-1 ring-inset ring-[#eadbc4] backdrop-blur sm:flex" style={{ "--d": "1.6s", "--mx-d": "-36px", "--my-d": "-22px" }}>
                <span className="grid size-9 place-items-center rounded-xl bg-[#17120f] text-gold-lit"><Icon name="bolt" className="size-5" /></span>
                Buffer-free streaming
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Endless ticker of what we do. */}
      <div aria-hidden="true" className="marquee-band mb-16 overflow-hidden py-6 lg:mb-24">
        <div className="band-tilt -rotate-1 scale-105 border-y border-gold/50 bg-[#17120f] py-4 shadow-[0_20px_40px_-24px_rgb(60_35_10/0.7)]">
          <div className="marquee-track">
            {[...ticker, ...ticker, ...ticker, ...ticker].map((t, i) => (
              <span key={i} className="flex shrink-0 items-center gap-8 pr-8 text-xl font-semibold uppercase tracking-widest text-gold-lit">
                {t}
                <span className="size-2.5 rotate-45 bg-gold" />
              </span>
            ))}
          </div>
        </div>
      </div>

      <section className="wrap relative isolate pb-16 lg:pb-24">
        <Orb className="-left-24 top-10 size-72" from="140px" to="-140px" />
        <Orb className="-right-24 bottom-10 size-80" from="-100px" to="160px" />
        <h2 className="h-page text-center font-bold">Why Choose <span className={gold}>Max Vision</span></h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-lg text-ink-soft">We bring you the best possible experience built with state of the art technology.</p>
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3">
          {reasons.map((r, i) => (
            <li key={r.title} style={{ "--i": i }} className={`${card} rise group relative overflow-hidden p-8 transition duration-300 hover:-translate-y-1 hover:ring-[#d9a44c] hover:shadow-[0_30px_60px_-30px_rgb(168_111_31/0.6)]`}>
              <span aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 size-44 rounded-full bg-[#f8d58a]/0 blur-2xl transition duration-500 group-hover:bg-[#f8d58a]/60" />
              <span className="relative grid size-20 place-items-center rounded-2xl bg-[#fbe7bd] text-[#bd8420] transition duration-300 group-hover:bg-linear-to-br group-hover:from-[#e3aa45] group-hover:to-[#a86f1f] group-hover:text-white group-hover:shadow-[0_14px_24px_-10px_rgb(168_111_31/0.8)]"><Icon name={r.icon} className="size-9" /></span>
              <h3 className="relative mt-6 text-2xl font-bold tracking-tight">{r.title}</h3>
              <p className="relative mt-2 text-lg text-ink-soft">{r.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap pb-16 lg:pb-24">
        <Heading icon="tv" label="Our Services">Everything you need, <span className={gold}>all in one place</span></Heading>
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <li key={s.id} className="rise">
              <Link href={`/services#${s.id}`} className={`${card} group flex h-full flex-col overflow-hidden transition duration-300 hover:-translate-y-1 hover:ring-[#d9a44c]`}>
                <span className="relative block aspect-[4/3] overflow-hidden bg-ink">
                  <Image src={s.photo.src} alt="" fill sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 96vw" className="drift object-cover transition-transform duration-700 group-hover:scale-105" />
                  <span className="absolute left-4 top-4 grid size-11 place-items-center rounded-xl bg-linear-to-br from-[#d39a3f] to-[#a86f1f] font-bold text-white shadow-[0_10px_20px_-8px_rgb(168_111_31/0.8)]">{String(i + 1).padStart(2, "0")}</span>
                </span>
                <span className="flex flex-1 flex-col p-6">
                  <h3 className="text-2xl font-bold tracking-tight">{s.title}</h3>
                  <span className="mt-2 text-lg text-ink-soft">{s.short}</span>
                  <span className="mt-auto pt-5 text-lg font-semibold text-[#8a5a12]">Learn more</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section id="packages" className="wrap relative isolate scroll-mt-28 pb-16 lg:pb-24">
        <Orb className="-right-32 top-0 size-96" from="160px" to="-160px" />
        <Orb className="-left-32 bottom-20 size-72" from="-80px" to="140px" />
        <Heading icon="trophy" label="Content Library">What do you <span className={gold}>watch most?</span></Heading>
        <p className="mx-auto mt-3 max-w-xl text-center text-lg text-ink-soft">Sports, movies or series — Max Vision has it all. Explore what&apos;s included in every plan.</p>
        <ul className="mt-10 grid gap-5 lg:grid-cols-3">
          {packages.map((p) => (
            <li key={p.id} id={p.id} className={`${card} rise flex scroll-mt-28 flex-col overflow-hidden`}>
              <div className="relative aspect-[16/10] overflow-hidden bg-ink">
                <Image src={p.photo.src} alt={p.photo.alt} fill sizes="(min-width: 1024px) 30vw, 96vw" className="parallax-zoom object-cover object-[50%_38%]" />
                <span className="absolute left-4 top-4 rounded-full bg-white/90 px-4 py-1.5 text-base font-bold shadow-lg backdrop-blur">{p.watch}</span>
              </div>
              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <h3 className="text-2xl font-bold tracking-tight">{p.title}</h3>
                <p className="mt-2 text-lg text-ink-soft">{p.short}</p>
                <ul className="mt-5 space-y-3">
                  {p.includes.map((x) => (
                    <li key={x} className="flex items-start gap-3 text-lg">
                      <Icon name="check" className="mt-0.5 size-6 shrink-0 text-[#c08a28]" />
                      {x}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-7">
                  <Link href="/plans" className="btn btn-gold w-full justify-center font-semibold">View Plans</Link>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <ul className="mt-8 grid gap-4 sm:grid-cols-3">
          {everyPackage.map(([name, text], i) => (
            <li key={name} className="flex items-start gap-4 rounded-2xl bg-[#fff3dc] p-5 ring-1 ring-inset ring-[#f0dcb8]">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-white text-[#a86f1f]"><Icon name={packageIcons[i]} className="size-6" /></span>
              <span>
                <strong className="block text-xl">{name}</strong>
                <span className="text-lg text-ink-soft">{text}</span>
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap pb-16 lg:pb-24">
        <div className="open-wide relative isolate flex flex-col overflow-hidden rounded-3xl bg-ink shadow-[0_40px_70px_-40px_rgb(60_35_10/0.7)] ring-1 ring-[#d9a44c]/40 sm:h-[24rem] sm:flex-row sm:items-end lg:h-[34rem]">
          {/* Phone: the picture keeps its own shape and the words sit under it. From tablets up the words sit on the picture. */}
          <div className="relative aspect-[1821/864] w-full shrink-0 overflow-hidden sm:absolute sm:inset-0 sm:-z-20 sm:aspect-auto">
            <Image src="/images/living-room-2.jpg" alt="Warm living room with entertainment setup" fill sizes="(min-width: 1280px) 1200px, 96vw" className="banner-img drift-strong object-cover object-[50%_30%]" />
          </div>
          <div className="absolute inset-0 -z-10 hidden bg-linear-to-t from-black/80 via-black/20 to-transparent to-60% sm:block" />
          <h2 className="banner-text px-view h-section max-w-3xl p-6 font-bold text-white sm:p-10 sm:text-[clamp(2.4rem,4vw,3.75rem)] lg:p-14" style={{ "--px-from": "60px", "--px-to": "-30px" }}>Unlimited entertainment. <span className="text-gold-lit">One subscription.</span></h2>
        </div>
      </section>

      <section className="wrap relative isolate pb-16 lg:pb-24">
        <Orb className="left-1/3 -top-10 size-80" from="120px" to="-120px" />
        <Heading icon="bolt" label="How It Works">Start streaming in <span className={gold}>4 easy steps</span></Heading>
        <div className="relative mt-10">
        {/* Gold line that draws itself across the steps as you scroll. */}
        <span aria-hidden="true" className="line-grow absolute left-10 right-10 top-[2.95rem] hidden h-0.5 origin-left bg-linear-to-r from-[#e3aa45] via-[#f8d58a] to-[#e3aa45] lg:block" />
        <ol className="relative grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title} style={{ "--i": i }} className={`${card} rise p-6`}>
              <div className="flex items-center justify-between">
                <span className="grid size-12 place-items-center rounded-xl bg-linear-to-br from-[#d39a3f] to-[#a86f1f] text-xl font-bold text-white shadow-[0_10px_20px_-8px_rgb(168_111_31/0.7)]">{i + 1}</span>
                <span className="grid size-12 place-items-center rounded-full bg-[#fbe7bd] text-[#a86f1f]"><Icon name={s.icon} className="size-6" /></span>
              </div>
              <h3 className="mt-5 text-xl font-bold tracking-tight">{s.title}</h3>
              <p className="mt-2 text-lg text-ink-soft">{s.text}</p>
            </li>
          ))}
        </ol>
        </div>
      </section>

      <StreamingLogos />

      <MoviePosters />

      <Devices />

      <section className="wrap grid gap-10 pb-16 lg:grid-cols-[1fr_1.5fr] lg:gap-16 lg:pb-24">
        <div>
          <p className={badge}><Icon name="info" className="size-5 text-[#a86f1f]" />FAQ</p>
          <h2 className="h-section mt-4 font-bold">Good to <span className={gold}>know</span></h2>
          <p className="mt-3 max-w-xs text-lg text-ink-soft">Quick answers before you message us.</p>
          <Link href="/faq" className="btn btn-gold mt-6 font-semibold">See All FAQs</Link>
        </div>
        <FaqList items={faqs.filter((f) => f.home)} />
      </section>

      <section className="wrap pb-16 lg:pb-24">
        <div className="relative isolate grid items-end overflow-hidden rounded-3xl bg-linear-to-br from-[#fff1d6] via-[#fff8ea] to-[#f9e2b4] ring-1 ring-inset ring-[#f0dcb8] md:grid-cols-[1fr_1.6fr]">
          <div className="px-view flex justify-center px-6 pt-6 md:px-8 md:pt-8" style={{ "--px-from": "50px", "--px-to": "-10px" }}>
            <Image src={supportPhoto} alt="Support team member with a headset at a laptop" sizes="(min-width: 768px) 35vw, 70vw" className="float h-auto w-64 max-w-full drop-shadow-[0_20px_20px_rgb(60_40_15/0.2)] md:w-full md:max-w-sm" />
          </div>
          <div className="px-6 pb-10 pt-4 text-center md:py-12 md:pr-10">
            <p className={badge}><Icon name="chat" className="size-5 text-[#a86f1f]" />Ready When You Are</p>
            <h2 className="h-section mt-4 font-bold">Ready to start <span className={gold}>streaming?</span></h2>
            <p className="mt-3 text-lg text-ink-soft">Message us on WhatsApp and we&apos;ll get you set up in minutes.</p>
            <WhatsAppButton className="btn-main mt-6 font-semibold">Message us on WhatsApp</WhatsAppButton>
          </div>
        </div>
      </section>
    </div>
  );
}
