import Image from "next/image";
import Link from "next/link";
import Icon from "@/components/Icon";
import Sparkles from "@/components/Sparkles";
import WhatsAppButton from "@/components/WhatsAppButton";
import { services } from "@/lib/services";

export const metadata = {
  title: "Services",
  description: "25K+ live channels, 190K+ movies & shows, live sports, series and multi-device support with 24/7 customer care.",
  alternates: { canonical: "/services" },
};

const gold = "gold-text";
const badge = "inline-flex items-center gap-2 rounded-full bg-[#f9ecd4] px-4 py-1.5 font-semibold";

const icons = {
  "live-channels": "tv",
  sports: "bolt",
  movies: "play",
  series: "layers",
  "multi-device": "stick",
  support: "chat",
};

export default function ServicesPage() {
  return (
    <div className="theme-cream bg-paper overflow-x-clip">
      <section className="relative overflow-hidden">
        <Sparkles parallax />
        <svg viewBox="0 0 1440 420" preserveAspectRatio="none" aria-hidden="true" className="wave-drift pointer-events-none absolute -left-[30%] top-0 h-full w-[160%] sm:-left-[10%] sm:w-[120%] lg:-left-[5%] lg:w-[110%]">
          <defs>
            <linearGradient id="services-wave-a" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#f6d79d" stopOpacity="0.75" />
              <stop offset="1" stopColor="#fdf9f3" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="services-wave-b" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#fbe7bd" stopOpacity="0.9" />
              <stop offset="1" stopColor="#fdf9f3" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M0 190C200 110 400 270 690 200S1190 70 1440 170V420H0z" fill="url(#services-wave-a)" />
          <path d="M0 270C260 200 520 330 820 262S1260 190 1440 250V420H0z" fill="url(#services-wave-b)" />
        </svg>
        <div className="wrap relative pb-10 pt-10 text-center lg:pt-14">
          <p className={`${badge} fade-up`}><Icon name="tv" className="size-5 text-[#a86f1f]" />What We Offer</p>
          <h1 className="h-page fade-up mx-auto mt-4 max-w-2xl font-bold" style={{ "--i": 1 }}>Premium IPTV{" "}
            <span className="relative sm:inline-block">
              <span className={gold}>entertainment</span>
              <svg viewBox="0 0 400 24" preserveAspectRatio="none" aria-hidden="true" className="pointer-events-none absolute -bottom-2 left-0 hidden h-3 w-full sm:block">
                <defs>
                  <linearGradient id="svc-swoosh" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0" stopColor="#a86f1f" stopOpacity="0" />
                    <stop offset="0.2" stopColor="#d9a233" />
                    <stop offset="0.6" stopColor="#f8d58a" />
                    <stop offset="1" stopColor="#c08a28" />
                  </linearGradient>
                </defs>
                <path className="draw" pathLength="1" d="M4 17C80 6 190 4 396 11" fill="none" stroke="url(#svc-swoosh)" strokeWidth="5" strokeLinecap="round" />
              </svg>
            </span>
          </h1>
          <p className="fade-up mx-auto mt-4 max-w-xl text-lg text-ink-soft" style={{ "--i": 2 }}>Enjoy unlimited entertainment with premium OTT apps — all in one place, with a sleek viewing experience.</p>
        </div>
      </section>

      {/* Services grid */}
      <div className="wrap pb-16 lg:pb-24">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <section key={s.id} id={s.id} className="rise group relative flex flex-col overflow-hidden rounded-3xl bg-white/85 shadow-[0_24px_50px_-34px_rgb(90_60_20/0.55)] ring-1 ring-inset ring-[#eadbc4]">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image src={s.photo.src} alt={s.photo.alt} fill sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 96vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <span className="absolute left-4 top-4 grid size-12 place-items-center rounded-xl bg-linear-to-br from-[#d39a3f] to-[#a86f1f] shadow-[0_10px_20px_-8px_rgb(168_111_31/0.8)]">
                  <Icon name={icons[s.id]} className="size-6 text-white" />
                </span>
                <h2 className="absolute bottom-4 left-5 right-5 text-2xl font-bold text-white">{s.title}</h2>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <p className="text-lg text-ink-soft">{s.body}</p>
                <ul className="mt-5 flex-1 space-y-2.5">
                  {s.includes.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-base">
                      <Icon name="check" className="mt-0.5 size-5 shrink-0 text-[#c08a28]" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          ))}
        </div>
      </div>

      {/* Setup devices */}
      <section className="wrap scroll-mt-28 pb-16 lg:pb-24">
        <div className="text-center">
          <p className={badge}><Icon name="stick" className="size-5 text-[#a86f1f]" />Setup Devices</p>
          <h2 className="h-section mt-4 font-bold">Works on <span className={gold}>every device</span></h2>
          <p className="mx-auto mt-3 max-w-xl text-lg text-ink-soft">We support all major devices and software, including Smart TV, Android TV, Tablets, Android Phone, iPhone, Windows, Linux and Mac.</p>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-3">
          {[
            { title: "iPhone / iPad / MacBook", desc: "Stream on all Apple devices with our easy setup guide.", icon: "mobile" },
            { title: "Android / Google TV", desc: "Full support for Android phones, tablets and Google TV.", icon: "tv" },
            { title: "Samsung / LG Smart TV", desc: "Direct app setup on Samsung and LG Smart TVs.", icon: "monitor" },
          ].map((d) => (
            <div key={d.title} className="flex flex-col items-center rounded-3xl bg-white/85 p-8 text-center shadow-[0_24px_50px_-34px_rgb(90_60_20/0.55)] ring-1 ring-inset ring-[#eadbc4]">
              <span className="grid size-16 place-items-center rounded-2xl bg-linear-to-br from-[#d39a3f] to-[#a86f1f] shadow-[0_10px_20px_-8px_rgb(168_111_31/0.8)]">
                <Icon name={d.icon} className="size-7 text-white" />
              </span>
              <h3 className="mt-5 text-xl font-bold tracking-tight">{d.title}</h3>
              <p className="mt-2 text-base text-ink-soft">{d.desc}</p>
              <WhatsAppButton className="btn-main mt-6 w-full font-semibold" message={`Hi Max Vision, I need help setting up on my ${d.title}.`}>Setup Help</WhatsAppButton>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="wrap pb-16 lg:pb-24">
        <div className="relative isolate overflow-hidden rounded-3xl bg-linear-to-br from-[#fff1d6] via-[#fff8ea] to-[#f9e2b4] p-8 text-center ring-1 ring-inset ring-[#f0dcb8] sm:p-12">
          <p className={badge}><Icon name="chat" className="size-5 text-[#a86f1f]" />Ready to Start?</p>
          <h2 className="h-section mt-4 font-bold">Start your <span className={gold}>free trial</span> today</h2>
          <p className="mx-auto mt-3 max-w-xl text-lg text-ink-soft">Join Max Vision IPTV for a free 24-hour trial. Experience 25K+ channels and 190K+ movies before you subscribe.</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <WhatsAppButton className="btn-main font-semibold" message="Hi Max Vision, I'd like to start a free trial.">Start Free Trial</WhatsAppButton>
            <Link href="/plans" className="btn btn-quiet bg-white font-semibold">See Plans</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
