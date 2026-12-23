import Image from "next/image";
import { repeat } from "@/lib/links";
import Gold from "./Gold";

function LogoCard({ name, image }) {
  return (
    <div className="logo-card flex h-24 w-52 shrink-0 items-center justify-center rounded-2xl bg-white/90 px-5 shadow-[0_4px_20px_-6px_rgb(90_60_20/0.15)] ring-1 ring-inset ring-[#eadbc4]/60 backdrop-blur-sm">
      <Image src={image.src} alt={name} width={image.w} height={image.h} sizes="180px" className="h-14 w-auto max-w-[10rem] object-contain" />
    </div>
  );
}

export default function StreamingLogos({ content }) {
  const { logos } = content;
  const half = Math.floor(logos.length / 2);
  const row1 = repeat(logos, 20);
  const row2 = repeat([...logos.slice(half), ...logos.slice(0, half)], 20);

  return (
    <section data-edit="platforms" className="pb-16 lg:pb-24">
      <div className="text-center wrap mb-10">
        <h2 className="h-section font-bold"><Gold value={content.heading} /></h2>
        <p className="mx-auto mt-3 max-w-xl text-lg text-ink-soft">{content.text}</p>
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
