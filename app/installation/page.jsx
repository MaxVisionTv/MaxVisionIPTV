import Image from "next/image";
import Icon from "@/components/Icon";
import Sparkles from "@/components/Sparkles";
import InstallGuide from "@/components/InstallGuide";
import WhatsAppButton from "@/components/WhatsAppButton";
import { installDevices } from "@/lib/installation";
// To change a picture, replace its file and keep the name.
import tvPhoto from "@/public/images/install-hero.png";
import supportPhoto from "@/public/images/faq-support.png";

export const metadata = {
  title: "Installation Guide",
  description: "Simple steps to get your streaming apps running on Smart TVs, Firestick, Android TV, Android phones and tablets, iPhone and iPad.",
  alternates: { canonical: "/installation" },
};

const gold = "gold-text";
const badge = "inline-flex items-center gap-2 rounded-full bg-[#f9ecd4] px-4 py-1.5 font-semibold";

const highlights = [
  { icon: "bolt", title: "Quick Setup", text: "4 easy steps" },
  { icon: "shield", title: "Works on All Devices", text: "TV, Mobile & Tablet" },
  { icon: "headset", title: "Need Help?", text: "We're here to help" },
];

const flow = [
  { icon: "monitor", title: "Choose Device", text: "Pick your device below" },
  { icon: "gear", title: "Follow Steps", text: "Easy step-by-step guide" },
  { icon: "play", title: "Install App", text: "Download and set up the app" },
  { icon: "check", title: "Start Watching", text: "Sign in and enjoy" },
];

