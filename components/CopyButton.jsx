"use client";

import { useState } from "react";

export default function CopyButton({ text, label }) {
  const [done, setDone] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setDone(true);
      setTimeout(() => setDone(false), 1800);
    } catch {
      // Clipboard blocked or unavailable: the text stays on screen to copy by hand.
    }
  }

  return (
    <button type="button" onClick={copy} aria-label={done ? `${label} copied` : `Copy ${label}`} className="grid size-10 shrink-0 cursor-pointer place-items-center rounded-lg text-white/80 hover:bg-white/10 hover:text-gold-lit focus-visible:outline-gold">
      <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {done ? <path d="M5 12.5l4.5 4.5L19 7" /> : <><rect x="8.5" y="8.5" width="11" height="12" rx="2" /><path d="M15.5 5.5v-1a1.5 1.5 0 00-1.5-1.5H6a2 2 0 00-2 2v9a1.5 1.5 0 001.5 1.5h.5" /></>}
      </svg>
    </button>
  );
}
