"use client";

import { useState } from "react";
import WhatsAppButton from "./WhatsAppButton";

const EYE_LEVEL = 42; // inches from the floor to a seated viewer's eyes
const SIZES = [43, 50, 55, 65, 75, 85, 98];
const WALL_WIDTH = 132; // inches of wall shown in the picture
const MIN = 5;
const MAX = 11;

// 30° viewing angle (relaxed) to 40° (cinema-like) on a 16:9 screen.
function recommend(feet) {
  const inches = feet * 12;
  const min = inches / 1.63;
  const max = inches / 1.2;
  const ideal = (min + max) / 2;
  const size = SIZES.reduce((a, b) => (Math.abs(b - ideal) < Math.abs(a - ideal) ? b : a));
  return { min: Math.round(min), max: Math.round(max), size, bottom: Math.round(EYE_LEVEL - (size * 0.49) / 2) };
}

export default function SizeFinder() {
  const [feet, setFeet] = useState(8);
  const { min, max, size, bottom } = recommend(feet);
  const unit = 100 / WALL_WIDTH; // one inch, in cqw

  const tvW = size * 0.8716; // inches
  const tvH = size * 0.49;
  const label = "text-[max(10px,1.7cqw)] font-semibold";

  return (
    <div className="overflow-hidden rounded-3xl bg-white/85 shadow-[0_40px_70px_-40px_rgb(90_60_20/0.5)] ring-1 ring-inset ring-[#eadbc4] lg:grid lg:grid-cols-[1.7fr_1fr]">
      <div
        role="img"
        aria-label={`A ${size} inch TV, to scale, centered at seated eye level, ${bottom} inches above the floor`}
        className="@container relative aspect-[4/3] overflow-hidden bg-[radial-gradient(120%_80%_at_50%_30%,#f7e6c4,#e8cf9f_70%,#d9b983)] dark:bg-[linear-gradient(#2a1c0e,#1b130c)] lg:aspect-auto lg:h-[37rem]"
      >
        {/* Wood-slat feature wall behind the TV. */}
        <div
          className="absolute inset-y-0 left-1/2 -translate-x-1/2 bg-[repeating-linear-gradient(90deg,#d6b27a_0_0.7cqw,#e9cf9c_0.7cqw_1.5cqw)] shadow-[inset_0_0_6cqw_rgb(90_55_15/0.35)] dark:opacity-60"
          style={{ width: `${104 * unit}cqw` }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(70%_60%_at_50%_40%,transparent,rgb(70_40_10/0.28))]" />

        {/* Floor, with a soft rug. */}
        <div className="absolute inset-x-0 bottom-0 h-[16%] bg-[linear-gradient(#b98d4e,#d9bb86_45%,#cfae78)] dark:bg-[linear-gradient(#5a4220,#3d2c14)]" />
        <div className="absolute bottom-[1%] left-1/2 h-[8%] w-[62%] -translate-x-1/2 rounded-[50%] bg-[#f3e4c4]/55 blur-[0.4cqw]" />

        <div className="absolute inset-x-0 bottom-[16%] top-0">
          {/* Floating console with a warm glow under it. */}
          <div
            className="absolute left-1/2 -translate-x-1/2 rounded-[0.6cqw] bg-[linear-gradient(#fffaf0,#efe0c2)] shadow-[0_1.6cqw_3cqw_-0.4cqw_rgb(248_190_80/0.75),0_2cqw_3cqw_-1cqw_rgb(60_35_10/0.5)]"
            style={{ bottom: `${3 * unit}cqw`, width: `${96 * unit}cqw`, height: `${13 * unit}cqw` }}
          />

          {/* The TV, to scale, with a glowing backlight. */}
          <div
            className="absolute left-1/2 -translate-x-1/2 translate-y-1/2 overflow-hidden rounded-[0.5cqw] bg-black bg-cover bg-center transition-[width,height] duration-700 ease-glide"
            style={{
              bottom: `${EYE_LEVEL * unit}cqw`,
              width: `${tvW * unit}cqw`,
              height: `${tvH * unit}cqw`,
              backgroundImage: "url(/images/tv-sunset.jpg)",
              boxShadow: "0 0 0 0.35cqw #121212, 0 0 7cqw 1.6cqw rgb(248 190 80 / 0.55), 0 3cqw 6cqw -1cqw rgb(40 20 0 / 0.55)",
            }}
          >
            <span aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(115deg,rgb(255_255_255/0.22),transparent_35%)]" />
            <span className="absolute bottom-[7%] left-1/2 -translate-x-1/2 rounded-full bg-black/45 px-[2.2cqw] py-[0.6cqw] text-[max(14px,3.4cqw)] leading-none tracking-tight text-gold-lit tabular-nums backdrop-blur-sm">{size}″</span>
          </div>

          {/* Eye-level guide. */}
          <div
            className="absolute inset-x-[3%] border-t border-dashed border-ink/45"
            style={{ bottom: `${EYE_LEVEL * unit}cqw`, maskImage: `linear-gradient(90deg,#000 ${50 - tvW * unit * 0.5}%,transparent 0 ${50 + tvW * unit * 0.5}%,#000 0)` }}
          />
          <span className={`${label} absolute right-[3.5%] rounded-full bg-white/80 px-[1.4cqw] py-[0.3cqw] text-ink backdrop-blur-sm`} style={{ bottom: `calc(${EYE_LEVEL * unit}cqw + 0.6cqw)` }}>Eye level</span>

          {/* How high the bottom edge sits above the floor. */}
          <div
            className="absolute border-l-2 border-dashed border-[#a86f1f] transition-[height,left] duration-700 ease-glide"
            style={{ bottom: 0, left: `${50 - (tvW / 2 + 5) * unit}cqw`, height: `${bottom * unit}cqw` }}
          >
            <span className={`${label} absolute left-[1cqw] top-1/2 -translate-y-1/2 whitespace-nowrap rounded-full bg-[#17120f] px-[1.4cqw] py-[0.4cqw] text-gold-lit tabular-nums`}>{bottom}″</span>
          </div>
        </div>

        <span className={`${label} absolute bottom-[4%] left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-black/40 px-[2cqw] py-[0.7cqw] text-white backdrop-blur-sm`}>You sit {feet} ft away</span>
      </div>

      <div className="flex flex-col justify-center bg-white/85 p-7 sm:p-10">
        <label htmlFor="distance" className="text-ink-soft">Sofa to screen</label>
        <p className="mt-1 text-5xl tracking-[-0.045em] tabular-nums">{feet} ft</p>
        <input
          id="distance"
          type="range"
          min={MIN}
          max={MAX}
          step="0.5"
          value={feet}
          onChange={(e) => setFeet(Number(e.target.value))}
          aria-valuetext={`${feet} feet`}
          className="dial mt-3"
          style={{ "--fill": `${((feet - MIN) / (MAX - MIN)) * 100}%` }}
        />
        <div aria-hidden="true" className="-mt-1 flex justify-between px-1 text-sm text-ink-soft tabular-nums">
          {Array.from({ length: MAX - MIN + 1 }, (_, i) => <span key={i}>{MIN + i}</span>)}
        </div>

        <div aria-live="polite" className="mt-7">
          <div className="flex items-center justify-between gap-4 rounded-2xl bg-linear-to-br from-[#fff1d6] to-[#f9e2b4] p-5 ring-1 ring-inset ring-[#f0dcb8]">
            <span className="text-lg font-semibold">Best size</span>
            <span className="gold-text text-5xl font-bold tracking-tight tabular-nums">{size}″</span>
          </div>
          <dl className="mt-5 space-y-4">
            <div className="flex items-baseline justify-between gap-4 border-b border-line pb-4"><dt className="text-ink-soft">Comfortable range</dt><dd className="tabular-nums">{min}″ to {max}″</dd></div>
            <div className="flex items-baseline justify-between gap-4"><dt className="text-ink-soft">Bottom edge from floor</dt><dd className="tabular-nums">{bottom}″</dd></div>
          </dl>
        </div>

        <WhatsAppButton
          className="btn-gold mt-8 font-semibold"
          message={`Hi Max Vision, my sofa is ${feet} ft from the TV wall and I'm looking at a ${size}" TV. Can you help with mounting?`}
        >
          Mount this size
        </WhatsAppButton>
      </div>
    </div>
  );
}
