"use client";

import { useState } from "react";
import AdminIcon from "./AdminIcon";
import ImageDialog, { SizeBadge } from "./ImageDialog";
import { quiet, small, thumb } from "./ui";

// Shows the picture in the shape it has on the website, with the size it needs written next to it.
export default function ImageField({ field: f, value, onChange, invalid }) {
  const [picking, setPicking] = useState(false);
  const off = value && f.crop !== false && Math.abs(value.w / value.h / (f.w / f.h) - 1) > 0.03;

  return (
    <div className={`flex flex-col gap-4 rounded-2xl bg-[#fdf8ee] p-3 ring-inset sm:p-4 @lg:flex-row ${invalid ? "ring-2 ring-[#b3261e]" : "ring-1 ring-line"}`}>
      <button type="button" onClick={() => setPicking(true)} aria-label={value ? `Change ${f.label}` : `Add ${f.label}`} className={`${f.transparent || !value ? "checks" : "bg-ink"} group relative grid w-full shrink-0 place-items-center overflow-hidden rounded-xl ring-1 ring-inset ring-line @lg:w-72 @2xl:w-88`} style={{ aspectRatio: f.crop === false ? "16 / 9" : `${f.w} / ${f.h}`, maxHeight: "24rem" }}>
        {value ? (
          <img src={thumb(value.src, 800)} alt="" className="absolute inset-0 size-full object-contain" />
        ) : (
          <span className="flex flex-col items-center gap-1 font-semibold text-ink-soft"><AdminIcon name="image" className="size-8" /> No picture</span>
        )}
      </button>
      <div className="min-w-0 flex-1 space-y-3">
        <SizeBadge field={f} />
        {f.hint && <p className="text-[0.9375rem] text-ink-soft">{f.hint}</p>}
        {off && <p className="text-[0.9375rem] text-ink-soft">The current picture is {value.w} × {value.h} px, a slightly different shape. It works, and a new upload will be cut to fit.</p>}
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={() => setPicking(true)} className={quiet}><AdminIcon name="image" /> {value ? "Change picture" : "Add picture"}</button>
          {value && f.optional && <button type="button" onClick={() => onChange(null)} className={small}>Remove</button>}
        </div>
        {value && (
          <label className="block text-[0.9375rem] text-ink-soft">
            What is in the picture? (for Google and blind visitors)
            <input className="input mt-1" maxLength={200} value={value.alt || ""} onChange={(e) => onChange({ ...value, alt: e.target.value })} />
          </label>
        )}
      </div>
      {picking && <ImageDialog field={f} onClose={() => setPicking(false)} onPick={(img) => { onChange({ ...img, alt: value?.alt || "" }); setPicking(false); }} />}
    </div>
  );
}
