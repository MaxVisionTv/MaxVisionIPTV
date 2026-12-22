"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { services, usd } from "@/lib/services";

export default function ServiceShowcase() {
  const [{ active, previous }, setShown] = useState({ active: 0, previous: 0 });
  const [loadAll, setLoadAll] = useState(false);
  const setActive = (i) => setShown((s) => (s.active === i ? s : { active: i, previous: s.active }));

  // Clipped images never count as visible, so lazy loading would skip them.
  // Phones use the swipe list instead and don't need these.
  useEffect(() => {
    if (matchMedia("(min-width: 64rem)").matches) setLoadAll(true);
  }, []);
  const current = services[active];

  return (
    <section className="py-24 lg:py-36">
      {/* Large screens: point at a service, the picture follows */}
      <div className="wrap hidden items-center gap-16 lg:grid lg:grid-cols-[1.15fr_1fr]">
        <div>
          <h2 className="mb-8 text-2xl tracking-tight text-ink-soft">What we do at your place</h2>
          <ul>
            {services.map((s, i) => (
              <li key={s.id}>
                <Link
                  href={`/services#${s.id}`}
                  onPointerEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className={`block py-2 text-[clamp(2.1rem,3.2vw,3.1rem)] leading-[1.12] tracking-[-0.03em] transition-[color,translate] duration-500 ease-glide ${i === active ? "translate-x-4 text-ink" : "text-[#8b8f99]"}`}
                >
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <div className="relative aspect-[5/5.4] overflow-hidden rounded-[2.25rem] bg-ink">
            {services.map((s, i) => (
              <Image
                key={s.id}
                src={s.photo.src}
                alt={i === active ? s.photo.alt : ""}
                fill
                sizes="42vw"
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
          </div>
          <div className="mt-6 flex min-h-14 items-start justify-between gap-8">
            <p className="max-w-xs text-ink-soft">{current.short}</p>
            <p className="shrink-0 text-3xl tracking-tight tabular-nums"><span className="mr-2 text-base text-ink-soft">from</span>{usd(current.from)}</p>
          </div>
        </div>
      </div>

      {/* Small screens: swipe */}
      <div className="lg:hidden">
        <h2 className="h-section wrap">What we do at your place</h2>
        <ul className="mt-9 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-6 sm:scroll-px-8 sm:px-8">
          {services.map((s) => (
            <li key={s.id} className="w-[80vw] max-w-sm shrink-0 snap-start">
              <Link href={`/services#${s.id}`} className="relative flex aspect-[4/5.2] flex-col justify-end overflow-hidden rounded-[1.75rem] bg-ink text-white">
                <Image src={s.photo.src} alt="" fill sizes="80vw" className="object-cover" />
                <span className="absolute inset-0 bg-linear-to-t from-black/85 via-black/35 to-transparent to-70%" />
                <span className="relative p-6">
                  <h3 className="text-3xl">{s.title}</h3>
                  <span className="mt-2 block text-white/85">{s.short}</span>
                  <span className="mt-4 block text-xl tabular-nums">from {usd(s.from)}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
