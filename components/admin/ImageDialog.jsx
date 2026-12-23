"use client";

import { useEffect, useRef, useState } from "react";
import { listMedia } from "@/app/admin/actions";
import AdminIcon from "./AdminIcon";
import Dialog from "./Dialog";
import { prepareFile, renderPicture, uploadPicture } from "./picture";
import { primary, quiet, thumb } from "./ui";

// The needed shape, drawn to scale, with its size in words.
export function SizeBadge({ field: f }) {
  const scale = 34 / Math.max(f.w, f.h);
  return (
    <div className="flex items-center gap-3">
      <span aria-hidden="true" className="grid size-11 shrink-0 place-items-center rounded-lg bg-[#fbe7bd]">
        <span className="rounded-[3px] border-2 border-[#8a5a12] bg-white/60" style={{ width: Math.max(8, f.w * scale), height: Math.max(6, f.h * scale) }} />
      </span>
      <p className="leading-snug">
        <strong>{f.ratio}</strong>
        <span className="block text-[0.9375rem] text-ink-soft">{f.crop === false ? `Best around ${f.w} px wide` : `Best size ${f.w} × ${f.h} px`}{f.transparent ? ", see-through PNG" : ""}</span>
      </p>
    </div>
  );
}

function Cropper({ picture, field, view, setView }) {
  const frame = useRef(null);
  const start = useRef(null);
  const ratio = field.w / field.h;
  const { el } = picture;
  const iw = el.naturalWidth, ih = el.naturalHeight;
  // Everything is measured in frame widths, so it doesn't matter how big the frame is on screen.
  const cover = Math.max(1 / iw, 1 / ratio / ih);
  const contain = Math.min(1 / iw, 1 / ratio / ih);
  const min = field.transparent ? contain : cover;

  const limit = (v) => {
    const between = (pos, size, room) => (size >= room ? Math.min(0, Math.max(room - size, pos)) : Math.max(0, Math.min(room - size, pos)));
    return { s: v.s, x: between(v.x, iw * v.s, 1), y: between(v.y, ih * v.s, 1 / ratio) };
  };
  const centred = (s) => ({ s, x: (1 - iw * s) / 2, y: (1 / ratio - ih * s) / 2 });

  useEffect(() => {
    setView(centred(cover));
  }, [picture]);

  if (!view) return null;
  const zoom = (s) => {
    const k = s / view.s;
    setView(limit({ s, x: 0.5 - (0.5 - view.x) * k, y: 0.5 / ratio - (0.5 / ratio - view.y) * k }));
  };
  const sourceWidth = Math.round(1 / view.s);

  return (
    <div>
      <div
        ref={frame}
        tabIndex={0}
        role="group"
        aria-label="Picture position. Drag it, or use the arrow keys."
        className={`${field.transparent ? "checks" : "bg-ink"} relative mx-auto w-full cursor-move touch-none overflow-hidden rounded-2xl ring-2 ring-[#d9a44c]`}
        style={{ aspectRatio: ratio, maxWidth: `calc(46vh * ${ratio})` }}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          start.current = { px: e.clientX, py: e.clientY, x: view.x, y: view.y };
        }}
        onPointerMove={(e) => {
          if (!start.current) return;
          const w = frame.current.clientWidth;
          setView(limit({ s: view.s, x: start.current.x + (e.clientX - start.current.px) / w, y: start.current.y + (e.clientY - start.current.py) / w }));
        }}
        onPointerUp={() => (start.current = null)}
        onPointerCancel={() => (start.current = null)}
        onKeyDown={(e) => {
          const step = { ArrowLeft: [-0.01, 0], ArrowRight: [0.01, 0], ArrowUp: [0, -0.01], ArrowDown: [0, 0.01] }[e.key];
          if (!step) return;
          e.preventDefault();
          setView(limit({ s: view.s, x: view.x + step[0], y: view.y + step[1] }));
        }}
      >
        <img src={picture.url} crossOrigin={picture.remote ? "anonymous" : undefined} alt="" draggable={false} className="absolute max-w-none select-none" style={{ width: `${iw * view.s * 100}%`, left: `${view.x * 100}%`, top: `${view.y * ratio * 100}%` }} />
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-3">
        <label className="flex min-w-52 flex-1 items-center gap-3 font-medium">
          Zoom
          <input type="range" min={min} max={cover * 4} step={cover / 100} value={view.s} onChange={(e) => zoom(Number(e.target.value))} className="h-9 min-w-0 flex-1 accent-[#b27a1f]" />
        </label>
        <button type="button" onClick={() => setView(centred(cover))} className={quiet}>Fill the frame</button>
        {field.transparent && contain < cover * 0.995 && <button type="button" onClick={() => setView(centred(contain))} className={quiet}>Show it all</button>}
      </div>
      {sourceWidth < field.w * 0.6 && <p className="mt-3 flex items-start gap-2 rounded-xl bg-[#fdeccb] px-4 py-3"><AdminIcon name="alert" className="mt-0.5 size-5 shrink-0 text-[#8a5a12]" /> This part of the picture is only {sourceWidth} px wide and may look blurry. {field.w} px is best.</p>}
    </div>
  );
}

const wrongShape = (m, f) => f.crop !== false && Math.abs(m.width / m.height / (f.w / f.h) - 1) > 0.03;

