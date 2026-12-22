import Image from "next/image";
import ContactCards from "@/components/ContactCards";
import ContactForm, { OfferForm } from "@/components/ContactForm";
import Icon from "@/components/Icon";
import Sparkles from "@/components/Sparkles";
// To change the picture, replace this file and keep the name.
import hero from "@/public/images/contact-hero.jpg";

export const metadata = {
  title: "Contact Us",
  description: "Contact Max Vision by WhatsApp, phone or email. Find our address and send us a message.",
  alternates: { canonical: "/contact" },
};

const badges = [["headset", "24/7 Support"], ["bolt", "Quick Response"], ["shield", "Reliable Help"]];

const steps = [
  { icon: "chat", title: "Reach Out", text: "Contact us via WhatsApp, email, or the form above." },
  { icon: "headset", title: "Get Assistance", text: "Our team will understand your query and guide you." },
  { icon: "check", title: "Quick Resolution", text: "We'll get you back on track as soon as possible." },
];

const gold = "gold-text";
const tile = "grid shrink-0 place-items-center rounded-2xl bg-[#f9ecd4] text-[#a86f1f]";

export default function ContactPage() {
  return (
    <div className="theme-cream bg-paper overflow-x-clip">
      <section className="relative isolate overflow-hidden">
        <Sparkles parallax />
        <div className="relative -z-10 h-64 sm:h-80 lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[min(76%,66rem)]">
          <Image src={hero} alt="Bright living room with a wall-mounted TV showing streaming apps, above a soundbar" fill loading="eager" fetchPriority="high" sizes="(min-width: 1024px) 76vw, 100vw" className="object-cover object-[75%_0%]" />
          <div className="absolute inset-0 bg-linear-to-t from-paper via-transparent to-transparent lg:bg-linear-to-r lg:via-paper/40 lg:via-20% lg:to-45%" />
          <div className="absolute inset-x-0 bottom-0 hidden h-1/4 bg-linear-to-t from-paper to-transparent lg:block" />
        </div>
        <div className="wrap pb-10 pt-2 lg:min-h-[28rem] lg:pt-10">
          <p className="inline-flex items-center gap-2 rounded-xl bg-[#f9ecd4] px-4 py-2 text-[1.0625rem] font-semibold">
            <Icon name="mail" className="size-5 text-[#a86f1f]" /> Contact Us
          </p>
          <h1 className="mt-5 text-[clamp(2.4rem,4.2vw,3.9rem)] font-bold leading-[1.05] tracking-tight">
            <span className="line"><span>Get in Touch with</span></span>
            <span className="line" style={{ "--i": 1 }}><span className={gold}>Maxvisiontv</span></span>
          </h1>
          <p className="mt-4 max-w-md text-lg">We&apos;re here 24/7 to help with your Max Vision experience&nbsp;— setup, support, or any questions.</p>
          <span aria-hidden="true" className="mt-5 block h-1 w-16 rounded-full bg-[#bd8420]" />
          <ul className="mt-6 flex flex-wrap gap-x-7 gap-y-3">
            {badges.map(([icon, label]) => (
              <li key={label} className="flex items-center gap-2.5 text-[1.0625rem] font-medium">
                <span className={`${tile} size-10 !rounded-full`}><Icon name={icon} /></span>
                {label}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="wrap mt-5 grid gap-4 lg:grid-cols-[1fr_1.15fr] lg:gap-5">
        <ContactCards />
        <div className="rounded-3xl bg-white/80 p-5 shadow-[0_30px_60px_-40px_rgb(90_60_20/0.45)] ring-1 ring-[#eadbc4] sm:p-7">
          <div className="mb-6 flex items-center gap-4">
            <span className={`${tile} size-14`}><Icon name="mail" className="size-7" /></span>
            <div>
              <h2 className="text-2xl font-bold">Send Us a Message</h2>
              <p className="text-[1.0625rem] text-ink-soft">Fill out the form below and our team will get back to you shortly.</p>
            </div>
          </div>
          <ContactForm />
        </div>
      </div>

      <div className="wrap pt-12 lg:pt-14">
        <section className="rounded-3xl bg-linear-to-br from-[#fbf1e0] to-[#fdf7ec] px-5 py-8 text-center ring-1 ring-[#f0e0c4] sm:px-10">
          <h2 className="h-section font-bold">Our <span className={gold}>Support Process</span></h2>
          <p className="mt-2">Simple, fast, and reliable assistance whenever you need it.</p>
          <ol className="mt-7 grid gap-4 text-left md:grid-cols-3 lg:gap-8">
            {steps.map((s, i) => (
              <li key={s.title} className="flex items-center gap-4 rounded-2xl bg-white/80 p-5 shadow-[0_20px_40px_-30px_rgb(90_60_20/0.5)]">
                <span className={`${tile} size-14 !rounded-full`}><Icon name={s.icon} className="size-7" /></span>
                <span>
                  <strong className="block font-bold">{i + 1}. {s.title}</strong>
                  <span className="text-base text-ink-soft">{s.text}</span>
                </span>
              </li>
            ))}
          </ol>
        </section>
      </div>

      <div className="wrap py-10 lg:py-12">
        <section className="relative isolate overflow-hidden rounded-3xl bg-[radial-gradient(110%_130%_at_95%_0%,#4a3618_0%,#1d1714_45%,#120e0c_100%)] px-5 pb-16 pt-9 text-white sm:px-10">
          <svg viewBox="0 0 1000 80" preserveAspectRatio="none" aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-9 w-full" fill="none" stroke="#e3aa45">
            <path d="M0 60C160 20 300 90 500 62S820 10 1000 56" strokeWidth="2" vectorEffect="non-scaling-stroke" />
            <path d="M0 72C200 44 320 96 540 70S840 36 1000 70" strokeOpacity="0.4" vectorEffect="non-scaling-stroke" />
          </svg>
          <div className="grid items-center gap-7 lg:grid-cols-[1.3fr_1fr] lg:gap-10">
            <div className="flex items-center gap-6">
              <Icon name="tv" className="hidden size-20 shrink-0 text-gold sm:block" />
              <div>
                <h2 className="text-3xl font-bold leading-tight sm:text-[2rem]">Contact Us Today for <span className="block text-gold">Amazing Offers</span></h2>
                <p className="mt-2 text-[1.0625rem] text-white/80">Have a question or need help? Drop your email and we&apos;ll reach out to you.</p>
              </div>
            </div>
            <OfferForm />
          </div>
        </section>
      </div>
    </div>
  );
}
