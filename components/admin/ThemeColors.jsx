"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ORIGINAL, themeCss, themeShades, toLch } from "@/lib/content/theme";
import AdminIcon from "./AdminIcon";
import ColorPicker from "./ColorPicker";
import { primary, small } from "./ui";

const DEFAULT = { accent: "", background: "", dark: "" };

const presets = [
  { name: "Default", about: "Gold and cream", ...DEFAULT },
  { name: "Royal blue", accent: "#5b9bf3", background: "#f6f9fe", dark: "#0b1424" },
  { name: "Emerald", accent: "#45bf8a", background: "#f5fbf7", dark: "#0a1a14" },
  { name: "Purple", accent: "#a98bf5", background: "#f9f7fe", dark: "#150f24" },
  { name: "Ruby", accent: "#f27b8d", background: "#fef7f7", dark: "#200c12" },
  { name: "Orange", accent: "#f5914e", background: "#fef8f3", dark: "#1b100a" },
  { name: "Teal", accent: "#37bfc2", background: "#f4fbfb", dark: "#07191c" },
  { name: "Silver", accent: "#b4bac4", background: "#f8f9fa", dark: "#101216" },
];

const same = (a, b) => ["accent", "background", "dark"].every((k) => (a?.[k] || "") === (b?.[k] || ""));

// The real website, repainted while a colour is being picked. Nothing is saved from here.
function LivePreview({ theme }) {
  const area = useRef(null);
  const frame = useRef(null);
  const [width, setWidth] = useState(0);
  const css = themeCss(theme, true);

  useEffect(() => {
    const watch = new ResizeObserver(([e]) => setWidth(e.contentRect.width));
    watch.observe(area.current);
    return () => watch.disconnect();
  }, []);

  const paint = useCallback(() => {
    const doc = frame.current?.contentDocument;
    if (!doc?.head) return;
    let style = doc.getElementById("live-theme");
    if (!style) {
      style = doc.createElement("style");
      style.id = "live-theme";
      doc.head.append(style);
    }
    style.textContent = css;
  }, [css]);

  useEffect(paint, [paint]);

  const page = width < 560 ? 390 : 1280;
  const scale = width / page;
  return (
    <div ref={area} className="relative h-[34rem] overflow-hidden rounded-2xl bg-[#ece2d1] ring-1 ring-inset ring-line">
      {width > 0 && <iframe ref={frame} src="/" title="Your website with these colours" onLoad={paint} className="absolute left-0 top-0 border-0 bg-white" style={{ width: page, height: 544 / scale, transform: `scale(${scale})`, transformOrigin: "0 0" }} />}
    </div>
  );
}

export default function ThemeColors({ fields, data, onChange }) {
  const [active, setActive] = useState("accent");
  const field = fields.find((f) => f.name === active);
  const isDefault = same(data, DEFAULT);
  const shown = (name) => data[name] || ORIGINAL[name];
  const set = (colors) => onChange({ ...data, ...colors });

  // What the picked colour becomes on the website, when it had to be made lighter or darker.
  const real = data[active] && themeShades(data)[ORIGINAL[active].slice(1)];
  const adjusted = real && Math.abs(toLch(real).l - toLch(data[active]).l) > 0.02 ? real : null;

  return (
    <div className="@container">
      <div className={`flex flex-wrap items-center justify-between gap-3 rounded-2xl px-4 py-3 ring-1 ring-inset ${isDefault ? "bg-[#fdf8ee] ring-line" : "bg-[#fff3dc] ring-[#d9a44c]"}`}>
        <p className="flex items-center gap-2.5 font-semibold"><AdminIcon name={isDefault ? "check" : "sun"} className="size-5 shrink-0 text-[#b27a1f]" />{isDefault ? "The default theme is on." : "You picked your own colours."}</p>
        {!isDefault && <button type="button" onClick={() => set(DEFAULT)} className={primary}>Back to default theme</button>}
      </div>

      <h3 className="mt-7 text-xl font-bold">Ready-made themes</h3>
      <ul className="mt-3 grid grid-cols-2 gap-3 @2xl:grid-cols-4">
        {presets.map((p) => {
          const on = same(data, p);
          const color = (k) => p[k] || ORIGINAL[k];
          return (
            <li key={p.name}>
              <button type="button" aria-pressed={on} onClick={() => set({ accent: p.accent, background: p.background, dark: p.dark })} className="flex h-full w-full flex-col overflow-hidden rounded-2xl bg-white text-left ring-1 ring-inset ring-line transition hover:-translate-y-0.5 hover:ring-[#d9a44c] aria-pressed:ring-2 aria-pressed:ring-[#b27a1f]">
                <span className="m-1.5 flex h-16 shrink-0 items-center gap-2 rounded-xl px-3 ring-1 ring-inset ring-black/5" style={{ background: color("background") }}>
                  <span className="h-7 flex-1 rounded-full" style={{ background: color("accent") }} />
                  <span className="size-7 rounded-full" style={{ background: color("dark") }} />
                </span>
                <span className="flex w-full items-start justify-between gap-2 px-3 pb-3 pt-1">
                  <span><strong className="block font-semibold leading-tight">{p.name}</strong>{p.about && <span className="block text-sm text-ink-soft">{p.about}</span>}</span>
                  {on && <AdminIcon name="check" className="size-5 shrink-0 text-[#b27a1f]" />}
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <div className="mt-8 grid items-start gap-6 @3xl:grid-cols-[20rem_1fr]">
        <div>
          <h3 className="text-xl font-bold">Your own colours</h3>
          <div role="group" aria-label="Colour to change" className="mt-3 grid grid-cols-3 gap-2">
            {fields.map((f) => (
              <button key={f.name} type="button" aria-pressed={f.name === active} onClick={() => setActive(f.name)} className="rounded-2xl bg-white p-2 text-center text-[0.9375rem] font-semibold leading-tight ring-1 ring-inset ring-line transition hover:ring-[#d9a44c] aria-pressed:ring-2 aria-pressed:ring-[#b27a1f]">
                <span className="mb-1.5 block h-9 rounded-lg ring-1 ring-inset ring-black/10" style={{ background: shown(f.name) }} />
                {f.label}
              </button>
            ))}
          </div>
          <p className="my-3 text-[0.9375rem] text-ink-soft">{field.hint}</p>
          <ColorPicker key={active} label={field.label} value={shown(active)} onChange={(c) => set({ [active]: c === ORIGINAL[active] ? "" : c })} />
          {adjusted && (
            <p className="mt-3 flex items-center gap-3 rounded-xl bg-[#fdf8ee] px-3 py-2.5 text-[0.9375rem] ring-1 ring-inset ring-line">
              <span className="size-7 shrink-0 rounded-lg ring-1 ring-inset ring-black/15" style={{ background: adjusted }} />
              The website uses this shade of it, so the text stays easy to read.
            </p>
          )}
          {data[active] && <button type="button" onClick={() => set({ [active]: "" })} className={`${small} mt-3`}>Use the default for this one</button>}
        </div>
        <div className="min-w-0">
          <h3 className="text-xl font-bold">Live preview</h3>
          <p className="mb-3 mt-0.5 text-[0.9375rem] text-ink-soft">Visitors see it only after you press Save. Pictures and the logo keep their own colours.</p>
          <LivePreview theme={data} />
        </div>
      </div>
    </div>
  );
}
