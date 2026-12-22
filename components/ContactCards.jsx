import { site } from "@/lib/site";
import CopyButton from "./CopyButton";
import Icon from "./Icon";
import WhatsAppButton from "./WhatsAppButton";

const row = "flex items-center gap-3 rounded-2xl bg-white/[0.06] py-3 pl-3 pr-2 sm:gap-4 sm:pl-4";
const dot = "grid size-11 shrink-0 place-items-center rounded-full bg-linear-to-br from-[#c9902f] to-[#7d5214] text-white";

export default function ContactCards() {
  const maps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address || "")}`;
  return (
    <div className="relative isolate flex flex-col overflow-hidden rounded-3xl bg-[radial-gradient(110%_90%_at_90%_0%,#3b302a_0%,#1d1714_50%,#120e0c_100%)] p-5 text-white shadow-[0_30px_50px_-30px_rgb(60_40_15/0.55)] sm:p-7">
      <svg viewBox="0 0 200 100" aria-hidden="true" className="pointer-events-none absolute -bottom-1 right-0 -z-10 w-3/5" fill="none" stroke="#e3aa45">
        <path d="M0 98C70 92 120 70 200 8" strokeWidth="1.2" />
        <path d="M20 100C90 96 140 80 200 34" strokeOpacity="0.55" />
        <path d="M55 100C110 98 160 86 200 58" strokeOpacity="0.3" />
      </svg>
      <div className="flex items-center gap-4">
        <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-white/[0.06] text-gold"><Icon name="mail" className="size-7" /></span>
        <div>
          <h2 className="text-2xl font-bold">Contact Information</h2>
          <p className="text-[1.0625rem] text-white/80">Reach out to us anytime through the details below.</p>
        </div>
      </div>
      <ul className="mt-6 space-y-3">
        {site.phone && (
          <li className={row}>
            <span className={dot}><Icon name="phone" /></span>
            <a href={`tel:${site.phone.replace(/[^\d+]/g, "")}`} className="min-w-0 grow hover:text-gold-lit">
              <strong className="block font-semibold">{site.phone}</strong>
              <span className="block text-base text-white/70">Call or WhatsApp us for instant support</span>
            </a>
            <CopyButton text={site.phone} label="phone number" />
          </li>
        )}
        {site.email && (
          <li className={row}>
            <span className={dot}><Icon name="mail" /></span>
            <a href={`mailto:${site.email}`} className="min-w-0 grow hover:text-gold-lit">
              <strong className="block break-all font-semibold">{site.email}</strong>
              <span className="block text-base text-white/70">Send us an email anytime</span>
            </a>
            <CopyButton text={site.email} label="email address" />
          </li>
        )}
        {site.address && (
          <li className={row}>
            <span className={dot}><Icon name="pin" /></span>
            <p className="min-w-0 grow font-semibold">{site.address}</p>
            <a href={maps} target="_blank" rel="noopener noreferrer" aria-label="Open the address in Google Maps" className="grid size-10 shrink-0 place-items-center rounded-lg text-gold hover:bg-white/10 focus-visible:outline-gold">
              <Icon name="map" />
            </a>
          </li>
        )}
      </ul>
      <div className="mt-6 lg:mt-auto lg:pt-6">
        <WhatsAppButton className="btn-gold max-w-full !px-5 font-semibold" message="Hi Max Vision, I have a question:">Chat With Us on WhatsApp</WhatsAppButton>
      </div>
    </div>
  );
}
