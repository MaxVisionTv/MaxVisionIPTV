export const card = "rounded-3xl bg-white shadow-[0_24px_50px_-40px_rgb(90_60_20/0.55)] ring-1 ring-inset ring-line";
const button = "inline-flex min-h-11 items-center justify-center gap-2 whitespace-nowrap rounded-xl px-4 font-semibold transition active:scale-[0.97] disabled:opacity-50";
export const primary = `${button} bg-linear-to-r from-[#e3aa45] to-[#f8d58a] text-ink shadow-[0_12px_24px_-14px_rgb(168_111_31/0.9)] hover:brightness-105`;
export const dark = `${button} bg-ink text-white hover:bg-[#33261f]`;
export const quiet = `${button} bg-white ring-1 ring-inset ring-line hover:ring-[#b27a1f]`;
export const danger = `${button} bg-[#b3261e] text-white hover:bg-[#8f1d17]`;
export const small = "inline-flex min-h-9 items-center gap-1.5 rounded-lg px-2.5 text-[0.9375rem] font-semibold text-ink-soft transition hover:bg-[#f9ecd4] hover:text-ink";
export const tile = "grid shrink-0 place-items-center rounded-xl bg-[#fbe7bd] text-[#8a5a12]";

const fresh = () => Math.random().toString(36).slice(2, 10);

// List items carry a private "_k" while they are being edited, so moving one never mixes up its form.
// The server drops it when saving.
export function withKeys(fields, data) {
  const out = { ...data };
  for (const f of fields) if (f.type === "list") out[f.name] = (data?.[f.name] || []).map((item) => ({ ...withKeys(f.fields, item), _k: fresh() }));
  return out;
}

// Puts the keys of the form back on what the server returned.
export function keepKeys(fields, saved, form) {
  const out = { ...saved };
  for (const f of fields) {
    if (f.type !== "list") continue;
    const before = form?.[f.name] || [];
    out[f.name] = saved[f.name].map((item, i) => ({ ...keepKeys(f.fields, item, before[i]), _k: before[i]?._k || fresh() }));
  }
  return out;
}

export function emptyItem(fields) {
  const out = { _k: fresh() };
  for (const f of fields) {
    if (f.type === "id") continue;
    out[f.name] =
      f.type === "toggle" ? f.name === "show" : f.type === "strings" ? [""] : f.type === "image" ? null : f.type === "number" ? "" : f.type === "icon" ? "check"
      : f.type === "heading" ? { before: "", gold: "", after: "" } : f.type === "list" ? Array.from({ length: f.min }, () => emptyItem(f.fields)) : "";
  }
  return out;
}

export function copyItem(fields, item) {
  const out = withKeys(fields, structuredClone(item));
  delete out.id;
  return { ...out, _k: fresh() };
}

export function move(list, from, to) {
  const next = [...list];
  next.splice(to, 0, next.splice(from, 1)[0]);
  return next;
}

export function ago(date) {
  const minutes = Math.round((Date.now() - new Date(date).getTime()) / 60000);
  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes} min ago`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `${hours} hour${hours === 1 ? "" : "s"} ago`;
  const days = Math.round(hours / 24);
  if (days < 30) return `${days} day${days === 1 ? "" : "s"} ago`;
  return new Date(date).toLocaleDateString("en-US", { day: "numeric", month: "short", year: "numeric" });
}

export const thumb = (src, width = 240) => (src.startsWith("https://ik.imagekit.io/") ? `${src}?tr=w-${width}` : src);
