import Link from "next/link";
import Sparkles from "@/components/Sparkles";
import SiteShell from "@/components/SiteShell";
import WhatsAppButton from "@/components/WhatsAppButton";
import { getContent } from "@/lib/content";

export const metadata = { title: "Page not found" };

// A TV that lost its channel: "404" flickers through the static. The movement lives in globals.css under "Page not found".
function LostTv() {
  return (
    <div aria-hidden="true" className="tv-stage relative mx-auto w-full max-w-md lg:max-w-none" style={{ "--px": "calc(var(--hx, 0) * 2)", "--py": "calc(var(--hy, 0) * 2)" }}>
      <div className="tv-enter">
        <div className="tv-set">
          <div className="tv-screen @container relative aspect-video overflow-hidden rounded-xl lg:rounded-2xl">
            <div className="lost-glow absolute inset-0" />
            <div className="lost-static absolute -inset-1/2" />
            <div className="absolute inset-0 grid place-items-center">
              <span className="lost-code text-[41cqw] font-bold leading-none tracking-[-0.01em]" data-code="404">404</span>
            </div>
            <div className="lost-roll absolute inset-x-0 top-0 h-1/3" />
            <div className="lost-lines absolute inset-0" />
          </div>
          <div className="mx-auto h-5 w-[14%] bg-linear-to-b from-[#0b0b0d] to-[#2b2d33] lg:h-8" />
          <div className="mx-auto h-2 w-2/5 rounded-full bg-linear-to-b from-[#3a3d45] to-[#0e0f12] lg:h-3" />
        </div>
      </div>
      <div className="absolute inset-x-[12%] -bottom-6 -z-10 h-12 rounded-full bg-[#e3aa45] opacity-45 blur-2xl" />
    </div>
  );
}

export default async function NotFound() {
  const { "not-found": words } = (await getContent()).site;
  return (
    <SiteShell>
      <div className="theme-cream bg-paper">
        <section data-edit="not-found" className="lost-room relative isolate overflow-hidden">
          <Sparkles />
          <div className="wrap relative grid items-center gap-12 pb-20 pt-10 lg:min-h-[min(44rem,calc(100svh-6rem))] lg:grid-cols-[1fr_1.15fr] lg:gap-14 lg:py-16">
            <div className="max-lg:order-last max-lg:mx-auto max-lg:max-w-xl max-lg:text-center">
              <h1 className="h-page fade-up font-bold">{words.heading}</h1>
              <p className="fade-up mt-5 max-w-lg text-lg text-ink-soft max-lg:mx-auto" style={{ "--i": 1 }}>{words.text}</p>
              <div className="fade-up mt-8 flex flex-wrap gap-3 max-lg:justify-center" style={{ "--i": 2 }}>
                <Link href="/" className="btn btn-gold">{words.button}</Link>
                <WhatsAppButton className="btn-quiet bg-white">{words.help}</WhatsAppButton>
              </div>
            </div>
            <LostTv />
          </div>
        </section>
      </div>
    </SiteShell>
  );
}
