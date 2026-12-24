"use client";

import { unstable_isUnrecognizedActionError as isOldPage, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { savePage } from "@/app/admin/actions";
import AdminIcon from "./AdminIcon";
import { GuardLink, useUI } from "./AdminUI";
import Dropdown from "./Dropdown";
import FieldGrid from "./Fields";
import History from "./History";
import Preview from "./Preview";
import ThemeColors from "./ThemeColors";
import { card, keepKeys, primary, quiet, small, withKeys } from "./ui";

const NONE = {};
const KEPT = "admin:unsaved";

// Typing something and putting it back is not a change. "_k" is only the form's own bookkeeping.
const plain = (data) => JSON.stringify(data, (key, value) => (key === "_k" ? undefined : value));
const differs = (a, b) => a !== b && plain(a) !== plain(b);

// page: an entry of lib/content/schema.js. content: { [section]: data }.
export default function PageEditor({ page, content }) {
  const { notify, ask, unsaved } = useUI();
  const wanted = useSearchParams().get("s");
  const current = page.sections.find((s) => s.key === wanted) || page.sections[0];
  const start = useCallback(() => Object.fromEntries(page.sections.map((s) => [s.key, withKeys(s.fields, content[s.key])])), [page, content]);

  const [saved, setSaved] = useState(start);
  const [drafts, setDrafts] = useState(saved);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [panel, setPanel] = useState(null);
  const form = useRef(null);

  const changed = page.sections.filter((s) => differs(drafts[s.key], saved[s.key]));
  const dirty = changed.length > 0;

  useEffect(() => {
    unsaved.current = dirty;
    const onLeave = (e) => unsaved.current && e.preventDefault();
    window.addEventListener("beforeunload", onLeave);
    return () => window.removeEventListener("beforeunload", onLeave);
  }, [dirty, unsaved]);
  useEffect(() => () => { unsaved.current = false; }, [unsaved]);

  // Puts back what was being edited when save() had to refresh the page.
  useEffect(() => {
    try {
      const kept = JSON.parse(sessionStorage.getItem(KEPT));
      if (kept?.page !== page.key) return;
      sessionStorage.removeItem(KEPT);
      setDrafts((all) => ({ ...all, ...Object.fromEntries(Object.entries(kept.drafts).filter(([key]) => all[key]).map(([key, data]) => [key, { ...all[key], ...data }])) }));
      notify("The admin was just updated, so this page was refreshed. Your changes are still here: press Save changes again.");
    } catch {
      // Nothing usable was kept.
    }
  }, [notify, page.key]);

  const show = (key) => {
    // From far down a long section, start the next one at its top.
    if (form.current?.getBoundingClientRect().top < 0) form.current.scrollIntoView({ block: "start", behavior: "instant" });
    window.history.replaceState(null, "", `?s=${key}`);
  };

  const save = useCallback(async () => {
    if (saving || !changed.length) return;
    const sending = Object.fromEntries(changed.map((s) => [s.key, drafts[s.key]]));
    setSaving(true);
    let result;
    try {
      result = await savePage(page.key, sending);
    } catch (e) {
      // A new version of the site went live while this page was open, and it does not accept saves from the old one.
      if (isOldPage(e)) {
        try {
          sessionStorage.setItem(KEPT, JSON.stringify({ page: page.key, drafts: sending }));
          unsaved.current = false;
          window.location.reload();
          return;
        } catch {
          result = { ok: false, message: "The admin was just updated. Copy your changes, refresh this page, then save again." };
        }
      } else {
        // The first is what proxy.js answers once the sign-in has run out.
        result = { ok: false, message: e?.message?.startsWith("You have been signed out") ? e.message : "Could not reach the server. Your changes are still here, please try again." };
      }
    }
    setSaving(false);
    notify(result.message, !result.ok);
    if (result.ok) {
      const clean = Object.fromEntries(changed.map((s) => [s.key, keepKeys(s.fields, result.saved[s.key], sending[s.key])]));
      setErrors({});
      setSaved((all) => ({ ...all, ...clean }));
      // Anything typed while saving stays as an unsaved change.
      setDrafts((all) => ({ ...all, ...Object.fromEntries(Object.entries(clean).filter(([key]) => all[key] === sending[key])) }));
    } else if (result.errors) {
      const next = Object.fromEntries(Object.entries(result.errors).map(([key, list]) => [key, Object.fromEntries(list.map((e) => [e.path, e.message]))]));
      setErrors(next);
      if (!next[current.key]) show(Object.keys(next)[0]);
      setTimeout(() => form.current?.querySelector("[data-error]")?.scrollIntoView({ block: "center", behavior: "smooth" }), 80);
    }
  }, [changed, current.key, drafts, notify, page.key, saving, unsaved]);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") {
        e.preventDefault();
        save();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [save]);

  async function discard() {
    if (!(await ask({ title: "Undo your changes?", text: "Everything you changed on this page since the last save goes back to how it was.", yes: "Undo changes", no: "Keep editing", risky: true }))) return;
    setDrafts(saved);
    setErrors({});
  }

  const edit = (data) => {
    setDrafts((all) => ({ ...all, [current.key]: data }));
    if (errors[current.key]) setErrors(({ [current.key]: _, ...rest }) => rest);
  };

  return (
    <>
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">{page.label}</h1>
          <p className="mt-1 text-lg text-ink-soft">{page.about}</p>
        </div>
        <button type="button" onClick={() => setPanel("preview")} className={quiet}><AdminIcon name="eye" /> See this on the website</button>
      </header>

      {/* Phones and tablets: stays under the top bar, so another section is always one tap away. */}
      <div className="sticky top-16 z-20 -mx-4 mt-4 flex items-center gap-3 bg-paper/95 px-4 py-2.5 backdrop-blur sm:-mx-6 sm:px-6 lg:hidden">
        <label htmlFor="section" className="shrink-0 font-semibold">Section</label>
        <div className="min-w-0 flex-1">
          <Dropdown
            id="section" value={current.key} onChange={show}
            options={page.sections.map((s) => ({ value: s.key, label: s.label, icon: s.icon, note: errors[s.key] ? "Needs fixing" : changed.includes(s) ? "Not saved yet" : "" }))}
          />
        </div>
      </div>

      <div className="mt-3 grid items-start gap-6 lg:mt-6 lg:grid-cols-[15rem_1fr]">
        <nav aria-label="Sections" className="sticky top-6 hidden max-h-[calc(100svh-8rem)] overflow-y-auto lg:block">
          <ul className="space-y-1">
            {page.sections.map((s) => {
              const hidden = drafts[s.key].show === false;
              return (
                <li key={s.key}>
                  <button type="button" aria-current={s === current ? "true" : undefined} onClick={() => show(s.key)} className="group flex min-h-12 w-full items-center gap-3 rounded-xl px-3 text-left font-medium text-ink-soft transition hover:bg-[#efe5d4] hover:text-ink aria-[current=true]:bg-white aria-[current=true]:font-semibold aria-[current=true]:text-ink aria-[current=true]:shadow-[0_14px_30px_-22px_rgb(90_60_20/0.8)] aria-[current=true]:ring-1 aria-[current=true]:ring-inset aria-[current=true]:ring-[#d9a44c]">
                    <AdminIcon name={s.icon} className="size-5 shrink-0 text-[#a86f1f]" />
                    <span className="min-w-0 flex-1 leading-tight">{s.label}{hidden && <span className="block text-sm font-normal">Hidden</span>}</span>
                    {errors[s.key] ? <span title="Needs fixing" className="size-2.5 shrink-0 rounded-full bg-[#b3261e]" /> : changed.includes(s) && <span title="Not saved yet" className="size-2.5 shrink-0 rounded-full bg-[#b27a1f]" />}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        <section key={current.key} ref={form} aria-label={current.label} className={`${card} enter min-w-0 scroll-mt-36 lg:scroll-mt-6`}>
          <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2 border-b border-line px-4 py-5 sm:px-7">
            <div className="min-w-0 max-w-xl">
              <h2 className="text-2xl font-bold">{current.label}</h2>
              {current.about && <p className="mt-1 text-ink-soft">{current.about}</p>}
              {current.related && <GuardLink href={`/admin/${current.related.page}?s=${current.related.section}`} className="mt-2 inline-block font-semibold text-[#8a5a12] underline decoration-[#d9a44c] underline-offset-4">{current.related.label}</GuardLink>}
            </div>
            <button type="button" onClick={() => setPanel("history")} className={`${small} max-sm:-ml-2.5`}><AdminIcon name="clock" className="size-4.5" /> Earlier versions</button>
          </div>
          <div className="px-4 py-6 sm:px-7 sm:py-7">
            {current.key === "theme" ? (
              <ThemeColors fields={current.fields} data={drafts.theme} onChange={edit} />
            ) : (
              <FieldGrid fields={current.fields} data={drafts[current.key]} errors={errors[current.key] || NONE} onChange={edit} />
            )}
          </div>
        </section>
      </div>

      {dirty && (
        <div className="fixed inset-x-0 bottom-0 z-30 px-3 pb-3 sm:pb-5 lg:pl-68">
          <div className="enter mx-auto flex max-w-2xl flex-wrap items-center justify-between gap-x-3 gap-y-2.5 rounded-2xl bg-[#fff3dc] p-3 sm:pl-5 shadow-[0_24px_50px_-18px_rgb(90_60_20/0.7)] ring-2 ring-inset ring-[#d9a44c]">
            <p className="flex min-w-0 items-center gap-2.5 font-medium max-sm:w-full max-sm:px-1"><span className="size-2.5 shrink-0 rounded-full bg-[#b27a1f]" /><span className="truncate">Not saved: {changed.length === 1 ? changed[0].label : `${changed.length} sections`}</span></p>
            <div className="flex gap-2 max-sm:w-full">
              <button type="button" disabled={saving} onClick={discard} className="min-h-11 max-sm:bg-white rounded-xl px-4 font-semibold text-ink-soft transition hover:bg-white hover:text-ink">Undo</button>
              <button type="button" disabled={saving} onClick={save} className={`${primary} max-sm:flex-1`}><AdminIcon name={saving ? "spinner" : "save"} className={`size-5 ${saving ? "spin" : ""}`} /> {saving ? "Saving" : "Save changes"}</button>
            </div>
          </div>
        </div>
      )}

      {panel === "preview" && <Preview page={page} section={current} dirty={dirty} onClose={() => setPanel(null)} />}
      {panel === "history" && (
        <History
          page={page.key}
          section={current}
          onClose={() => setPanel(null)}
          now={saved[current.key]}
          onPick={(data, kept) => {
            edit(withKeys(current.fields, { ...saved[current.key], ...data }));
            setPanel(null);
            notify(kept ? "Earlier version loaded with the pictures you have now. Check them, then press Save changes." : "Earlier version loaded. Press Save changes to put it on the website.");
          }}
        />
      )}
    </>
  );
}
