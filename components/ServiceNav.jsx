"use client";

import { useEffect, useRef, useState } from "react";
import Icon from "./Icon";

// Jump links to each service. The chip of the service you are reading lights up dark.
export default function ServiceNav({ items }) {
  const [active, setActive] = useState(items[0]?.id);
  const row = useRef(null);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-30% 0px -60% 0px" },
    );
    items.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [items]);

  // On phones the chips form a swipe row: keep the lit one in view.
  useEffect(() => {
    const list = row.current;
    const chip = list?.querySelector("[aria-current]");
    if (!list || !chip || list.scrollWidth <= list.clientWidth) return;
    list.scrollTo({ left: chip.offsetLeft - (list.clientWidth - chip.offsetWidth) / 2, behavior: "smooth" });
  }, [active]);

  return (
    <nav aria-label="Services" className="wrap relative pb-12 lg:pb-16">
      <ul ref={row} className="fade-up -mx-5 flex snap-x gap-2 overflow-x-auto px-5 pb-3 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:justify-center sm:gap-3 sm:overflow-visible sm:px-0 sm:pb-0 [&::-webkit-scrollbar]:hidden" style={{ "--i": 3 }}>
        {items.map((s) => {
          const on = s.id === active;
          return (
            <li key={s.id} className="shrink-0 snap-center">
              <a
                href={`#${s.id}`}
                onClick={() => setActive(s.id)}
                aria-current={on ? "true" : undefined}
                className={`inline-flex min-h-14 items-center gap-3 whitespace-nowrap rounded-2xl px-4 text-left text-base font-semibold leading-tight transition duration-300 active:scale-95 ${
                  on
                    ? "bg-linear-to-b from-[#2e2218] to-[#17120f] text-gold-lit shadow-[0_16px_28px_-14px_rgb(60_35_10/0.8)] ring-1 ring-inset ring-[#e3aa45]/50"
                    : "bg-white/85 ring-1 ring-inset ring-[#eadbc4] hover:-translate-y-0.5 hover:ring-[#b27a1f]"
                }`}
              >
                <Icon name={s.icon} className={`size-6 shrink-0 ${on ? "text-gold" : "text-[#a86f1f]"}`} />
                {s.title}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
