"use client";

import { useState } from "react";
import { plans, terms, years } from "@/lib/plans";
import { usd } from "@/lib/services";
import WhatsAppButton from "./WhatsAppButton";

export default function Plans() {
  const [term, setTerm] = useState(1);
  const [active, setActive] = useState(1);

  return (
    <div>
      <fieldset className="relative mx-auto grid w-full max-w-md grid-cols-3 rounded-full bg-mist p-1.5">
        <legend className="sr-only">Plan length</legend>
        <span
          aria-hidden="true"
          className="absolute inset-y-1.5 left-1.5 w-[calc((100%-0.75rem)/3)] rounded-full bg-ink transition-transform duration-500 ease-glide"
          style={{ transform: `translateX(${terms.indexOf(term) * 100}%)` }}
        />
        {terms.map((t) => (
          <label key={t} className={`relative cursor-pointer rounded-full py-3.5 text-center transition-colors duration-300 has-focus-visible:outline-2 has-focus-visible:outline-offset-4 ${t === term ? "text-white" : "text-ink-soft hover:text-ink"}`}>
            <input type="radio" name="term" value={t} checked={t === term} onChange={() => setTerm(t)} className="sr-only" />
            {years(t)}
          </label>
        ))}
      </fieldset>

      <ul className="mt-10 grid gap-4 lg:mt-14 lg:grid-cols-3 lg:gap-5">
        {plans.map((p, i) => {
          const on = i === active;
          const total = p.price[term];
          const visits = p.visitsPerYear * term;
          const points = [
            `Full setup of ${p.devices} TVs or devices`,
            `WhatsApp support for ${years(term)}`,
            `${visits} home visit${visits === 1 ? "" : "s"} for fixes and changes`,
            term === 1 ? "Picture and sound re-tune" : "Picture and sound re-tune every year",
            "Help with a new phone, router or remote",
          ];
          return (
            <li
              key={p.devices}
              onPointerEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              className={`relative isolate flex flex-col overflow-hidden rounded-[2rem] p-8 transition-[color,translate] duration-500 ease-glide sm:rounded-[2.5rem] sm:p-10 ${on ? "text-white lg:-translate-y-3" : "bg-mist text-ink"}`}
            >
              <span aria-hidden="true" className={`absolute inset-0 -z-10 bg-[radial-gradient(110%_80%_at_90%_0%,#3a3d46_0%,#15161a_48%,#070708_100%)] transition-opacity duration-500 ${on ? "opacity-100" : "opacity-0"}`} />
              <h3 className="flex items-end gap-3">
                <span className={`bg-linear-to-b bg-clip-text pr-1 text-[6.5rem] font-light leading-[0.78] tracking-[-0.06em] text-transparent ${on ? "from-gold-lit to-gold" : "from-[#b57a24] to-[#e3aa45]"}`}>{p.devices}</span>
                <span className="text-2xl">devices</span>
              </h3>
              <p className={`mt-7 min-h-14 transition-colors duration-500 ${on ? "text-white/80" : "text-ink-soft"}`}>{p.fits}</p>
              <div className="mt-6" aria-live="polite">
                <p className="text-5xl tracking-[-0.045em] tabular-nums">{usd(total)}</p>
                <p className={`mt-2 transition-colors duration-500 ${on ? "text-white/80" : "text-ink-soft"}`}>
                  {term === 1 ? "one payment for the year" : `one payment, about ${usd(Math.round(total / term))} a year`}
                </p>
              </div>
              <ul className={`mb-9 mt-8 divide-y border-y transition-colors duration-500 ${on ? "divide-white/20 border-white/20" : "divide-ink/12 border-ink/12"}`}>
                {points.map((x) => <li key={x} className="py-3.5">{x}</li>)}
              </ul>
              <WhatsAppButton
                className={`mt-auto w-full ${on ? "btn-gold" : "btn-main"}`}
                message={`Hi Max Vision, I'd like the ${p.devices}-device setup and support plan for ${years(term)} (${usd(total)}).`}
              >
                Choose {p.devices} devices
              </WhatsAppButton>
            </li>
          );
        })}
      </ul>
      <p className="mx-auto mt-8 max-w-2xl text-center text-ink-soft">
        Plans cover setup and help with your own equipment. They don&apos;t include TV channels or streaming subscriptions.
      </p>
    </div>
  );
}
