import Image from "next/image";
import { repeat } from "@/lib/links";

function PosterCard({ name, image, caption }) {
  return (
    <div className="poster-card group relative h-56 w-40 shrink-0 overflow-hidden rounded-2xl shadow-[0_12px_30px_-10px_rgb(0_0_0/0.4)] ring-1 ring-white/10 sm:h-64 sm:w-44">
      <Image src={image.src} alt={name} fill sizes="176px" className="object-cover transition-transform duration-500 hover:scale-110" />
      <div className="absolute inset-x-0 bottom-0 translate-y-full bg-gradient-to-t from-black/80 via-black/30 to-transparent px-3 pb-3 pt-10 transition-transform duration-300 group-hover:translate-y-0">
        <p className="text-sm font-bold text-white leading-tight">{name}</p>
        <p className="text-[11px] font-semibold uppercase tracking-wider text-white/70">{caption}</p>
      </div>
    </div>
  );
}

export default function MoviePosters({ content }) {
  const row = repeat(content.items, 12);

  return (
    <section data-edit="posters" className="relative overflow-hidden bg-[#f8f8f8] py-12 dark:bg-[#111]">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-[#f8f8f8] to-transparent dark:from-[#111]" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-[#f8f8f8] to-transparent dark:from-[#111]" />
      <div className="poster-track flex gap-5">
        {row.map((p, i) => (
          <PosterCard key={`${p.name}-${i}`} {...p} caption={content.caption} />
        ))}
      </div>
    </section>
  );
}
