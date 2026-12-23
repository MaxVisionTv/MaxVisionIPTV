"use client";

import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import AdminIcon from "./AdminIcon";

const GAP = 8;
const TALLEST = 352;

// A themed dropdown that behaves like the browser's own: arrows, Home/End, Enter, Escape and typing a letter all work.
// options: [{ value, label, icon?, note? }]. The list opens above everything else on the page, so no card can cut it off.
export default function Dropdown({ options, value, onChange, placeholder = "Pick one", compact = false, className = "input", id, disabled, ...aria }) {
  const own = useId();
  const root = useRef(null);
  const button = useRef(null);
  const list = useRef(null);
  const typed = useRef({ text: "", at: 0 });
  const [open, setOpen] = useState(false);
  const [cursor, setCursor] = useState(0);
  const at = options.findIndex((o) => o.value === value);
  const picked = options[at];

  useLayoutEffect(() => {
    if (!open) return;
    const box = list.current;
    const place = () => {
      const r = button.current.getBoundingClientRect();
      if (r.bottom < 0 || r.top > window.innerHeight) return setOpen(false);
      const below = window.innerHeight - r.bottom - GAP * 2;
      const above = r.top - GAP * 2;
      const up = below < Math.min(TALLEST, box.scrollHeight) && above > below;
      const width = Math.min(Math.max(r.width, compact ? 88 : 224), document.documentElement.clientWidth - GAP * 2);
      Object.assign(box.style, {
        width: `${width}px`,
        maxHeight: `${Math.min(TALLEST, up ? above : below)}px`,
        left: `${Math.max(GAP, Math.min(r.left, document.documentElement.clientWidth - width - GAP))}px`,
        top: up ? "auto" : `${r.bottom + GAP}px`,
        bottom: up ? `${window.innerHeight - r.top + GAP}px` : "auto",
      });
    };
    const scrolled = (e) => e.target !== box && place();
    const outside = (e) => !root.current.contains(e.target) && setOpen(false);
    box.showPopover();
    place();
    window.addEventListener("scroll", scrolled, true);
    window.addEventListener("resize", place);
    document.addEventListener("pointerdown", outside);
    return () => {
      window.removeEventListener("scroll", scrolled, true);
      window.removeEventListener("resize", place);
      document.removeEventListener("pointerdown", outside);
    };
  }, [open, compact]);

  useEffect(() => {
    const item = open && list.current.children[cursor];
    if (!item) return;
    const box = list.current;
    box.scrollTop = Math.min(item.offsetTop - GAP, Math.max(box.scrollTop, item.offsetTop + item.offsetHeight + GAP - box.clientHeight));
  }, [open, cursor]);

  const show = (i = Math.max(at, 0)) => {
    if (!options.length) return;
    button.current.focus({ preventScroll: true });
    button.current.scrollIntoView({ block: "nearest", behavior: "instant" }); // at once, because the list closes when its button is out of view
    setCursor(i);
    setOpen(true);
  };
  const choose = (i) => {
    setOpen(false);
    if (options[i] && i !== at) onChange(options[i].value);
  };

  function onKeyDown(e) {
    const last = options.length - 1;
    const moves = { ArrowDown: Math.min(cursor + 1, last), ArrowUp: Math.max(cursor - 1, 0), Home: 0, End: last };
    if (e.key in moves) {
      e.preventDefault();
      if (open) setCursor(moves[e.key]);
      else show();
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      if (open) choose(cursor);
      else show();
    } else if (e.key === "Escape" && open) {
      e.preventDefault();
      setOpen(false);
    } else if (e.key === "Tab" && open) {
      choose(cursor);
    } else if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
      const now = Date.now();
      const text = (now - typed.current.at < 700 ? typed.current.text : "") + e.key.toLowerCase();
      typed.current = { text, at: now };
      const match = options.findIndex((o) => String(o.label).toLowerCase().startsWith(text));
      if (match >= 0) show(match);
    }
  }

  return (
    <div ref={root} className={compact ? "shrink-0" : ""}>
      <button
        {...aria}
        ref={button}
        id={id}
        type="button"
        role="combobox"
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? `${own}-list` : undefined}
        aria-activedescendant={open ? `${own}-${cursor}` : undefined}
        onClick={() => (open ? setOpen(false) : show())}
        onKeyDown={onKeyDown}
        className={`${className} !flex items-center text-left ${compact ? "justify-center gap-1" : "justify-between gap-3"}`}
      >
        <span className={`flex min-w-0 items-center gap-2.5 ${picked ? "" : "text-ink-soft"}`}>
          {picked?.icon && <AdminIcon name={picked.icon} className="size-5 shrink-0 text-[#a86f1f]" />}
          <span className="truncate">{picked ? picked.label : placeholder}</span>
        </span>
        <svg viewBox="0 0 20 20" className={`shrink-0 text-gold-deep transition-transform duration-300 ease-glide ${compact ? "size-3.5" : "size-5"} ${open ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth={compact ? 2.6 : 2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4.5 7.5L10 13l5.5-5.5" />
        </svg>
      </button>
      {open && (
        <ul ref={list} popover="manual" id={`${own}-list`} role="listbox" aria-label={aria["aria-label"] || "Choices"} onMouseDown={(e) => e.preventDefault()} className="dropdown">
          {options.map((o, i) => (
            <li
              key={`${o.value}-${i}`}
              id={`${own}-${i}`}
              role="option"
              aria-selected={i === at}
              data-active={i === cursor || undefined}
              onPointerMove={() => i !== cursor && setCursor(i)}
              onClick={() => choose(i)}
              className={`flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2 font-medium transition-colors duration-150 ${compact ? "min-h-10" : "min-h-11"} ${i === cursor ? "bg-linear-to-r from-[#e3aa45] to-[#f8d58a] text-ink" : i === at ? "bg-[#fdf5e4] text-gold-deep" : "text-ink"}`}
            >
              {o.icon && <AdminIcon name={o.icon} className={`size-5 shrink-0 ${i === cursor ? "" : "text-[#a86f1f]"}`} />}
              <span className="min-w-0 flex-1 leading-tight [overflow-wrap:anywhere]">{o.label}{o.note && <span className="block text-sm font-normal">{o.note}</span>}</span>
              {i === at && <AdminIcon name="check" className="size-4.5 shrink-0" />}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
