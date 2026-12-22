export default function FaqList({ items }) {
  return (
    <div className="space-y-3">
      {items.map((f) => (
        <details key={f.q} className="group rounded-2xl bg-white/85 ring-1 ring-inset ring-[#eadbc4] transition-shadow open:shadow-[0_20px_40px_-30px_rgb(90_60_20/0.55)] open:ring-[#d9a44c]">
          <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 px-6 py-4 text-lg font-semibold sm:text-xl">
            {f.q}
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#fbe7bd] text-[#8a5a12]">
              <svg viewBox="0 0 20 20" className="size-5 transition-transform duration-500 ease-glide group-open:rotate-45" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                <path d="M10 3v14M3 10h14" />
              </svg>
            </span>
          </summary>
          <p className="max-w-2xl px-6 pb-6 text-lg text-ink-soft">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
