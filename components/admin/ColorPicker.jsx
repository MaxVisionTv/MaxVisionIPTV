"use client";

import { useState } from "react";
import { safeColor } from "@/lib/content/theme";

const clamp = (n) => Math.min(1, Math.max(0, n));

function toHsv(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const max = Math.max(r, g, b), d = max - Math.min(r, g, b);
  const h = !d ? 0 : max === r ? ((g - b) / d + 6) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return { h: h * 60, s: max ? d / max : 0, v: max };
}

function fromHsv({ h, s, v }) {
  const part = (n) => {
    const k = (n + h / 60) % 6;
    return Math.round((v - v * s * clamp(Math.min(k, 4 - k))) * 255).toString(16).padStart(2, "0");
  };
  return `#${part(5)}${part(3)}${part(1)}`;
}

// A square for how strong and how light, a bar for which colour, and a box for typing or pasting a code.
export default function ColorPicker({ label, value, onChange }) {
  const [own, setOwn] = useState(() => toHsv(value));
  const [draft, setDraft] = useState(null);
  // The place in the square is remembered, because grey and black alone don't say which colour they came from.
  const hsv = fromHsv(own) === value ? own : toHsv(value);
  const set = (part) => {
    const next = { ...hsv, ...part };
    setOwn(next);
    onChange(fromHsv(next));
  };

  const point = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    set({ s: clamp((e.clientX - r.left) / r.width), v: 1 - clamp((e.clientY - r.top) / r.height) });
  };
  const onKeyDown = (e) => {
    const step = e.shiftKey ? 0.1 : 0.02;
    const moves = { ArrowLeft: { s: clamp(hsv.s - step) }, ArrowRight: { s: clamp(hsv.s + step) }, ArrowUp: { v: clamp(hsv.v + step) }, ArrowDown: { v: clamp(hsv.v - step) } };
    if (!moves[e.key]) return;
    e.preventDefault();
    set(moves[e.key]);
  };

  return (
    <div>
      <div
        role="slider" tabIndex={0} aria-label={`${label}: how strong and how light`} aria-valuenow={Math.round(hsv.s * 100)} aria-valuetext={value}
        onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); point(e); }}
        onPointerMove={(e) => e.currentTarget.hasPointerCapture(e.pointerId) && point(e)}
        onKeyDown={onKeyDown}
        className="relative h-44 cursor-crosshair touch-none rounded-2xl ring-1 ring-inset ring-black/10"
        style={{ background: `linear-gradient(transparent, #000), linear-gradient(90deg, #fff, hsl(${hsv.h} 100% 50%))` }}
      >
        <span className="pointer-events-none absolute size-6 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-white shadow-[0_2px_8px_rgb(0_0_0/0.5)]" style={{ left: `${hsv.s * 100}%`, top: `${(1 - hsv.v) * 100}%`, background: value }} />
      </div>
      <input type="range" min="0" max="359" value={Math.round(hsv.h) % 360} onChange={(e) => set({ h: Number(e.target.value) })} aria-label={`${label}: which colour`} className="hue mt-2" style={{ "--at": `hsl(${hsv.h} 100% 50%)` }} />
      <div className="mt-2 flex items-center gap-3">
        <span className="size-11 shrink-0 rounded-xl ring-1 ring-inset ring-black/15" style={{ background: value }} />
        <input
          aria-label={`${label}: colour code`} className="input uppercase tabular-nums" maxLength={7} spellCheck={false} value={draft ?? value}
          onChange={(e) => {
            const text = e.target.value.trim();
            setDraft(text);
            const color = safeColor(text.startsWith("#") ? text : `#${text}`);
            if (color) onChange(color);
          }}
          onBlur={() => setDraft(null)}
        />
      </div>
    </div>
  );
}
