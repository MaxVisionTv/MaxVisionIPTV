import Image from "next/image";
import Gold from "@/components/Gold";
import Icon from "@/components/Icon";
import PlanCards from "@/components/PlanCards";
import WhatsAppButton from "@/components/WhatsAppButton";
import { getContent, pageMetadata } from "@/lib/content";
import { money } from "@/lib/links";

export const generateMetadata = () => pageMetadata("plans", "/plans");

const badge = "inline-flex items-center gap-2 rounded-full bg-[#f9ecd4] px-4 py-1.5 font-semibold";

export default async function PlansPage() {
  const content = await getContent();
  const { hero, prices, included, addons, help, devices } = content.plans;
  const { business } = content.site;
  return (
    <div className="theme-cream bg-paper overflow-x-clip">
      <PlanCards hero={hero} prices={prices} image={<Image src={hero.image.src} width={hero.image.w} height={hero.image.h} alt="" priority sizes="(min-width: 1024px) 60vw, 100vw" className="h-auto w-full" />} />

      {included.show && (
      <section data-edit="included" className="wrap pb-24 lg:pb-36">
        <div className="text-center">
          <p className={badge}><Icon name="shield" className="size-5 text-[#a86f1f]" />{included.badge}</p>
          <h2 className="h-section mt-4 font-bold"><Gold value={included.heading} /></h2>
        </div>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3 lg:gap-5">
          {included.items.map((x, i) => (
            <li key={x.title} style={{ "--i": i }} className="fade-up flex items-start gap-4 rounded-2xl bg-white/85 p-6 shadow-[0_20px_40px_-32px_rgb(90_60_20/0.5)] ring-1 ring-inset ring-[#eadbc4]">
              <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-[#fbe7bd] text-[#a86f1f]"><Icon name={x.icon} className="size-6" /></span>
              <div>
                <h3 className="text-xl font-bold tracking-tight">{x.title}</h3>
                <p className="mt-1 text-lg text-ink-soft">{x.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
      )}

      {addons.show && (
      <section data-edit="addons" className="wrap pb-24 lg:pb-36">
        <div className="text-center">
          <p className={badge}><Icon name="layers" className="size-5 text-[#a86f1f]" />{addons.badge}</p>
          <h2 className="h-section mt-4 font-bold"><Gold value={addons.heading} /></h2>
          <p className="mx-auto mt-3 max-w-xl text-lg text-ink-soft">{addons.text}</p>
        </div>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3 lg:gap-5">
          {addons.items.map((a) => (
            <li key={a.title} className="flex items-start gap-4 rounded-2xl bg-white/85 p-6 shadow-[0_20px_40px_-32px_rgb(90_60_20/0.5)] ring-1 ring-inset ring-[#eadbc4]">
              <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-[#fbe7bd] text-[#a86f1f]"><Icon name={a.icon} className="size-6" /></span>
              <div className="flex-1">
                <h3 className="text-xl font-bold tracking-tight">{a.title}</h3>
                <p className="mt-1 text-lg text-ink-soft">{a.text}</p>
                <p className="mt-3 text-xl font-bold tabular-nums text-[#8a5a12]">{a.price === 0 ? "Free" : <>{a.unit === "from" ? "From " : ""}{money(business, a.price)}<span className="ml-1 text-base font-medium text-ink-soft">{a.unit === "from" ? "" : a.unit}</span></>}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
      )}

      {help.show && (
      <section data-edit="help" className="wrap pb-24 lg:pb-36">
        <div className="relative isolate grid items-end overflow-hidden rounded-3xl bg-[radial-gradient(90%_120%_at_80%_0%,#4a3012_0%,#1e1409_50%,#0a0705_100%)] text-white shadow-[0_0_0_1px_rgb(227_170_69/0.7),0_30px_70px_-30px_rgb(227_170_69/0.5)] md:grid-cols-[1fr_1.6fr]">
          <div className="flex justify-center px-6 pt-6 md:px-8 md:pt-8">
            <Image src={help.image.src} width={help.image.w} height={help.image.h} alt={help.image.alt} sizes="(min-width: 768px) 35vw, 70vw" className="float h-auto w-64 max-w-full drop-shadow-[0_20px_20px_rgb(0_0_0/0.4)] md:w-full md:max-w-sm" />
          </div>
          <div className="px-6 pb-10 pt-4 text-center md:py-12 md:pr-10">
            <p className="inline-flex items-center gap-2 rounded-full bg-white/5 px-4 py-1.5 font-semibold text-gold-lit ring-1 ring-inset ring-gold/60"><Icon name="chat" className="size-5" />{help.badge}</p>
            <h2 className="h-section mt-4 font-bold"><Gold value={help.heading} /></h2>
            <p className="mt-3 text-lg text-white/85">{help.text}</p>
            <WhatsAppButton className="btn-gold mt-6 font-semibold" message={help.message}>{help.button}</WhatsAppButton>
          </div>
        </div>
      </section>
      )}

      {devices.show && (
      <section data-edit="devices" className="wrap pb-24 lg:pb-32">
        <h2 className="h-section flex items-center justify-center gap-4 text-center font-bold">
          <span aria-hidden="true" className="hidden h-px w-14 bg-linear-to-r from-transparent to-[#d9a44c] sm:block" />
          <span><Gold value={devices.heading} /></span>
          <span aria-hidden="true" className="hidden h-px w-14 bg-linear-to-l from-transparent to-[#d9a44c] sm:block" />
        </h2>
        <ul className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-4 lg:grid-cols-7">
          {content.installation.devices.items.map((d, i) => (
            <li key={d.id} className="rise flex flex-col items-center text-center">
              <span className="grid h-24 w-full place-items-center">
                <Image src={d.photo.src} width={d.photo.w} height={d.photo.h} alt="" sizes="160px" style={{ "--d": `${i * 0.5}s` }} className="float max-h-24 w-auto max-w-[85%] object-contain drop-shadow-[0_12px_12px_rgb(40_25_10/0.3)]" />
              </span>
              <span aria-hidden="true" className="mt-1 h-1.5 w-3/4 rounded-full bg-[radial-gradient(closest-side,rgb(227_170_69/0.7),transparent)]" />
              <span className="mt-2 text-lg font-semibold">{d.label}</span>
            </li>
          ))}
        </ul>
      </section>
      )}
    </div>
  );
}
