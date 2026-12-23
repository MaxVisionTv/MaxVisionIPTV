import AdminIcon from "@/components/admin/AdminIcon";
import { GuardLink } from "@/components/admin/AdminUI";
import SearchButton from "@/components/admin/SearchButton";
import { ago, card, quiet, thumb, tile } from "@/components/admin/ui";
import { getSection, pages } from "@/lib/content/schema";
import { requireAdmin } from "@/lib/server/auth";
import { loadContent } from "@/lib/server/editor";

const quick = [
  { href: "/admin/plans?s=prices", icon: "card", title: "Prices and plans", text: "Change what each plan costs" },
  { href: "/admin/site?s=business", icon: "phone", title: "Phone, WhatsApp, email", text: "Updates everywhere at once" },
  { href: "/admin/home?s=hero", icon: "image", title: "Home page pictures", text: "The big sliding pictures" },
  { href: "/admin/faq?s=questions", icon: "chat", title: "Questions and answers", text: "Add, change or remove" },
];

const lift = "transition duration-300 ease-glide hover:-translate-y-1 hover:shadow-[0_30px_50px_-34px_rgb(90_60_20/0.8)] hover:ring-[#d9a44c]";

export default async function Dashboard() {
  const admin = await requireAdmin();
  const { content, rows } = await loadContent(admin.db);
  const recent = rows.filter((r) => r.updated_by !== "Original site" && getSection(r.page, r.section)).slice(0, 6);
  const { business } = content.site;
  const plans = content.plans.prices.items;
  const stage = content.home.hero.slides[0]?.image;
  const contact = [
    ["chat", "WhatsApp", business.whatsapp && `+${business.whatsapp}`],
    ["phone", "Phone", business.phone],
    ["mail", "Email", business.email],
    ["pin", "Address", business.address],
  ];

  return (
    <>
      <section className="admin-glow enter relative isolate overflow-hidden rounded-3xl ring-1 ring-inset ring-line">
        <div className="grid items-center gap-x-6 px-6 py-9 sm:px-10 sm:py-12 lg:grid-cols-[1.15fr_1fr] xl:px-14">
          <div>
            <h1 className="max-w-xl text-4xl font-bold sm:text-5xl sm:!leading-[1.06] 2xl:text-6xl">What do you want to <span className="gold-text">change today?</span></h1>
            <p className="mt-4 max-w-lg text-lg text-ink-soft">Pick a page, make your change, press Save. The website updates straight away.</p>
            <div className="mt-7 grid w-fit gap-3 sm:flex sm:flex-wrap">
              <SearchButton />
              <a href="/" target="_blank" rel="noopener" className={`${quiet} !min-h-12 !px-5 text-lg`}><AdminIcon name="eye" /> Open the website</a>
            </div>
          </div>
          {stage && <img src={thumb(stage.src, 1100)} alt="" className="stage hidden max-h-80 w-full object-contain lg:block" />}
        </div>
      </section>

      <ul className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {quick.map((q, i) => (
          <li key={q.href} className="enter" style={{ "--i": i + 1 }}>
            <GuardLink href={q.href} className={`${card} ${lift} flex h-full items-center gap-4 p-4`}>
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-linear-to-br from-[#f8d58a] to-[#e3aa45] text-ink shadow-[0_12px_20px_-12px_rgb(168_111_31/0.9)]"><AdminIcon name={q.icon} className="size-6" /></span>
              <span><strong className="block text-lg leading-tight">{q.title}</strong><span className="mt-0.5 block text-[0.9375rem] text-ink-soft">{q.text}</span></span>
            </GuardLink>
          </li>
        ))}
      </ul>

      <div className="mt-10 grid items-start gap-x-8 gap-y-10 xl:grid-cols-[1fr_23rem]">
        <section>
          <h2 className="text-2xl font-bold">Your pages</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {pages.map((p, i) => (
              <li key={p.key} className="enter" style={{ "--i": i + 3 }}>
                <GuardLink href={`/admin/${p.key}`} className={`${card} ${lift} flex h-full items-center gap-4 p-4`}>
                  <span className={`${tile} size-12`}><AdminIcon name={p.icon} className="size-6" /></span>
                  <span className="min-w-0"><strong className="block text-lg leading-tight">{p.label}</strong><span className="block text-[0.9375rem] text-ink-soft">{p.about}</span></span>
                </GuardLink>
              </li>
            ))}
          </ul>
        </section>

        <div className="grid items-start gap-x-5 gap-y-8 md:grid-cols-2 xl:grid-cols-1">
          <section className="md:col-span-2 xl:col-span-1">
            <h2 className="text-2xl font-bold">Prices now</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-1">
              {plans.map((p, i) => (
                <li key={`${p.name}${i}`}>
                  <GuardLink href="/admin/plans?s=prices" className={`${lift} flex h-full items-center justify-between gap-4 rounded-3xl p-5 ring-1 ring-inset ${p.popular ? "sheen bg-linear-to-br from-[#f8d58a] to-[#e3aa45] ring-[#d9a44c]" : "bg-white ring-line"}`}>
                    <span className="min-w-0"><strong className="block text-lg leading-tight">{p.name}</strong>{p.badge && <span className={`mt-1 block text-[0.9375rem] ${p.popular ? "text-ink/80" : "text-ink-soft"}`}>{p.badge}</span>}</span>
                    <span className="shrink-0 text-4xl font-bold tracking-tight tabular-nums">{business.currency}{Number(p.price).toLocaleString("en-US")}</span>
                  </GuardLink>
                </li>
              ))}
            </ul>
          </section>

          <section className={`${card} p-5 sm:p-6`}>
            <h2 className="text-xl font-bold">Contact details</h2>
            <ul className="mt-3 divide-y divide-line">
              {contact.map(([icon, label, value]) => (
                <li key={label}>
                  <GuardLink href="/admin/site?s=business" className="group flex items-center gap-3 py-3">
                    <AdminIcon name={icon} className="size-5 shrink-0 text-[#b27a1f]" />
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm text-ink-soft">{label}</span>
                      <span className={`block font-semibold [overflow-wrap:anywhere] group-hover:underline ${value ? "" : "text-[#b3261e]"}`}>{value || "Not added yet"}</span>
                    </span>
                  </GuardLink>
                </li>
              ))}
            </ul>
          </section>

          <section className={`${card} p-5 sm:p-6`}>
            <h2 className="text-xl font-bold">Last changes</h2>
            {recent.length ? (
              <ol className="relative mt-4 space-y-4 before:absolute before:bottom-3 before:left-[5px] before:top-2 before:w-0.5 before:rounded-full before:bg-line">
                {recent.map((r, i) => (
                  <li key={`${r.page}${r.section}`} className="relative pl-7">
                    <span aria-hidden="true" className={`absolute left-0 top-1.5 size-3 rounded-full ring-4 ring-white ${i ? "bg-[#dcc59b]" : "bg-[#b27a1f]"}`} />
                    <GuardLink href={`/admin/${r.page}?s=${r.section}`} className="group block">
                      <strong className="block font-semibold leading-tight group-hover:underline">{getSection(r.page, r.section).label}</strong>
                      <span className="mt-0.5 block text-[0.9375rem] text-ink-soft">{pages.find((p) => p.key === r.page).label}, {ago(r.updated_at)}</span>
                    </GuardLink>
                  </li>
                ))}
              </ol>
            ) : (
              <p className="mt-2 text-ink-soft">Nothing changed yet. Your edits will be listed here.</p>
            )}
          </section>
        </div>
      </div>
    </>
  );
}
