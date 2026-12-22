import Image from "next/image";
import Link from "next/link";
import FaqExplorer from "@/components/FaqExplorer";
import Icon from "@/components/Icon";
import Sparkles from "@/components/Sparkles";
import WhatsAppButton from "@/components/WhatsAppButton";
import { faqs, faqCategories } from "@/lib/faqs";
// To change a picture, replace its file and keep the name.
import leftPhoto from "@/public/images/faq-tv.png";
import rightPhoto from "@/public/images/faq-popcorn.png";
import supportPhoto from "@/public/images/faq-support.png";

export const metadata = {
  title: "FAQ",
  description: "Answers about setup, billing, content, devices and more. Step-by-step guides for your TV and streaming device.",
  alternates: { canonical: "/faq" },
};

const gold = "gold-text";
const badge = "inline-flex items-center gap-2 rounded-full bg-[#f9ecd4] px-4 py-1.5 font-semibold";

const topics = [
  { icon: "play", title: "Subscriptions & Pricing", text: "Plans, durations and how to pay.", href: "/plans" },
  { icon: "gear", title: "Setup & Installation", text: "Install on your TV, Firestick, phone and more.", href: "/installation" },
  { icon: "trophy", title: "Sports & Movies", text: "Live sports, PPV events and 190K+ movies.", href: "/services" },
  { icon: "headset", title: "Technical Support", text: "Buffering, sound and picture problems.", href: "/installation" },
];

function Section({ badgeIcon, badgeText, title, children }) {
  return (
    <div className="text-center">
      <p className={badge}><Icon name={badgeIcon} className="size-5 text-[#a86f1f]" />{badgeText}</p>
      <h2 className="h-section mt-4 font-bold">{title}</h2>
      {children}
    </div>
  );
}

export default function FaqPage() {
  return (
    <div className="theme-cream bg-paper overflow-x-clip">
      <section className="relative overflow-hidden">
        <Sparkles parallax />
        {/* Soft gold waves behind the heading. They drift slowly and fade out towards the page. */}
        <svg viewBox="0 0 1440 420" preserveAspectRatio="none" aria-hidden="true" className="wave-drift pointer-events-none absolute -left-[30%] top-44 h-44 w-[160%] sm:-left-[10%] sm:top-52 sm:h-56 sm:w-[120%] lg:-left-[5%] lg:top-0 lg:h-full lg:w-[110%]">
          <defs>
            <linearGradient id="faq-wave-a" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#f6d79d" stopOpacity="0.75" />
              <stop offset="1" stopColor="#fdf9f3" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="faq-wave-b" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#fbe7bd" stopOpacity="0.9" />
              <stop offset="1" stopColor="#fdf9f3" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M0 190C200 110 400 270 690 200S1190 70 1440 170V420H0z" fill="url(#faq-wave-a)" />
          <path d="M0 270C260 200 520 330 820 262S1260 190 1440 250V420H0z" fill="url(#faq-wave-b)" />
        </svg>
        <div aria-hidden="true" className="px-scroll pointer-events-none absolute left-2 top-4 hidden w-60 lg:block xl:left-10 xl:w-72" style={{ "--px-to": "-90px" }}>
          <div className="pop-in" style={{ "--from-x": "-48px" }}>
            <Image src={leftPhoto} alt="" sizes="320px" className="float w-full drop-shadow-[0_24px_24px_rgb(60_40_15/0.25)]" />
          </div>
        </div>
        <div aria-hidden="true" className="px-scroll pointer-events-none absolute right-2 top-6 hidden w-52 lg:block xl:right-10 xl:w-64" style={{ "--px-to": "70px" }}>
          <div className="pop-in" style={{ "--from-x": "48px", "--d": "0.15s" }}>
            <Image src={rightPhoto} alt="" sizes="288px" className="float w-full drop-shadow-[0_24px_24px_rgb(60_40_15/0.25)]" style={{ "--d": "-3s" }} />
          </div>
        </div>
        <div className="wrap relative pb-10 pt-4 text-center lg:pt-14">
          <div aria-hidden="true" className="mx-auto mb-5 flex max-w-sm items-end justify-center lg:hidden">
            <Image src={leftPhoto} alt="" sizes="(min-width: 640px) 240px, 62vw" className="float w-[62%] drop-shadow-[0_18px_18px_rgb(60_40_15/0.25)]" />
            <Image src={rightPhoto} alt="" sizes="(min-width: 640px) 140px, 36vw" className="float -ml-4 w-[38%] drop-shadow-[0_18px_18px_rgb(60_40_15/0.25)]" style={{ "--d": "-3s" }} />
          </div>
          <p className={`${badge} fade-up`}><Icon name="headset" className="size-5 text-[#a86f1f]" />Help Center</p>
          <h1 className="h-page fade-up mt-4 font-bold" style={{ "--i": 1 }}>Frequently Asked <span className={gold}>Questions</span></h1>
          <p className="fade-up mx-auto mt-4 max-w-md text-lg text-ink-soft" style={{ "--i": 2 }}>Find quick answers to common queries about setup, billing, content, devices, and more.</p>
        </div>
      </section>

      <div className="wrap pb-16 lg:pb-24">
        <FaqExplorer items={faqs} categories={faqCategories} />
      </div>

      <section className="wrap pb-16 lg:pb-24">
        <Section badgeIcon="flame" badgeText="Popular Topics" title={<>Quick Answers to <span className={gold}>Popular Questions</span></>}>
          <p className="mt-3 text-lg text-ink-soft">Explore the most asked questions by our customers.</p>
        </Section>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {topics.map((t) => (
            <li key={t.title} className="rise">
              <Link href={t.href} className="group flex h-full flex-col gap-2 rounded-2xl bg-linear-to-br from-[#fff3dc] to-[#fffaf0] p-6 ring-1 ring-inset ring-[#f0dcb8] transition-transform duration-300 hover:-translate-y-1">
                <Icon name={t.icon} className="size-9 text-[#b27a1f]" />
                <strong className="mt-2 text-xl font-bold leading-tight">{t.title}</strong>
                <span className="text-lg text-ink-soft">{t.text}</span>
                <span className="mt-3 font-semibold text-[#8a5a12] underline decoration-[#d9a44c] underline-offset-4">Explore</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap pb-16 lg:pb-24">
        <div className="relative isolate grid items-end overflow-hidden rounded-3xl bg-linear-to-br from-[#fff1d6] via-[#fff8ea] to-[#f9e2b4] ring-1 ring-inset ring-[#f0dcb8] md:grid-cols-[1fr_1.6fr]">
          <div className="flex justify-center px-6 pt-6 md:px-8 md:pt-8">
            <Image src={supportPhoto} alt="Support team member with a headset at a laptop" sizes="(min-width: 768px) 35vw, 70vw" className="float h-auto w-64 max-w-full drop-shadow-[0_20px_20px_rgb(60_40_15/0.2)] md:w-full md:max-w-sm" />
          </div>
          <div className="px-6 pb-10 pt-4 text-center md:py-12 md:pr-10">
            <p className={badge}><Icon name="chat" className="size-5 text-[#a86f1f]" />Still Have a Question?</p>
            <h2 className="h-section mt-4 font-bold">Contact Our <span className={gold}>Support Team</span></h2>
            <p className="mt-3 text-lg text-ink-soft">Get instant help on WhatsApp from our expert team.</p>
            <WhatsAppButton className="btn-main mt-6 font-semibold" />
          </div>
        </div>
      </section>
    </div>
  );
}