export default function InstallationPage() {
  return (
    <div className="theme-cream bg-paper overflow-x-clip">
      <section className="relative overflow-hidden">
        <Sparkles parallax />
        {/* Soft gold waves behind the heading. */}
        <svg viewBox="0 0 1440 520" preserveAspectRatio="none" aria-hidden="true" className="wave-drift pointer-events-none absolute -left-[30%] top-0 h-full w-[160%] sm:-left-[10%] sm:w-[120%] lg:-left-[5%] lg:w-[110%]">
          <defs>
            <linearGradient id="install-wave-a" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#f6d79d" stopOpacity="0.75" />
              <stop offset="1" stopColor="#fdf9f3" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="install-wave-b" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#fbe7bd" stopOpacity="0.9" />
              <stop offset="1" stopColor="#fdf9f3" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M0 230C200 140 400 330 690 240S1190 90 1440 210V520H0z" fill="url(#install-wave-a)" />
          <path d="M0 330C260 250 520 400 820 320S1260 230 1440 300V520H0z" fill="url(#install-wave-b)" />
        </svg>

        <div className="wrap relative grid items-center gap-8 pb-10 pt-10 lg:grid-cols-[1.05fr_1fr] lg:pb-14 lg:pt-14">
          <div>
            <p className={`${badge} fade-up`}><Icon name="bolt" className="size-5 text-[#a86f1f]" />Step-by-Step Setup</p>
            <h1 className="h-page fade-up mt-4 font-bold" style={{ "--i": 1 }}>Complete <br className="hidden sm:block" /><span className={gold}>Installation Guide</span></h1>
            <p className="fade-up mt-4 max-w-xl text-lg text-ink-soft" style={{ "--i": 2 }}>Easily set up your streaming apps on your Smart TV, Firestick, Android, iPhone and more with our simple, step-by-step guides.</p>

            <ul className="fade-up mt-6 grid gap-4 sm:grid-cols-3" style={{ "--i": 3 }}>
              {highlights.map((h) => (
                <li key={h.title} className="flex items-center gap-3">
                  <Icon name={h.icon} className="size-9 shrink-0 text-[#c08a28]" />
                  <span className="leading-tight">
                    <strong className="block text-base">{h.title}</strong>
                    <span className="text-base text-ink-soft">{h.text}</span>
                  </span>
                </li>
              ))}
            </ul>

            <div className="fade-up mt-7 flex flex-wrap gap-3" style={{ "--i": 4 }}>
              <a href="#choose-device" className="btn btn-gold font-semibold">
                <Icon name="grid" className="size-6 shrink-0" />
                Choose Your Device
              </a>
              <WhatsAppButton className="btn-quiet font-semibold" message="Hi Max Vision, I need help installing an app on my device:">Get Setup Help</WhatsAppButton>
            </div>
          </div>

          <div className="px-scroll" style={{ "--px-to": "-50px" }}>
            <div aria-hidden="true" className="pop-in mx-auto w-full max-w-md lg:max-w-none" style={{ "--from-x": "48px" }}>
              <Image src={tvPhoto} alt="" sizes="(min-width: 1024px) 45vw, 90vw" className="float h-auto w-full drop-shadow-[0_24px_24px_rgb(60_40_15/0.25)]" />
            </div>
          </div>
        </div>

        {/* The four stages, in order. */}
        <ol className="wrap relative grid gap-4 pb-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5 lg:pb-16">
          {flow.map((f, i) => (
            <li
              key={f.title}
              style={{ "--i": i + 5 }}
              className={`fade-up relative flex min-h-28 items-center gap-4 rounded-2xl p-5 ring-1 ring-inset transition duration-300 hover:-translate-y-1 ${i === 0 ? "bg-linear-to-br from-[#d39a3f] to-[#e8b45a] text-white shadow-[0_18px_30px_-14px_rgb(168_111_31/0.8)] ring-transparent" : "bg-white/85 shadow-[0_18px_36px_-28px_rgb(90_60_20/0.55)] ring-[#eadbc4] hover:ring-[#d9a44c]"}`}
            >
              <span className={`grid size-14 shrink-0 place-items-center rounded-full ${i === 0 ? "bg-white/25" : "bg-[#fbe7bd] text-[#a86f1f]"}`}>
                <Icon name={f.icon} className="size-7" />
              </span>
              <span className="leading-snug">
                <strong className="block text-lg">{i + 1}. {f.title}</strong>
                <span className={`mt-0.5 block text-base ${i === 0 ? "text-white/90" : "text-ink-soft"}`}>{f.text}</span>
              </span>
              {/* Dotted link to the next stage. */}
              {i < flow.length - 1 && <span aria-hidden="true" className="absolute -right-5 top-1/2 hidden w-5 border-t-2 border-dotted border-[#d9a44c] lg:block" />}
            </li>
          ))}
        </ol>
      </section>

      <InstallGuide devices={installDevices} />

      <section id="help" className="wrap scroll-mt-28 pb-16 lg:pb-24">
        <div className="relative isolate grid items-end overflow-hidden rounded-3xl bg-linear-to-br from-[#fff1d6] via-[#fff8ea] to-[#f9e2b4] ring-1 ring-inset ring-[#f0dcb8] md:grid-cols-[1fr_1.6fr]">
          <div className="flex justify-center px-6 pt-6 md:px-8 md:pt-8">
            <Image src={supportPhoto} alt="Support team member with a headset at a laptop" sizes="(min-width: 768px) 35vw, 70vw" className="float h-auto w-64 max-w-full drop-shadow-[0_20px_20px_rgb(60_40_15/0.2)] md:w-full md:max-w-sm" />
          </div>
          <div className="px-6 pb-10 pt-4 text-center md:py-12 md:pr-10">
            <p className={badge}><Icon name="chat" className="size-5 text-[#a86f1f]" />Still Stuck?</p>
            <h2 className="h-section mt-4 font-bold">Having trouble? <span className={gold}>We&apos;re here to help.</span></h2>
            <p className="mt-3 text-lg text-ink-soft">Message us on WhatsApp and we&apos;ll walk you through it.</p>
            <WhatsAppButton className="btn-main mt-6 font-semibold" message="Hi Max Vision, I need help installing an app on my device:">Contact Support</WhatsAppButton>
          </div>
        </div>
      </section>
    </div>
  );
}
