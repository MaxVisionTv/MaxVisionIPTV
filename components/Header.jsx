"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav, site } from "@/lib/site";
import Icon from "./Icon";
import ThemeToggle from "./ThemeToggle";
import Logo from "./Logo";
import WhatsAppButton from "./WhatsAppButton";

const navIcons = { "/": "home", "/services": "tv", "/plans": "card", "/installation": "tool", "/faq": "chat", "/contact": "headset" };

export default function Header() {
  const pathname = usePathname();
  const [openOn, setOpenOn] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const closeRef = useRef(null);
  const open = openOn === pathname; // closes by itself after navigation
  const isCurrent = (href) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // While the sidebar is open, the page behind it stays still and focus moves into it.
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40" onKeyDown={(e) => e.key === "Escape" && setOpenOn(null)}>
      <div className="relative z-10">
        <div className="mx-auto flex h-20 w-full max-w-site items-center px-3 sm:px-5 lg:px-8">
          {/* Floating glass bar: it lifts off the page once you scroll. */}
          <div
            className={`relative flex h-16 w-full items-center justify-between gap-4 overflow-hidden rounded-full pl-5 pr-2 ring-1 ring-inset backdrop-blur-xl transition-[background-color,box-shadow] duration-500 ${
              scrolled ? "bg-[#fffdf8] shadow-[0_18px_40px_-18px_rgb(60_35_10/0.6)] ring-[#e2cba0]" : "bg-[#fffdf8] shadow-[0_12px_30px_-18px_rgb(60_35_10/0.5)] ring-[#eadbc4]"
            }`}
          >
            <Logo className="h-[clamp(1.25rem,5.6vw,1.75rem)] lg:h-7 xl:h-8" />
            <nav aria-label="Main" className="hidden items-center gap-1 whitespace-nowrap lg:flex">
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isCurrent(item.href) ? "page" : undefined}
                  className="rounded-full px-3.5 py-2 text-base font-medium text-ink-soft transition-[background-color,color,box-shadow] duration-300 hover:bg-[#f9ecd4] hover:text-ink aria-[current=page]:bg-ink aria-[current=page]:text-gold-lit aria-[current=page]:shadow-[0_8px_20px_-10px_rgb(14_15_18/0.8)]"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <div className="flex items-center gap-2 sm:gap-3">
            <ThemeToggle />
            <WhatsAppButton className="hidden xl:inline-flex btn-gold !min-h-12 !px-6 font-semibold" message="Hi Max Vision, I'd like to start a free trial.">Start Free Trial</WhatsAppButton>
            <button
              type="button"
              aria-label="Open menu"
              className="grid size-12 shrink-0 cursor-pointer place-items-center rounded-xl bg-[#fbf1dd] text-ink ring-1 ring-inset ring-[#e2cba0] transition active:scale-95 lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpenOn(pathname)}
            >
              <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </button>
            </div>
            <span aria-hidden="true" className="scroll-progress pointer-events-none absolute inset-x-8 bottom-0 h-0.5 origin-left scale-x-0 bg-linear-to-r from-[#a86f1f] via-gold-lit to-gold" />
          </div>
        </div>
      </div>

      {open && (
        <div className="lg:hidden">
          <div aria-hidden="true" onClick={() => setOpenOn(null)} className="drawer-fade fixed inset-0 z-20 bg-ink/50 backdrop-blur-sm" />
          <aside id="mobile-menu" role="dialog" aria-modal="true" aria-label="Menu" className="drawer-in fixed inset-y-0 right-0 z-30 flex w-[86%] max-w-sm flex-col overflow-y-auto bg-paper shadow-[-30px_0_60px_-30px_rgb(14_15_18/0.6)]">
            <span aria-hidden="true" className="h-1 shrink-0 bg-linear-to-r from-[#a86f1f] via-gold-lit to-gold" />
            <div className="flex h-20 shrink-0 items-center justify-between pl-6 pr-4">
              <Logo className="h-6" />
              <button ref={closeRef} type="button" aria-label="Close menu" onClick={() => setOpenOn(null)} className="grid size-12 cursor-pointer place-items-center rounded-xl bg-white ring-1 ring-inset ring-[#d9c8a8]">
                <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>
            <nav aria-label="Main" className="px-4 pt-2">
              <ul>
                {nav.map((item, i) => (
                  <li key={item.href} className="fade-up" style={{ "--i": i + 1 }}>
                    <Link
                      href={item.href}
                      onClick={() => setOpenOn(null)}
                      aria-current={isCurrent(item.href) ? "page" : undefined}
                      className="group flex min-h-14 items-center gap-4 rounded-2xl px-3 text-xl font-medium hover:bg-[#f9ecd4] aria-[current=page]:bg-ink aria-[current=page]:text-gold-lit"
                    >
                      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#fbe7bd] text-[#a86f1f] group-aria-[current=page]:bg-white/10 group-aria-[current=page]:text-gold-lit">
                        <Icon name={navIcons[item.href]} className="size-5" />
                      </span>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="mt-auto space-y-4 p-6">
              {(site.phone || site.email) && (
                <ul className="space-y-2 border-t border-[#eadbc4] pt-5 text-lg text-ink-soft">
                  {site.phone && <li><a href={`tel:${site.phone.replace(/[^\d+]/g, "")}`} className="flex items-center gap-3"><Icon name="phone" className="size-5 shrink-0 text-[#b27a1f]" />{site.phone}</a></li>}
                  {site.email && <li><a href={`mailto:${site.email}`} className="flex items-center gap-3 break-all"><Icon name="mail" className="size-5 shrink-0 text-[#b27a1f]" />{site.email}</a></li>}
                </ul>
              )}
              <WhatsAppButton className="btn-main w-full font-semibold" message="Hi Max Vision, I'd like to start a free trial.">Start Free Trial</WhatsAppButton>
            </div>
          </aside>
        </div>
      )}
    </header>
  );
}
