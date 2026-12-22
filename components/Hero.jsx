"use client";

import Link from "next/link";
import Ribbon from "./Ribbon";
import WhatsAppButton from "./WhatsAppButton";

export default function Hero() {
  const tilt = (e) => {
    if (e.pointerType !== "mouse") return;
    e.currentTarget.style.setProperty("--px", (e.clientX / innerWidth) * 2 - 1);
    e.currentTarget.style.setProperty("--py", (e.clientY / innerHeight) * 2 - 1);
  };

  return (
    <section
      onPointerMove={tilt}
      className="relative isolate -mt-20 overflow-hidden bg-[radial-gradient(90%_70%_at_75%_35%,#ffffff_0%,#f3f4f6_55%,#e6e8ed_100%)]"
    >
      <div className="wrap grid min-h-[46rem] content-start gap-12 pb-44 pt-32 lg:h-svh lg:max-h-[62rem] lg:grid-cols-[1fr_1.35fr] lg:content-center lg:items-center lg:gap-4 lg:pb-28 lg:pt-24">
        <div className="relative z-20">
          <h1 className="h-hero">
            {["Your TV,", "beautifully", "installed."].map((text, i) => (
              <span key={text} className="line" style={{ "--i": i }}><span>{text}</span></span>
            ))}
          </h1>
          <p className="mt-7 max-w-md text-lg text-ink-soft sm:text-xl">
            Mounted level, sound dialed in, every cable gone. You sit down and press play.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <WhatsAppButton />
            <Link href="/plans" className="btn btn-quiet bg-white">See prices</Link>
          </div>
        </div>
        <div className="tv-stage relative z-0 lg:-mr-6">
          <div className="tv-enter">
            <div className="tv-set">
              <div className="tv-screen aspect-video w-full rounded-lg lg:rounded-xl" />
              <div className="mx-auto mt-5 h-3 w-1/2 rounded-full bg-linear-to-b from-[#3a3d45] to-[#0e0f12] shadow-[0_18px_24px_-8px_rgb(14_15_18/0.5)] lg:mt-7 lg:h-4" />
            </div>
          </div>
        </div>
      </div>
      <Ribbon path={[-0.98, 0.3, 0.05, 0.6]} narrowPath={[-0.62, -0.38, 0.08, 0.5]} className="z-10" />
    </section>
  );
}
