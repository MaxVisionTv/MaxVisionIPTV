import { openAsBlob } from "node:fs";
import path from "node:path";
import { defaults } from "../lib/content/defaults.js";
import { cleanSection } from "../lib/content/clean.js";
import { connect } from "./db.mjs";

// Fills the database with the site's original words and pictures.
// Sections that already exist are left alone, so running it again never undoes an admin's changes.
const endpoint = process.env.NEXT_PUBLIC_IMAGEKIT_URL_ENDPOINT?.replace(/\/+$/, "");
const key = process.env.IMAGEKIT_PRIVATE_KEY;
if (!endpoint || !key) throw new Error("ImageKit keys are missing from .env");

async function upload(src) {
  const rel = src.replace(/^\/(images\/)?/, "");
  const folder = path.posix.join("/maxvision", path.posix.dirname(rel));
  const form = new FormData();
  form.set("file", await openAsBlob(path.join("public", src)), path.posix.basename(rel));
  form.set("fileName", path.posix.basename(rel));
  form.set("folder", folder);
  form.set("useUniqueFileName", "false");
  const res = await fetch("https://upload.imagekit.io/api/v1/files/upload", {
    method: "POST",
    headers: { Authorization: `Basic ${Buffer.from(`${key}:`).toString("base64")}` },
    body: form,
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(`${src}: ${res.status} ${json.message || ""}`);
  return { file_id: json.fileId, url: json.url.split("?")[0], name: json.name, width: json.width, height: json.height, bytes: json.size };
}

function collect(value, found) {
  if (Array.isArray(value)) value.forEach((v) => collect(v, found));
  else if (value && typeof value === "object") {
    if (typeof value.src === "string" && value.w) found.add(value.src);
    else Object.values(value).forEach((v) => collect(v, found));
  }
  return found;
}

function swap(value, urls) {
  if (Array.isArray(value)) return value.map((v) => swap(v, urls));
  if (!value || typeof value !== "object") return value;
  if (typeof value.src === "string" && value.w) return { ...value, src: urls.get(value.src) || value.src };
  return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, swap(v, urls)]));
}

const db = await connect();
try {
  const existing = (await db.query("select url from public.media")).rows.map((r) => r.url);
  const urls = new Map();
  const todo = [];
  for (const src of collect(defaults, new Set())) {
    const url = existing.find((u) => u === `${endpoint}/maxvision/${src.replace(/^\/(images\/)?/, "")}`);
    if (url) urls.set(src, url);
    else todo.push(src);
  }

  await Promise.all(
    Array.from({ length: 6 }, async () => {
      for (let src = todo.pop(); src; src = todo.pop()) {
        const m = await upload(src);
        urls.set(src, m.url);
        await db.query(
          "insert into public.media (file_id, url, name, width, height, bytes, created_by) values ($1,$2,$3,$4,$5,$6,'Original site') on conflict do nothing",
          [m.file_id, m.url, m.name, m.width, m.height, m.bytes],
        );
        console.log("Picture:", src);
      }
    }),
  );

  let added = 0;
  for (const [page, sections] of Object.entries(defaults)) {
    for (const [section, raw] of Object.entries(sections)) {
      const { data, errors } = cleanSection(page, section, swap(raw, urls), endpoint);
      if (errors.length) throw new Error(`${page}.${section}: ${JSON.stringify(errors[0])}`);
      const r = await db.query("insert into public.site_content (page, section, data, updated_by) values ($1,$2,$3,'Original site') on conflict do nothing", [page, section, data]);
      added += r.rowCount;
    }
  }
  console.log(`Sections added: ${added}. Pictures ready: ${urls.size}.`);
} catch (e) {
  console.error("Failed:", e.message);
  process.exitCode = 1;
} finally {
  await db.end();
}