export default function ImageDialog({ field, onPick, onClose }) {
  const [tab, setTab] = useState("upload");
  const [media, setMedia] = useState(null);
  const [query, setQuery] = useState("");
  const [picture, setPicture] = useState(null);
  const [view, setView] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [over, setOver] = useState(false);

  useEffect(() => {
    if (tab !== "library" || media) return;
    listMedia().then((r) => (r.ok ? setMedia(r.media) : setError(r.message)), () => setError("Could not reach the server."));
  }, [tab, media]);

  useEffect(() => () => picture && !picture.remote && URL.revokeObjectURL(picture.url), [picture]);

  async function open(source) {
    setError("");
    setBusy(true);
    try {
      setView(null);
      setPicture(await prepareFile(source));
    } catch (e) {
      setError(e.message);
    }
    setBusy(false);
  }

  function choose(m) {
    if (wrongShape(m, field)) open(m);
    else onPick({ src: m.url, w: m.width, h: m.height });
  }

  async function finish() {
    setBusy(true);
    setError("");
    try {
      const m = await uploadPicture(await renderPicture(picture, field, view), picture.name);
      onPick({ src: m.url, w: m.width, h: m.height });
    } catch (e) {
      setError(e.message);
      setBusy(false);
    }
  }

  const tabButton = (key, label) => (
    <button type="button" aria-pressed={tab === key} onClick={() => { setTab(key); setError(""); }} className="min-h-10 flex-1 rounded-lg font-semibold text-ink-soft transition aria-pressed:bg-white aria-pressed:text-ink aria-pressed:shadow-[0_6px_16px_-10px_rgb(90_60_20/0.8)]">{label}</button>
  );

  return (
    <Dialog
      title={field.label}
      width="48rem"
      onClose={onClose}
      footer={
        picture && (
          <>
            <button type="button" disabled={busy} onClick={() => setPicture(null)} className={quiet}>Pick another</button>
            <button type="button" disabled={busy || (field.crop !== false && !view)} onClick={finish} className={primary}>
              {busy ? <><AdminIcon name="spinner" className="spin size-5" /> Uploading</> : "Use this picture"}
            </button>
          </>
        )
      }
    >
      <div className="space-y-5 p-5 sm:p-6">
        <div className="rounded-2xl bg-white p-4 ring-1 ring-inset ring-line">
          <SizeBadge field={field} />
          <p className="mt-2.5 text-ink-soft">{field.hint} {field.crop === false ? "" : "Any size works: you cut it to the right shape in the next step."}</p>
        </div>
        {error && <p role="alert" className="flex items-start gap-2 rounded-xl bg-[#fbe4e1] px-4 py-3 font-medium text-[#8f1d17]"><AdminIcon name="alert" className="mt-0.5 size-5 shrink-0" />{error}</p>}

        {picture ? (
          field.crop === false ? (
            <img src={picture.url} alt="" className={`${field.transparent ? "checks" : "bg-ink"} mx-auto max-h-[46vh] max-w-full rounded-2xl ring-2 ring-[#d9a44c]`} />
          ) : (
            <Cropper picture={picture} field={field} view={view} setView={setView} />
          )
        ) : (
          <>
            <div className="flex gap-1 rounded-xl bg-[#ece2d1] p-1">
              {tabButton("upload", "Upload new")}
              {tabButton("library", "Already uploaded")}
            </div>
            {tab === "upload" ? (
              <label
                onDragOver={(e) => { e.preventDefault(); setOver(true); }}
                onDragLeave={() => setOver(false)}
                onDrop={(e) => { e.preventDefault(); setOver(false); if (e.dataTransfer.files[0]) open(e.dataTransfer.files[0]); }}
                className={`flex min-h-64 flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed p-6 text-center transition focus-within:border-[#b27a1f] ${over ? "border-[#b27a1f] bg-[#fbe7bd]" : "border-[#dcc59b] bg-white hover:bg-[#fdf5e4]"}`}
              >
                <span className="grid size-14 place-items-center rounded-2xl bg-linear-to-br from-[#e3aa45] to-[#a86f1f] text-white"><AdminIcon name={busy ? "spinner" : "image"} className={`size-7 ${busy ? "spin" : ""}`} /></span>
                <strong className="mt-1 text-lg">Tap to choose a picture</strong>
                <span className="text-ink-soft">or drop it here. PNG, JPG or WebP, up to 20 MB.</span>
                <input type="file" accept="image/png,image/jpeg,image/webp" className="sr-only" onChange={(e) => { const f = e.target.files[0]; e.target.value = ""; if (f) open(f); }} />
              </label>
            ) : (
              <>
                <input type="search" className="input" aria-label="Search pictures" placeholder="Search by file name" value={query} onChange={(e) => setQuery(e.target.value)} />
                {!media && !error && <p className="py-10 text-center text-ink-soft">Loading pictures...</p>}
                <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {media?.filter((m) => m.name.toLowerCase().includes(query.trim().toLowerCase())).map((m) => (
                    <li key={m.id}>
                      <button type="button" disabled={busy} onClick={() => choose(m)} className="w-full overflow-hidden rounded-xl bg-white text-left ring-1 ring-inset ring-line transition hover:ring-2 hover:ring-[#d9a44c]">
                        <img src={thumb(m.url, 320)} alt="" loading="lazy" className="checks aspect-[4/3] w-full object-contain" />
                        <span className="block truncate px-2.5 pt-2 text-sm font-medium">{m.name}</span>
                        <span className={`block px-2.5 pb-2 text-sm ${wrongShape(m, field) ? "text-ink-soft" : "font-semibold text-[#2c6e3f]"}`}>{wrongShape(m, field) ? "Needs cutting" : "Fits"}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </>
        )}
      </div>
    </Dialog>
  );
}
