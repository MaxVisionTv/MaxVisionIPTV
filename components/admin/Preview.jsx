"use client";

import { useEffect, useRef, useState } from "react";
import Dialog from "./Dialog";
import { quiet } from "./ui";

const WIDTHS = { computer: 1280, phone: 390 };

// The real page inside the admin, scrolled to the section being edited.
export default function Preview({ page, section, dirty, onClose }) {
  const [device, setDevice] = useState(() => (window.matchMedia("(max-width: 639px)").matches ? "phone" : "computer"));
  const [box, setBox] = useState(null);
  const area = useRef(null);
  const frame = useRef(null);
  const path = section.preview?.path || page.path;
  const target = section.preview?.target || section.key;

  useEffect(() => {
    const watch = new ResizeObserver(([e]) => setBox({ w: e.contentRect.width, h: e.contentRect.height }));
    watch.observe(area.current);
    return () => watch.disconnect();
  }, []);

  function onLoad() {
    const doc = frame.current?.contentDocument;
    const el = doc?.querySelector(`[data-edit="${target}"]`);
    if (!el) return;
    doc.documentElement.style.scrollBehavior = "auto";
    if (target !== "hero" && target !== "header") el.scrollIntoView({ block: "start" });
    el.animate([{ outline: "6px solid rgb(227 170 69)", outlineOffset: "-6px" }, { outline: "6px solid rgb(227 170 69 / 0)", outlineOffset: "-6px" }], { duration: 2600, easing: "ease-in" });
  }

  const width = WIDTHS[device];
  const scale = box ? Math.min(1, box.w / width) : 1;

  return (
    <Dialog
      side
      width="72rem"
      title={section.key === "seo" ? page.label : section.label}
      about={dirty ? "You have changes that are not saved yet. They show here after you save." : "This is how it looks on the website now."}
      onClose={onClose}
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-3 sm:px-6">
        <div className="flex gap-1 rounded-xl bg-[#ece2d1] p-1">
          {Object.keys(WIDTHS).map((d) => <button key={d} type="button" aria-pressed={d === device} onClick={() => setDevice(d)} className="min-h-10 rounded-lg px-3 sm:px-4 font-semibold capitalize text-ink-soft aria-pressed:bg-white aria-pressed:text-ink">{d}</button>)}
        </div>
        <a href={path} target="_blank" rel="noopener" className={`${quiet} max-sm:!px-3`}>Open in a new tab</a>
      </div>
      <div ref={area} className="relative min-h-0 flex-1 overflow-hidden bg-[#e9dfce]">
        {box && (
          <iframe
            key={device}
            ref={frame}
            src={path}
            title={`Preview of ${page.label}`}
            onLoad={onLoad}
            className="absolute top-0 border-0 bg-white"
            style={{ width, height: box.h / scale, left: Math.max(0, (box.w - width * scale) / 2), transform: `scale(${scale})`, transformOrigin: "0 0" }}
          />
        )}
      </div>
    </Dialog>
  );
}
