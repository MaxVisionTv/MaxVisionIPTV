import Image from "next/image";
import Link from "next/link";
import { telHref } from "@/lib/links";
import Gold from "./Gold";
import Icon from "./Icon";
import Sparkles from "./Sparkles";
import WhatsAppButton from "./WhatsAppButton";

const socialIcons = {
  youtube: ["YouTube", <><rect x="2.5" y="5.5" width="19" height="13" rx="4" /><path d="M10 9l5 3-5 3z" fill="currentColor" /></>],
  instagram: ["Instagram", <><rect x="3.5" y="3.5" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17 7h.1" /></>],
  facebook: ["Facebook", <path d="M14 21v-8h3l.5-3.500H14V7.500c0-1.200.5-2 2.200-2H18V2.800C17.500 2.700 16.400 2.500 15.200 2.500c-2.600 0-4.400 1.600-4.400 4.500v2.500H8V13h2.800v8z" />],
  x: ["X", <path d="M4 4l11.500 16H20L8.500 4zM4 20l6.800-7M20 4l-6.800 7" />],
};

export default function Footer({ site }) {
  const { business, social, branding, footer } = site;
  const nav = site.header.links.filter((l) => l.show);
  const linkClass = "inline-flex items-center gap-3 py-1 text-white/80 transition duration-300 hover:translate-x-1.5 hover:text-gold-lit";
  const heading = "mb-5 flex items-center gap-3 text-lg font-semibold tracking-tight after:h-px after:w-10 after:bg-linear-to-r after:from-gold after:to-transparent";
  const contactRow = "group flex items-center gap-3 py-1.5 text-white/85 transition duration-300 hover:text-gold-lit";
  const tile = "grid size-10 shrink-0 place-items-center rounded-xl bg-white/8 text-gold ring-1 ring-inset ring-white/10 transition duration-300 group-hover:bg-gold group-hover:text-ink";
  return (
    <footer data-edit="footer" className="text-white">
      <svg viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true" className="-mb-px block h-12 w-full bg-paper lg:h-20">
        <path d="M0 30C250 -6 480 40 760 66S1220 40 1440 6V90H0z" fill="#17120f" />
        <path d="M0 30C250 -6 480 40 760 66S1220 40 1440 6" fill="none" stroke="#d9a44c" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      </svg>
      <div className="relative isolate overflow-hidden bg-[#17120f]">
        {/* Glows, dots and sparks behind everything. */}
        <span aria-hidden="true" className="pointer-events-none absolute -left-32 top-10 -z-10 size-96 rounded-full bg-gold/15 blur-3xl" />
        <span aria-hidden="true" className="pointer-events-none absolute -right-24 bottom-24 -z-10 size-80 rounded-full bg-[#a86f1f]/20 blur-3xl" />
        <span aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 opacity-[0.07] [background-image:radial-gradient(#fff_1px,transparent_1px)] [background-size:26px_26px]" />
        <Sparkles />

        <div className="wrap relative pt-8 lg:pt-10">
          {footer.showCta && (
          <div className="relative overflow-hidden rounded-3xl bg-linear-to-r from-[#33230f] via-[#22170c] to-[#120c07] px-6 py-8 ring-1 ring-gold/40 sm:px-10">
            <span aria-hidden="true" className="pointer-events-none absolute -right-10 -top-16 size-56 rounded-full bg-gold/25 blur-3xl" />
            <div className="relative flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
              <div>
                <h2 className="text-2xl font-bold tracking-tight sm:text-3xl"><Gold value={footer.heading} className="text-gold" /></h2>
                <p className="mt-2 max-w-md text-lg text-white/80">{footer.text}</p>
              </div>
              <WhatsAppButton className="btn-gold shrink-0 font-semibold" message={footer.message}>{footer.button}</WhatsAppButton>
            </div>
          </div>
          )}

          <div className="grid gap-10 pb-10 pt-12 md:grid-cols-[1.5fr_1fr_1.3fr] md:gap-12">
            <div>
              {/* The logo can have a black background; "lighten" drops it against the footer. */}
              <Link href="/" aria-label={`${business.name} home`} className="inline-block">
                <Image src={branding.footerLogo.src} alt="" width={branding.footerLogo.w} height={branding.footerLogo.h} sizes="320px" className="-ml-3.5 h-14 w-auto mix-blend-lighten" />
              </Link>
              <p className="mt-3 max-w-xs text-lg text-white/80">{footer.about}</p>
              <ul className="mt-5 flex gap-3">
                {Object.entries(social).filter(([key, url]) => url && socialIcons[key]).map(([key, url]) => (
                  <li key={key}>
                    <a href={url} target="_blank" rel="noopener noreferrer" aria-label={socialIcons[key][0]} className="grid size-11 place-items-center rounded-full bg-white/10 ring-1 ring-inset ring-white/10 transition duration-300 hover:-translate-y-1 hover:bg-gold hover:text-ink">
                      <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">{socialIcons[key][1]}</svg>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <nav aria-label="Quick links">
              <h2 className={heading}>{footer.linksTitle}</h2>
              <ul className="grid grid-cols-2 gap-x-6 md:grid-cols-1">
                {nav.map((n) => (
                  <li key={n.label}>
                    <Link className={`${linkClass} group`} href={n.href}>
                      <span aria-hidden="true" className="size-1.5 rotate-45 bg-gold/70 transition-transform duration-300 group-hover:scale-150 group-hover:bg-gold-lit" />
                      {n.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <h2 className={heading}>{footer.contactTitle}</h2>
              <ul className="space-y-2">
                {business.phone && <li><a className={contactRow} href={telHref(business.phone)}><span className={tile}><Icon name="phone" className="size-5" /></span>{business.phone}</a></li>}
                {business.email && <li><a className={`${contactRow} break-all`} href={`mailto:${business.email}`}><span className={tile}><Icon name="mail" className="size-5" /></span>{business.email}</a></li>}
                {business.address && <li className="flex max-w-xs items-start gap-3 py-1.5 text-white/85"><span className={tile}><Icon name="pin" className="size-5" /></span><span className="pt-1.5">{business.address}</span></li>}
                {business.hours && <li className="flex items-center gap-3 py-1.5 text-white/85"><span className={tile}><Icon name="clock" className="size-5" /></span>{business.hours}</li>}
              </ul>
            </div>
          </div>
        </div>

        {/* Big faded name along the bottom. */}
        <p aria-hidden="true" className="pointer-events-none -mb-[0.12em] select-none text-center text-[clamp(3.5rem,17vw,15rem)] font-bold uppercase leading-[0.8] tracking-tighter text-transparent [background-image:linear-gradient(to_bottom,rgb(248_213_138/0.28),transparent_85%)] bg-clip-text">{footer.bigWord}</p>

        <div aria-hidden="true" className="h-px bg-linear-to-r from-transparent via-gold/60 to-transparent" />
        <div className="relative bg-black/30">
          <div className="wrap flex flex-col gap-3 py-5 text-base text-white/60 md:flex-row md:items-center md:justify-between">
            <p className="max-w-3xl">
              {footer.disclaimer}
            </p>
            <p className="flex shrink-0 flex-wrap items-center gap-x-6 gap-y-1">
              <Link href="/privacy" className="transition hover:text-gold-lit">{footer.privacyLabel}</Link>
              <Link href="/refund" className="transition hover:text-gold-lit">{footer.refundLabel}</Link>
              <span>© {new Date().getFullYear()} {footer.copyright}</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
