import Image from "next/image";

const posters = [
  { name: "Avatar", src: "/images/posters/avatar.jpg" },
  { name: "Avengers", src: "/images/posters/avengers.jpg" },
  { name: "Spider-Man", src: "/images/posters/spider-man.jpg" },
  { name: "Back to the Future", src: "/images/posters/back-to-the-future.jpg" },
  { name: "Batman v Superman", src: "/images/posters/batman-v-superman.jpg" },
  { name: "Dark Knight", src: "/images/posters/dark-knight.jpg" },
  { name: "Harry Potter", src: "/images/posters/harry-potter.jpg" },
  { name: "Captain America", src: "/images/posters/captain-america.jpg" },
  { name: "Deadpool", src: "/images/posters/deadpool.jpg" },
  { name: "Fast and Furious", src: "/images/posters/fast-and-furious.jpg" },
  { name: "Godfather", src: "/images/posters/godfather.jpg" },
  { name: "Die Hard", src: "/images/posters/die-hard.jpg" },
  { name: "Blade Runner", src: "/images/posters/blade-runner.jpg" },
  { name: "Creed", src: "/images/posters/creed.jpg" },
  { name: "Conjuring", src: "/images/posters/conjuring.jpg" },
  { name: "American Psycho", src: "/images/posters/american-psycho.jpg" },
];

function PosterCard({ name, src }) {
  return (
    <div className="poster-card group relative h-56 w-40 shrink-0 overflow-hidden rounded-2xl shadow-[0_12px_30px_-10px_rgb(0_0_0/0.4)] ring-1 ring-white/10 sm:h-64 sm:w-44">
      <Image src={src} alt={name} fill sizes="176px" className="object-cover transition-transform duration-500 hover:scale-110" />
      <div className="absolute inset-x-0 bottom-0 translate-y-full bg-gradient-to-t from-black/80 via-black/30 to-transparent px-3 pb-3 pt-10 transition-transform duration-300 group-hover:translate-y-0">
        <p className="text-sm font-bold text-white leading-tight">{name}</p>
        <p className="text-[11px] font-semibold uppercase tracking-wider text-white/70">Collection</p>
      </div>
    </div>
  );
}

export default function MoviePosters() {
  const row = [...posters, ...posters];

  return (
    <section className="relative overflow-hidden bg-[#f8f8f8] py-12 dark:bg-[#111]">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-[#f8f8f8] to-transparent dark:from-[#111]" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-[#f8f8f8] to-transparent dark:from-[#111]" />
      <div className="poster-track flex gap-5">
        {row.map((p, i) => (
          <PosterCard key={`${p.name}-${i}`} {...p} />
        ))}
      </div>
    </section>
  );
}
