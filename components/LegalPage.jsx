import Link from "next/link";
import Gold from "./Gold";
import Icon from "./Icon";
import Sparkles from "./Sparkles";
import WhatsAppButton from "./WhatsAppButton";
import { getContent } from "@/lib/content";

const badge = "inline-flex items-center gap-2 rounded-full bg-[#f9ecd4] px-4 py-1.5 font-semibold";
const card = "rounded-3xl bg-white/85 ring-1 ring-inset ring-[#eadbc4] shadow-[0_24px_50px_-34px_rgb(90_60_20/0.55)]";

const known = /\{(name|address|email|phone)\}/g;

// Fills {name}, {address}, {email} and {phone}. A line asking for something that isn't filled in is left out.
function write(lines, business) {
  return lines
    .filter((line) => [...line.matchAll(known)].every(([, key]) => business[key]))
    .map((line) => line.replace(known, (_, key) => business[key]));
}

// Shared layout for the policy pages (refund, privacy).
export default async function LegalPage({ page }) {
  const content = await getContent();
  const { hero, summary, sections: { items: sections }, cta } = content[page];
  const { business } = content.site;

  return (
    <div className="theme-cream bg-paper overflow-x-clip">
      <section data-edit="hero" className="relative overflow-hidden">
        <Sparkles parallax />
        <div className="wrap relative pb-10 pt-10 text-center lg:pb-14 lg:pt-16">
          <p className={`${badge} fade-up`}><Icon name={hero.icon} className="size-5 text-[#a86f1f]" />{hero.badge}</p>
          <h1 className="h-page fade-up mx-auto mt-4 max-w-3xl font-bold" style={{ "--i": 1 }}><Gold value={hero.heading} /></h1>
          <p className="fade-up mx-auto mt-4 max-w-xl text-lg text-ink-soft" style={{ "--i": 2 }}>{hero.text}</p>
          <p className="fade-up mt-3 text-base text-ink-soft" style={{ "--i": 3 }}>Last updated {hero.updated}</p>
        </div>
      </section>

      {summary.show && (
      <section data-edit="summary" className="wrap pb-12 lg:pb-16">
        <ul className="grid gap-5 md:grid-cols-3">
          {summary.items.map((s) => (
            <li key={s.title} className={`${card} p-7`}>
              <span className="grid size-14 place-items-center rounded-2xl bg-[#fbe7bd] text-[#bd8420]"><Icon name={s.icon} className="size-7" /></span>
              <h2 className="mt-5 text-2xl font-bold tracking-tight">{s.title}</h2>
              <p className="mt-2 text-lg text-ink-soft">{s.text}</p>
            </li>
          ))}
        </ul>
      </section>
      )}

      <section id={page} data-edit="sections" className="wrap grid scroll-mt-28 gap-10 pb-16 lg:grid-cols-[16rem_1fr] lg:gap-14 lg:pb-24">
        <nav aria-label="On this page" className="hidden lg:block">
          <ul className="sticky top-28 space-y-1 border-l-2 border-[#eadbc4] pl-5">
            {sections.map((s, i) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="block py-1.5 text-base text-ink-soft transition hover:translate-x-1 hover:text-ink">{i + 1}. {s.title}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="space-y-5">
          {sections.map((s, i) => (
            <article key={s.id} id={s.id} className={`${card} scroll-mt-28 p-7 sm:p-9`}>
              <h2 className="flex items-center gap-4 text-2xl font-bold tracking-tight sm:text-3xl">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-linear-to-br from-[#d39a3f] to-[#a86f1f] text-lg font-bold text-white shadow-[0_10px_20px_-8px_rgb(168_111_31/0.7)]">{i + 1}</span>
                {s.title}
              </h2>
              {write(s.body, business).map((p) => <p key={p} className="mt-4 text-lg text-ink-soft">{p}</p>)}
              {s.list.length > 0 && (
                <ul className="mt-4 space-y-3">
                  {write(s.list, business).map((item) => (
                    <li key={item} className="flex items-start gap-3 text-lg">
                      <Icon name="check" className="mt-0.5 size-6 shrink-0 text-[#c08a28]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
              {s.after && <p className="mt-4 text-lg text-ink-soft">{write([s.after], business)}</p>}
            </article>
          ))}

          {cta.show && (
          <div data-edit="cta" className="rounded-3xl bg-linear-to-br from-[#fff1d6] via-[#fff8ea] to-[#f9e2b4] p-7 text-center ring-1 ring-inset ring-[#f0dcb8] sm:p-9">
            <h2 className="h-section font-bold"><Gold value={cta.heading} /></h2>
            <p className="mx-auto mt-3 max-w-lg text-lg text-ink-soft">{cta.text} {business.email && <>Or email <a className="font-semibold underline underline-offset-4" href={`mailto:${business.email}`}>{business.email}</a>.</>}</p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <WhatsAppButton className="btn-gold font-semibold" message={cta.message}>{cta.button}</WhatsAppButton>
              <Link href="/contact" className="btn btn-quiet bg-white font-semibold">{cta.contactButton}</Link>
            </div>
          </div>
          )}
        </div>
      </section>
    </div>
  );
}
