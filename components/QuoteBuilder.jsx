"use client";

import { useState } from "react";
import { services, usd } from "@/lib/services";
import WhatsAppButton from "./WhatsAppButton";

export default function QuoteBuilder() {
  const [picked, setPicked] = useState([]);
  const chosen = services.filter((s) => picked.includes(s.id));
  const total = chosen.reduce((sum, s) => sum + s.from, 0);
  const toggle = (id) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));

  const message = chosen.length
    ? `Hi Max Vision, I'd like a quote for:\n${chosen.map((s) => `- ${s.title} (from ${usd(s.from)})`).join("\n")}\nEstimated from ${usd(total)}.`
    : "Hi Max Vision, I'd like a quote. Here's what I need:";

  return (
    <div className="grid items-start gap-8 lg:grid-cols-[1.5fr_1fr] lg:gap-12">
      <fieldset>
        <legend className="sr-only">Choose the services you need</legend>
        <div className="border-t border-line">
          {services.map((s) => (
            <label key={s.id} className="flex cursor-pointer items-start gap-4 border-b border-line py-6 transition-colors duration-300 hover:bg-mist has-checked:bg-mist sm:rounded-2xl sm:px-5">
              <input type="checkbox" checked={picked.includes(s.id)} onChange={() => toggle(s.id)} className="pick mt-0.5 size-8 shrink-0" />
              <span className="grow">
                <span className="block text-xl leading-tight tracking-tight">{s.title}</span>
                <span className="mt-1 block text-ink-soft">{s.short}</span>
                <span className="mt-1 block text-base text-ink-soft">{s.time}</span>
              </span>
              <span className="shrink-0 text-right">
                <span className="block text-base text-ink-soft">from</span>
                <span className="block text-2xl tracking-tight tabular-nums">{usd(s.from)}</span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <aside className="rounded-[2rem] bg-[radial-gradient(100%_90%_at_90%_0%,#33363e_0%,#141519_50%,#08080a_100%)] p-8 text-paper lg:sticky lg:top-28 sm:p-10" aria-label="Your estimate">
        <h2 className="text-2xl">Your estimate</h2>
        <div aria-live="polite">
          {chosen.length ? (
            <>
              <ul className="mt-5 space-y-2">
                {chosen.map((s) => (
                  <li key={s.id} className="flex justify-between gap-4">
                    <span>{s.title}</span>
                    <span className="tabular-nums">{usd(s.from)}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 flex items-baseline justify-between border-t border-paper/25 pt-5">
                <span>Starting from</span>
                <span className="bg-linear-to-b from-gold-lit to-gold bg-clip-text pl-2 text-5xl tracking-[-0.045em] text-transparent tabular-nums">{usd(total)}</span>
              </p>
            </>
          ) : (
            <p className="mt-4 text-paper/80">Check what you need and we&apos;ll add it up here.</p>
          )}
        </div>
        <WhatsAppButton className="btn-gold mt-8 w-full" message={message}>Send on WhatsApp</WhatsAppButton>
        <p className="mt-4 text-base text-paper/80">Starting prices. We confirm the full price in writing after seeing photos of the room.</p>
      </aside>
    </div>
  );
}
