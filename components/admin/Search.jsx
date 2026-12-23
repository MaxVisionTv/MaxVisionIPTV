"use client";

import { useEffect, useMemo, useState } from "react";
import { getSearchIndex } from "@/app/admin/actions";
import AdminIcon from "./AdminIcon";
import { GuardLink } from "./AdminUI";
import Dialog from "./Dialog";

const popular = ["Price", "WhatsApp number", "Sliding pictures", "Questions", "Logo", "Opening hours"];

// The words around the match, so it is clear which text was found.
function excerpt(text, needle) {
  const at = text.toLowerCase().indexOf(needle);
  if (at < 0) return text.slice(0, 110);
  const from = Math.max(0, at - 35);
  return `${from ? "…" : ""}${text.slice(from, from + 120)}`;
}

export default function Search({ onClose }) {
  const [index, setIndex] = useState(null);
  const [query, setQuery] = useState("");

  useEffect(() => {
    getSearchIndex().then(setIndex, () => setIndex([]));
  }, []);

  const needle = query.trim().toLowerCase();
  const results = useMemo(() => {
    if (!needle || !index) return [];
    const score = (e) => (e.title.toLowerCase().startsWith(needle) ? 3 : e.title.toLowerCase().includes(needle) ? 2 : `${e.where} ${e.text}`.toLowerCase().includes(needle) ? 1 : 0);
    return index.map((e) => [score(e), e]).filter(([s]) => s).sort((a, b) => b[0] - a[0]).slice(0, 25).map(([, e]) => e);
  }, [index, needle]);

  return (
    <Dialog title="What do you want to change?" about="Search by name, or by words you see on the website." onClose={onClose}>
      <div className="sticky top-0 z-10 bg-paper p-4 sm:px-6">
        <label className="relative block">
          <span className="sr-only">Search</span>
          <AdminIcon name="search" className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-[#a86f1f]" />
          <input autoFocus type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Price, logo, phone number..." className="input !min-h-13 !pl-12 text-lg" />
        </label>
      </div>
      <div className="min-h-64 px-4 pb-6 sm:px-6">
        {!needle && (
          <div className="flex flex-wrap gap-2">
            {popular.map((p) => <button key={p} type="button" onClick={() => setQuery(p)} className="min-h-10 rounded-full bg-white px-4 font-medium ring-1 ring-inset ring-line transition hover:ring-[#b27a1f]">{p}</button>)}
          </div>
        )}
        {needle && !index && <p className="text-ink-soft">Searching...</p>}
        {needle && index && !results.length && <p className="text-ink-soft">Nothing found. Try a shorter word.</p>}
        <ul className="space-y-1.5">
          {results.map((r, i) => (
            <li key={i}>
              <GuardLink href={`/admin/${r.page}?s=${r.section}`} onNavigate={onClose} className="block rounded-2xl bg-white px-4 py-3 ring-1 ring-inset ring-line transition hover:ring-[#b27a1f]">
                <span className="flex flex-wrap items-baseline justify-between gap-x-4"><strong>{r.title}</strong><span className="text-[0.9375rem] text-[#8a5a12]">{r.where}</span></span>
                {r.text && <span className="mt-0.5 block truncate text-[0.9375rem] text-ink-soft">{excerpt(r.text, needle)}</span>}
              </GuardLink>
            </li>
          ))}
        </ul>
      </div>
    </Dialog>
  );
}
