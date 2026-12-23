"use client";

import { useEffect, useState } from "react";
import { getHistory } from "@/app/admin/actions";
import Dialog from "./Dialog";
import { ago, quiet } from "./ui";

// A few words from a version, so people can tell them apart.
function gist(value, out = []) {
  if (out.join(" ").length > 160) return out;
  if (typeof value === "string" && value.includes(" ") && !value.startsWith("http")) out.push(value);
  else if (value && typeof value === "object") Object.values(value).forEach((v) => gist(v, out));
  return out;
}

// Replaced pictures are deleted, so an old version gets the picture that is there now.
function fillPictures(old, now, deleted) {
  if (Array.isArray(old)) return old.map((v, i) => fillPictures(v, now?.[i], deleted));
  if (!old || typeof old !== "object") return old;
  if (typeof old.src === "string" && deleted.has(old.src)) return now?.src ? now : null;
  return Object.fromEntries(Object.entries(old).map(([k, v]) => [k, fillPictures(v, now?.[k], deleted)]));
}

export default function History({ page, section, now, onPick, onClose }) {
  const [result, setResult] = useState(null);

  useEffect(() => {
    getHistory(page, section.key).then(setResult, () => setResult({ ok: false, message: "Could not reach the server." }));
  }, [page, section.key]);

  function pick(data) {
    const deleted = new Set(result.deleted);
    onPick(fillPictures(data, now, deleted), [...deleted].some((src) => JSON.stringify(data).includes(`"${src}"`)));
  }

  return (
    <Dialog side width="30rem" title="Earlier versions" about={`${section.label}. The last 20 versions are kept. Replaced pictures are deleted, so the words come back but the pictures stay as they are now.`} onClose={onClose}>
      <div className="space-y-3 p-5 sm:p-6">
        {!result && <p className="text-ink-soft">Loading...</p>}
        {result && !result.ok && <p role="alert">{result.message}</p>}
        {result?.versions?.length === 0 && <p className="text-ink-soft">No earlier versions yet. One is kept every time you save a change here.</p>}
        {result?.versions?.map((v) => (
          <div key={v.id} className="rounded-2xl bg-white p-4 ring-1 ring-inset ring-line">
            <p className="font-semibold">{new Date(v.saved_at).toLocaleString("en-US", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" })} <span className="font-normal text-ink-soft">({ago(v.saved_at)})</span></p>
            <p className="text-[0.9375rem] text-ink-soft">{v.saved_by}</p>
            <p className="mt-2 line-clamp-3 text-[0.9375rem]">{gist(v.data).join(" / ")}</p>
            <button type="button" onClick={() => pick(v.data)} className={`${quiet} mt-3`}>Use this version</button>
          </div>
        ))}
      </div>
    </Dialog>
  );
}
