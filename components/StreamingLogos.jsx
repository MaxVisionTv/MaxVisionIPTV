import Image from "next/image";

const platforms = [
  { name: "Prime Video", src: "/images/logos/prime-video.png" },
  { name: "Disney+", src: "/images/logos/disney-plus.png" },
  { name: "HBO Max", src: "/images/logos/hbo-max.png" },
  { name: "Hulu", src: "/images/logos/hulu.png" },
  { name: "Apple TV+", src: "/images/logos/apple-tv.png" },
  { name: "JioHotstar", src: "/images/logos/jiohotstar.png" },
  { name: "Paramount+", src: "/images/logos/paramount-plus.png" },
  { name: "Stan", src: "/images/logos/stan.png" },
  { name: "Funimation", src: "/images/logos/funimation.png" },
  { name: "Netflix", src: "/images/logos/netflix.png" },
];

function LogoCard({ name, src }) {
  return (
    <div className="logo-card flex h-24 w-52 shrink-0 items-center justify-center rounded-2xl bg-white/90 px-5 shadow-[0_4px_20px_-6px_rgb(90_60_20/0.15)] ring-1 ring-inset ring-[#eadbc4]/60 backdrop-blur-sm">
      <Image src={src} alt={name} width={180} height={56} className="h-14 w-auto max-w-[10rem] object-contain" />
    </div>
  );
}

export default function StreamingLogos() {
  const row1 = [...platforms, ...platforms, ...platforms, ...platforms];
  const row2 = [...platforms.slice(5), ...platforms.slice(0, 5), ...platforms.slice(5), ...platforms.slice(0, 5), ...platforms.slice(5), ...platforms.slice(0, 5), ...platforms.slice(5), ...platforms.slice(0, 5)];

  return (
    <section className="pb-16 lg:pb-24">
      <div className="text-center wrap mb-10">
        <h2 className="h-section font-bold">All Your Favourite <span className="gold-text">Platforms</span></h2>
        <p className="mx-auto mt-3 max-w-xl text-lg text-ink-soft">Access content from every major streaming platform, all in one place.</p>
      </div>
      <div className="space-y-5 overflow-hidden">
        <div className="logo-marquee">
          <div className="logo-track">
            {row1.map((p, i) => <LogoCard key={i} {...p} />)}
          </div>
        </div>
        <div className="logo-marquee">
          <div className="logo-track-reverse">
            {row2.map((p, i) => <LogoCard key={i} {...p} />)}
          </div>
        </div>
      </div>
    </section>
  );
}
