"use client";

import { useEffect, useId, useRef, useState } from "react";

// A themed dropdown that behaves like a native one: arrows, Home/End, Enter, Escape and typing a letter all work.
export default function Select({ label, name, options }) {
  const id = useId();
  const root = useRef(null);
  const list = useRef(null);
  const typed = useRef({ text: "", at: 0 });
  const [value, setValue] = useState(options[0]);
  const [open, setOpen] = useState(false);
  const [cursor, setCursor] = useState(0);

  useEffect(() => {
    if (!open) return;
    const outside = (e) => !root.current.contains(e.target) && setOpen(false);
    document.addEventListener("pointerdown", outside);
    list.current.scrollIntoView({ block: "nearest" });
    return () => document.removeEventListener("pointerdown", outside);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    // Scroll only inside the list, so the page scroll above isn't interrupted.
    const box = list.current;
    const item = box.children[cursor];
    box.scrollTop = Math.min(item.offsetTop, Math.max(box.scrollTop, item.offsetTop + item.offsetHeight - box.clientHeight));
  }, [open, cursor]);

  const show = (at = options.indexOf(value)) => {
    setCursor(at);
    setOpen(true);
  };
  const choose = (i) => {
    setValue(options[i]);
    setOpen(false);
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
      const match = options.findIndex((o) => o.toLowerCase().startsWith(text));
      if (match >= 0) show(match);
    }
  }

  return (
    <div ref={root} className="relative">
      <span id={`${id}-label`} className="block font-medium">{label}</span>
      <input type="hidden" name={name} value={value} />
      <button
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${id}-list`}
        aria-labelledby={`${id}-label ${id}-value`}
        aria-activedescendant={open ? `${id}-${cursor}` : undefined}
        onClick={() => (open ? setOpen(false) : show())}
        onKeyDown={onKeyDown}
        className={`field flex cursor-pointer items-center justify-between gap-4 text-left ${open ? "ring-2 ring-ink" : ""}`}
      >
        <span id={`${id}-value`}>{value}</span>
        <svg viewBox="0 0 20 20" className={`size-5 shrink-0 text-gold-deep transition-transform duration-500 ease-glide ${open ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4.5 7.5L10 13l5.5-5.5" />
        </svg>
      </button>
      <ul
        ref={list}
        id={`${id}-list`}
        role="listbox"
        aria-labelledby={`${id}-label`}
        hidden={!open}
        className="menu-in absolute inset-x-0 top-full z-30 mt-2 max-h-[min(30rem,72svh)] scroll-my-6 overflow-y-auto rounded-3xl bg-[radial-gradient(110%_90%_at_90%_0%,#33363e_0%,#15161a_50%,#0a0a0c_100%)] p-2 text-white shadow-[0_40px_70px_-30px_rgb(14_15_18/0.7)]"
      >
        {options.map((o, i) => (
          <li
            key={o}
            id={`${id}-${i}`}
            role="option"
            aria-selected={o === value}
            onPointerMove={() => i !== cursor && setCursor(i)}
            onPointerDown={(e) => e.preventDefault()} // keep focus on the button
            onClick={() => choose(i)}
            className={`flex min-h-12 cursor-pointer items-center justify-between gap-4 rounded-2xl px-4 py-2.5 transition-colors duration-150 ${i === cursor ? "bg-linear-to-r from-gold to-gold-lit text-ink" : o === value ? "text-gold-lit" : ""}`}
          >
            {o}
            {o === value && (
              <svg viewBox="0 0 20 20" className="size-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M4 10.5l4 4L16 6" />
              </svg>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
