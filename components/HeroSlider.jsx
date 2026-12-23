"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

// Home hero pictures that slide across by themselves. Hover, focus or a swipe takes over; the dots jump to a picture.
export default function HeroSlider({ slides, interval = 4800 }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [still, setStill] = useState(false);
  const touchX = useRef(null);

  useEffect(() => {
    setStill(matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (paused || still || slides.length < 2) return;
    const id = setInterval(() => setActive((a) => (a + 1) % slides.length), interval);
    return () => clearInterval(id);
  }, [paused, still, slides.length, interval, active]);

  const go = (i) => setActive((i + slides.length) % slides.length);

  return (
    <div
      className="relative"
      onPointerEnter={(e) => e.pointerType === "mouse" && setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        touchX.current = null;
        if (Math.abs(dx) > 40) go(active + (dx < 0 ? 1 : -1));
      }}
    >
      <div className="overflow-x-clip">
        <div className="flex items-center transition-transform duration-[1100ms] ease-glide" style={{ transform: `translateX(-${active * 100}%)` }}>
          {slides.map((s, i) => (
            <div key={i} className="w-full shrink-0" aria-hidden={i !== active}>
              <Image
                src={s.src}
                width={s.w}
                height={s.h}
                alt=""
                priority={i === 0}
                sizes="(min-width: 1024px) 55vw, 90vw"
                className="mpx float h-auto w-full"
                style={{ "--mx-d": "-14px", "--my-d": "-8px" }}
              />
            </div>
          ))}
        </div>
      </div>

      <div className="absolute inset-x-0 -bottom-7 z-10 flex justify-center gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => go(i)}
            aria-label={`Show picture ${i + 1}`}
            aria-current={i === active}
            className={`h-2 rounded-full transition-all duration-500 ${i === active ? "w-9 bg-linear-to-r from-[#e3aa45] to-[#a86f1f]" : "w-2.5 bg-[#d9b983]/70 hover:bg-[#d9a44c]"}`}
          />
        ))}
      </div>
    </div>
  );
}
