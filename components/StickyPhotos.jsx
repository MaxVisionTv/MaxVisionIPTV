"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import Icon from "./Icon";

// Desktop only: one big photo stays pinned while you scroll through the services.
// The photo changes with a wipe to match the service in the middle of the screen.
export default function StickyPhotos({ items }) {
  const [{ active, previous }, setShown] = useState({ active: 0, previous: 0 });
  const [loadAll, setLoadAll] = useState(false);

  useEffect(() => {
    // Clipped images never count as visible, so lazy loading would skip them.
    if (matchMedia("(min-width: 64rem)").matches) setLoadAll(true);
    if (!("IntersectionObserver" in window)) return;

    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const i = items.findIndex((s) => s.id === e.target.id);
          setShown((s) => (s.active === i || i < 0 ? s : { active: i, previous: s.active }));
        }),
      { rootMargin: "-45% 0px -45% 0px" },
    );
    items.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [items]);

  const current = items[active];

  return (
    <div className="sticky top-28 hidden h-[min(36rem,calc(100svh-8.5rem))] self-start lg:block">
      <div className="relative h-full rounded-[2rem] bg-white/70 p-3 shadow-[0_40px_80px_-40px_rgb(168_111_31/0.7)] ring-1 ring-inset ring-[#eadbc4]">
        <div className="relative h-full overflow-hidden rounded-3xl bg-ink ring-1 ring-[#d9a44c]/40">
          {items.map((s, i) => (
            <Image
              key={s.id}
              src={s.src}
              alt={i === active ? s.alt : ""}
              fill
              sizes="48vw"
              loading={loadAll ? "eager" : "lazy"}
              className={`object-cover ${
                i === active
                  ? "z-20 scale-100 transition-[clip-path,scale] duration-[1100ms] ease-glide [clip-path:inset(0_0_0_0)]"
                  : i === previous
                    ? "z-10"
                    : "scale-110 [clip-path:inset(100%_0_0_0)]"
              }`}
            />
          ))}

          <span aria-hidden="true" className="absolute inset-x-0 bottom-0 z-30 h-1/3 bg-linear-to-t from-black/55 to-transparent" />
          {/* Gold light that crosses the photo each time it changes. */}
          <span key={active} aria-hidden="true" className="sheen-once pointer-events-none absolute inset-0 z-30" />

          <span key={`n${active}`} className="num-pop absolute left-4 top-4 z-40 grid size-14 place-items-center rounded-2xl bg-linear-to-br from-[#e3aa45] to-[#a86f1f] text-xl font-bold text-white shadow-[0_12px_24px_-8px_rgb(168_111_31/0.9)]">
            {String(active + 1).padStart(2, "0")}
          </span>
          <span className="absolute right-4 top-4 z-40 rounded-full bg-white/90 px-4 py-2 text-base font-semibold shadow-lg backdrop-blur">
            {current.title}
          </span>
          <span className="absolute bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-white/90 px-4 py-2 text-base font-semibold shadow-lg backdrop-blur">
            <Icon name="clock" className="size-5 text-[#a86f1f]" />
            {current.time}
          </span>
          <span aria-hidden="true" className="absolute bottom-7 left-5 z-40 flex items-center gap-2">
            {items.map((s, i) => (
              <span key={s.id} className={`h-1.5 rounded-full transition-all duration-500 ${i === active ? "w-12 bg-gold-lit" : "w-5 bg-white/55"}`} />
            ))}
          </span>
        </div>
      </div>
    </div>
  );
}
