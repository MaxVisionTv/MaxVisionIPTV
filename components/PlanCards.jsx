"use client";

import Icon from "./Icon";
import Sparkles from "./Sparkles";
import WhatsAppButton from "./WhatsAppButton";
import { fill, money } from "@/lib/links";
import Gold from "./Gold";
import { useSite } from "./SiteProvider";

export default function PlanCards({ hero, prices, image }) {
  const { business } = useSite();
  return (
    <>
      <section data-edit="hero" className="relative isolate -mt-20 overflow-hidden bg-[radial-gradient(75%_90%_at_85%_15%,#5b3b12_0%,#2a1b0b_42%,#0d0906_100%)] text-white">
        <span aria-hidden="true" className="glow-pulse pointer-events-none absolute -right-20 top-10 -z-10 size-[28rem] rounded-full bg-gold/25 blur-3xl" />
        <Sparkles />
        <div className="wrap relative grid items-center gap-6 pb-40 pt-32 lg:grid-cols-[1fr_1.3fr] lg:pb-44 lg:pt-36">
          <div>
            <p className="fade-up inline-flex items-center gap-2 rounded-full bg-white/5 px-4 py-1.5 font-semibold text-gold-lit ring-1 ring-inset ring-gold/60"><Icon name="layers" className="size-5" />{hero.badge}</p>
            <h1 className="h-page fade-up mt-4 font-bold" style={{ "--i": 1 }}><Gold value={hero.heading} /></h1>
            <p className="fade-up mt-4 max-w-md text-lg text-white/85" style={{ "--i": 2 }}>{hero.text}</p>
          </div>
          <div aria-hidden="true" className="pop-in -mx-5 sm:-mx-8 lg:-mr-12 lg:ml-0 [mask-composite:intersect] [mask-image:linear-gradient(to_right,transparent,#000_28%,#000_78%,transparent),linear-gradient(to_bottom,transparent,#000_24%,#000_76%,transparent)]" style={{ "--from-x": "48px" }}>{image}</div>
        </div>
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-28 bg-linear-to-b from-transparent to-[#fdf9f3]" />
      </section>

      <section id="plans" data-edit="prices" aria-label="Subscription plans" className="wrap relative z-10 -mt-28 scroll-mt-28 pb-24 lg:-mt-32 lg:pb-32">
        <ul className="mx-auto grid max-w-4xl items-stretch gap-6 lg:grid-cols-2 lg:gap-8">
          {prices.items.map((p, i) => (
            <li
              key={p.name}
              data-tilt=""
              style={{ "--i": i }}
              className={`fade-up relative flex flex-col rounded-3xl p-8 transition-[translate,box-shadow] duration-500 hover:-translate-y-2 sm:p-10 ${p.popular ? "bg-white/95 shadow-[0_0_0_2px_rgb(227_170_69/0.85),0_30px_80px_-20px_rgb(227_170_69/0.55)]" : "bg-white/95 shadow-[0_30px_60px_-36px_rgb(90_60_20/0.6)] ring-1 ring-inset ring-[#eadbc4]"}`}
            >
              {p.popular && <span aria-hidden="true" className="plan-glow pointer-events-none absolute inset-0 rounded-3xl" />}
              <span className={`absolute -top-4 left-1/2 inline-flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full px-5 py-1.5 text-base font-bold shadow-[0_12px_20px_-10px_rgb(0_0_0/0.3)] ${p.popular ? "bg-linear-to-r from-gold to-gold-lit text-ink" : "bg-ink text-white"}`}>
                <Icon name={p.popular ? "trophy" : "check"} className="size-5" />{p.badge}
              </span>

              <h3 className="mt-2 text-center text-2xl font-bold tracking-tight">{p.name}</h3>

              <div className="mt-6 text-center">
                <p className="flex items-baseline justify-center gap-1">
                  <span className="text-3xl font-semibold text-ink-soft">{business.currency}</span>
                  <span className="text-7xl font-bold tracking-[-0.04em] tabular-nums">{p.price.toLocaleString("en-US")}</span>
                </p>
                <p className="mt-1 text-lg text-ink-soft">/ {p.duration}</p>
              </div>

              <ul className="mb-8 mt-8 space-y-4 border-t border-[#eadbc4] pt-6">
                {p.features.map((f, k) => (
                  <li key={f} style={{ "--k": k }} className="check-pop flex items-center gap-3 text-lg">
                    <Icon name="check" className="size-6 shrink-0 text-[#c08a28]" />
                    {f}
                  </li>
                ))}
              </ul>

              <WhatsAppButton
                className={`mt-auto w-full font-semibold ${p.popular ? "btn-gold" : "btn-main"}`}
                message={fill(prices.message, { plan: p.name, price: money(business, p.price) })}
              >
                {prices.button}
              </WhatsAppButton>
            </li>
          ))}
        </ul>

        <div className="mt-12 text-center">
          <p className="text-lg text-ink-soft">{prices.helpText}</p>
          <WhatsAppButton className="btn-main mt-4 font-semibold" message={prices.helpMessage}>{prices.helpButton}</WhatsAppButton>
        </div>
      </section>
    </>
  );
}
