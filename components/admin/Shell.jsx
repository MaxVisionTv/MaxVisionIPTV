"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { logout } from "@/app/admin/actions";
import AdminIcon from "./AdminIcon";
import { GuardLink, leaveQuestion, useUI } from "./AdminUI";
import Search from "./Search";

// On a computer the links get a little shorter on a low screen, so the whole menu fits without scrolling.
function NavLink({ href, icon, label, pathname, onNavigate }) {
  return (
    <GuardLink
      href={href}
      onNavigate={onNavigate}
      aria-current={pathname === href ? "page" : undefined}
      className="group flex min-h-11 items-center gap-3 rounded-xl px-3 font-medium leading-tight lg:min-h-[clamp(2.125rem,calc((100svh-21.5rem)/10),2.75rem)] text-ink-soft transition hover:bg-[#f9ecd4] hover:text-ink aria-[current=page]:bg-linear-to-r aria-[current=page]:from-[#e3aa45] aria-[current=page]:to-[#f8d58a] aria-[current=page]:font-semibold aria-[current=page]:text-ink aria-[current=page]:shadow-[0_12px_30px_-14px_rgb(227_170_69/0.9)]"
    >
      <AdminIcon name={icon} className="size-5 shrink-0 text-[#b27a1f] group-aria-[current=page]:text-ink" />
      {label}
    </GuardLink>
  );
}

export default function Shell({ email, logo, pages, children }) {
  const pathname = usePathname();
  const { unsaved, ask } = useUI();
  const [open, setOpen] = useState(false);
  const [searching, setSearching] = useState(false);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearching(true);
      }
      if (e.key === "Escape") setOpen(false);
    };
    const onSearch = () => setSearching(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("admin:search", onSearch);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("admin:search", onSearch);
    };
  }, []);

  const close = () => setOpen(false);
  const group = (title, items) => (
    <div className="mt-5 lg:mt-3">
      <p className="px-3 pb-1.5 text-sm font-medium text-ink-soft">{title}</p>
      <ul className="space-y-0.5 lg:space-y-0">
        {items.map((i) => <li key={i.href}><NavLink {...i} pathname={pathname} onNavigate={close} /></li>)}
      </ul>
    </div>
  );
  const pageLink = (p) => ({ href: `/admin/${p.key}`, icon: p.icon, label: p.label });

  return (
    <div className="lg:pl-68">
      <div className="sticky top-0 z-30 flex h-16 items-center justify-between gap-3 border-b border-line bg-white px-4 lg:hidden">
        <img src={logo} alt="Max Vision admin" className="h-auto w-full min-w-0 max-w-52" />
        <div className="flex shrink-0 gap-2">
          <button type="button" aria-label="Search" onClick={() => setSearching(true)} className="grid size-11 place-items-center rounded-xl bg-[#f9ecd4]"><AdminIcon name="search" /></button>
          <button type="button" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(true)} className="grid size-11 place-items-center rounded-xl bg-[#f9ecd4]"><AdminIcon name="menu" className="size-6" /></button>
        </div>
      </div>

      {open && <div aria-hidden="true" onClick={close} className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden" />}
      <aside className={`fixed inset-y-0 left-0 z-40 flex w-68 max-w-[86vw] flex-col overflow-hidden bg-white transition-[translate,visibility] duration-300 ease-glide lg:visible lg:translate-x-0 ${open ? "translate-x-0" : "invisible -translate-x-full"}`}>
        <span aria-hidden="true" className="pointer-events-none absolute -left-24 -top-24 size-72 rounded-full bg-gold-lit/40 blur-3xl" />
        <span aria-hidden="true" className="absolute inset-y-0 right-0 w-px bg-line" />
        <div className="relative flex h-20 shrink-0 items-center lg:h-16 justify-between gap-3 px-5">
          <img src={logo} alt="Max Vision admin" className="h-auto w-full min-w-0 max-w-52" />
          <button type="button" aria-label="Close menu" onClick={close} className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#f9ecd4] lg:hidden"><AdminIcon name="close" /></button>
        </div>
        <div className="relative px-3">
          <button type="button" onClick={() => { close(); setSearching(true); }} className="flex min-h-11 w-full items-center gap-3 rounded-xl bg-[#fffdf9] px-3 text-ink-soft ring-1 ring-inset ring-line transition hover:text-ink hover:ring-[#b27a1f]">
            <AdminIcon name="search" className="size-5 shrink-0 text-[#b27a1f]" /> Find anything
            <kbd className="ml-auto hidden rounded-md lg:block bg-[#f9ecd4] px-1.5 py-0.5 font-sans text-xs">Ctrl K</kbd>
          </button>
        </div>
        <nav aria-label="Admin" className="relative min-h-0 flex-1 overflow-y-auto px-3 pb-4 lg:pb-2">
          <ul className="mt-4 lg:mt-2"><li><NavLink href="/admin" icon="grid" label="Dashboard" pathname={pathname} onNavigate={close} /></li></ul>
          {group("Website pages", pages.filter((p) => p.key !== "site").map(pageLink))}
          {group("Everywhere", pages.filter((p) => p.key === "site").map(pageLink))}
        </nav>
        <div className="relative shrink-0 border-t border-line p-3">
          <GuardLink href="/admin/account" onNavigate={close} className="flex items-center gap-3 rounded-xl px-2 py-2 transition hover:bg-[#f9ecd4]">
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-linear-to-br from-[#e3aa45] to-[#a86f1f] font-bold uppercase text-ink">{email[0]}</span>
            <span className="min-w-0">
              <span className="block truncate text-[0.9375rem]">{email}</span>
              <span className="block text-sm text-ink-soft">Change password</span>
            </span>
          </GuardLink>
          <div className="mt-2 grid grid-cols-2 gap-2">
            <a href="/" target="_blank" rel="noopener" className="flex min-h-10 items-center justify-center gap-2 rounded-xl text-[0.9375rem] font-medium ring-1 ring-inset ring-line transition hover:ring-[#b27a1f]"><AdminIcon name="eye" className="size-4.5" /> Website</a>
            <button type="button" onClick={async () => { if (!unsaved.current || (await ask(leaveQuestion))) { unsaved.current = false; logout(); } }} className="flex min-h-10 items-center justify-center gap-2 rounded-xl text-[0.9375rem] font-medium ring-1 ring-inset ring-line transition hover:ring-[#b27a1f]"><AdminIcon name="power" className="size-4.5" /> Sign out</button>
          </div>
        </div>
      </aside>

      <main className="mx-auto w-full max-w-[100rem] px-4 pb-32 pt-6 sm:px-6 lg:px-8 lg:pt-9">{children}</main>
      {searching && <Search onClose={() => setSearching(false)} />}
    </div>
  );
}
