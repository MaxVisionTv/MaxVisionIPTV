"use client";

import { useId, useState } from "react";
import { whatsappLink } from "@/lib/site";
import Icon from "./Icon";
import WhatsAppButton, { WhatsAppIcon } from "./WhatsAppButton";

const tabIcons = { All: "grid", General: "info", Setup: "gear", Billing: "card", Content: "play", Technical: "tool" };
const helpPoints = [["bolt", "Quick Response"], ["shield", "Friendly Support"], ["headset", "Setup & Troubleshooting"], ["clock", "24/7 Support"]];

export default function FaqExplorer({ items, categories }) {
  const id = useId();
  const [active, setActive] = useState(categories[0]);
  const [query, setQuery] = useState("");
  const [openQ, setOpenQ] = useState(items[0]?.q ?? null);

  const needle = query.trim().toLowerCase();
  const shown = items.filter(
    (f) =>
      (active === categories[0] || f.category === active) &&
      (!needle || f.q.toLowerCase().includes(needle) || f.a.toLowerCase().includes(needle))
  );

  return (
    <>
      <div role="group" aria-label="Question topics" className="fade-up flex flex-wrap justify-center gap-2 sm:gap-3" style={{ "--i": 3 }}>
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={c === active}
            onClick={() => setActive(c)}
            className="inline-flex min-h-12 grow cursor-pointer items-center justify-center gap-2 rounded-full bg-white/70 px-3 active:scale-95 sm:min-h-11 sm:grow-0 sm:px-5 font-semibold ring-1 ring-inset ring-[#e3d3b8] transition-colors hover:ring-[#b27a1f] aria-pressed:bg-linear-to-r aria-pressed:from-gold aria-pressed:to-gold-lit aria-pressed:ring-transparent"
          >
            <Icon name={tabIcons[c]} className="size-5 shrink-0" />
            {c === categories[0] ? "All Questions" : c}
          </button>
        ))}
      </div>

      <div className="mt-10 grid items-start gap-6 lg:grid-cols-[1fr_2.3fr] lg:gap-8">
        <aside style={{ "--i": 4 }} className="fade-up order-last rounded-3xl bg-linear-to-b from-[#fff6e6] to-white/80 p-5 shadow-[0_30px_60px_-40px_rgb(90_60_20/0.45)] ring-1 ring-[#ecdcc0] sm:p-6 lg:sticky lg:top-28 lg:order-none">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center lg:block">
            <span className="glow-pulse grid size-16 shrink-0 place-items-center rounded-2xl bg-linear-to-br from-[#d39a3f] to-[#a86f1f] text-white"><WhatsAppIcon className="size-9 [stroke-width:1.4]" /></span>
            <div className="min-w-0 grow sm:border-l sm:border-[#ecdcc0] sm:pl-4 lg:mt-5 lg:border-0 lg:pl-0">
              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Need More Help?</h2>
              <p className="mt-1 text-lg text-ink-soft lg:mt-2">Can&apos;t find your answer? Our team is always ready to assist you.</p>
              <WhatsAppButton className="btn-gold mt-4 w-full !gap-2 !px-4 font-semibold lg:mt-6" message="Hi Max Vision, I have a question:">Chat on WhatsApp</WhatsAppButton>
            </div>
          </div>
          <ul className="mt-6 grid grid-cols-1 gap-4 border-t border-[#ecdcc0] pt-6 sm:grid-cols-2 lg:grid-cols-1">
            {helpPoints.map(([icon, label]) => (
              <li key={label} className="flex items-center gap-3 text-lg">
                <Icon name={icon} className="size-6 shrink-0 text-[#b27a1f]" />
                {label}
              </li>
            ))}
          </ul>
        </aside>

        <div className="min-w-0">
          <label className="relative block">
            <span className="sr-only">Search your question</span>
            <span className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-ink-soft"><Icon name="search" className="size-6" /></span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              maxLength={80}
              placeholder="Search your question..."
              className="field !mt-0 block w-full min-w-0 !min-h-14 !rounded-2xl !pl-14 text-lg !shadow-[inset_0_0_0_1.5px_#d9a44c]"
            />
          </label>

          <ul className="mt-4 space-y-3">
            {shown.map((f, i) => {
              const open = openQ === f.q;
              const panel = `${id}-${i}`;
              return (
                <li key={`${active}-${f.q}`} style={{ "--i": Math.min(i, 9) }} className={`fade-up rounded-2xl transition-colors duration-300 ${open ? "bg-[#fff8ea] ring-1 ring-inset ring-[#d9a44c]" : "bg-white/80 ring-1 ring-inset ring-[#eadbc4]"} shadow-[0_14px_30px_-24px_rgb(90_60_20/0.5)]`}>
                  <h3>
                    <button
                      type="button"
                      aria-expanded={open}
                      aria-controls={panel}
                      onClick={() => setOpenQ(open ? null : f.q)}
                      className="flex min-h-16 w-full cursor-pointer items-center gap-4 px-5 py-3 text-left text-lg font-semibold sm:text-xl"
                    >
                      <Icon name={f.icon} className="size-7 shrink-0 text-[#b27a1f]" />
                      <span className="grow">{f.q}</span>
                      <svg viewBox="0 0 20 20" className={`size-6 shrink-0 transition-transform duration-500 ease-glide ${open ? "rotate-45" : ""}`} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
                        <path d="M10 3v14M3 10h14" />
                      </svg>
                    </button>
                  </h3>
                  <div id={panel} role="region" aria-labelledby={undefined} inert={!open} className={`grid transition-[grid-template-rows] duration-500 ease-glide ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                    <div className="overflow-hidden">
                      <p className="max-w-3xl px-5 pb-6 text-lg text-ink-soft sm:pl-[4.25rem]">{f.a}</p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>

          {shown.length === 0 && (
            <p role="status" className="mt-6 rounded-2xl bg-white/80 p-6 text-lg ring-1 ring-inset ring-[#eadbc4]">
              No question matches that. <a href={whatsappLink(`Hi Max Vision, I have a question: ${query.trim()}`)} target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-4">Ask us on WhatsApp</a>.
            </p>
          )}
        </div>
      </div>
    </>
  );
}
