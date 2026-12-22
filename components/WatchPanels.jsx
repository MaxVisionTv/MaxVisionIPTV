"use client";

import Image from "next/image";
import { useState } from "react";
import { everyPackage, packages } from "@/lib/packages";
import { usd } from "@/lib/services";
import WhatsAppButton from "./WhatsAppButton";

export default function WatchPanels({ title = "What do you watch most?", className = "" }) {
  const [active, setActive] = useState(0);

  return (
    <section id="packages" className={`mx-auto w-full max-w-[92rem] px-3 sm:px-5 ${className}`}>
      <div className="mb-10 grid items-end gap-4 px-2 sm:px-3 lg:grid-cols-[1.5fr_1fr] lg:px-7">
        <h2 className="h-section">{title}</h2>
        <p className="max-w-md text-lg text-ink-soft">Pick one and we&apos;ll set up your room around it, using your own TV and streaming accounts.</p>
      </div>

      <ul className="flex flex-col gap-4 lg:h-[36rem] lg:flex-row">
        {packages.map((p, i) => {
          const on = i === active;
          return (
            <li
              key={p.id}
              id={p.id}
              onPointerEnter={() => setActive(i)}
              className={`relative isolate flex min-h-[31rem] min-w-0 flex-col justify-end overflow-hidden rounded-[2rem] bg-ink text-white transition-[flex-grow] duration-[900ms] ease-glide sm:rounded-[2.5rem] lg:min-h-0 lg:basis-0 ${on ? "lg:grow-[2.6]" : "lg:grow"}`}
            >
              <Image src={p.photo.src} alt={p.photo.alt} fill sizes="(min-width: 1024px) 55vw, 96vw" className={`-z-20 object-cover object-[50%_38%] transition-[scale] duration-[1400ms] ease-glide ${on ? "lg:scale-100" : "lg:scale-110"}`} />
              <div className={`absolute inset-0 -z-10 bg-linear-to-t from-black/95 via-black/70 via-65% to-black/10 transition-opacity duration-700 ${on ? "" : "lg:opacity-75"}`} />
              <div className="p-7 pt-44 sm:p-10 sm:pt-48 lg:w-[38rem] lg:pt-10 lg:max-w-[52vw]">
                <h3>
                  <button type="button" onFocus={() => setActive(i)} onClick={() => setActive(i)} aria-expanded={on} className="cursor-pointer text-left text-5xl tracking-[-0.04em] outline-offset-8 focus-visible:outline-white lg:text-6xl">
                    {p.watch}
                  </button>
                </h3>
                {/* Closed panels fold this away on large screens; phones always show it. */}
                <div className={`grid transition-[grid-template-rows,opacity] duration-700 ease-glide ${on ? "lg:grid-rows-[1fr]" : "lg:invisible lg:grid-rows-[0fr] lg:opacity-0"}`}>
                  <div className="min-h-0 overflow-hidden">
                    <p className="mt-4 text-xl text-white/90">{p.short}</p>
                    <ul className="mt-5 grid gap-x-8 border-t border-white/25 sm:grid-cols-2">
                      {p.includes.map((x) => <li key={x} className="border-b border-white/25 py-3 text-base">{x}</li>)}
                    </ul>
                    <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-4 pb-1">
                      <p><span className="text-white/80">from</span> <span className="text-3xl tracking-tight tabular-nums">{usd(p.from)}</span><span className="block text-base text-white/80">{p.time}</span></p>
                      <WhatsAppButton className="btn-gold" message={`Hi Max Vision, I'd like the ${p.title} (from ${usd(p.from)}).`}>Book this setup</WhatsAppButton>
                    </div>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      <dl className="mt-9 grid gap-x-10 gap-y-6 px-2 sm:grid-cols-3 sm:px-3 lg:px-7">
        {everyPackage.map(([name, text]) => (
          <div key={name}>
            <dt className="text-xl tracking-tight">{name}</dt>
            <dd className="mt-1 text-ink-soft">{text}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
