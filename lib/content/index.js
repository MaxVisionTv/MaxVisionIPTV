import "server-only";
import { cache } from "react";
import { defaults } from "./defaults.js";

export const CONTENT_TAG = "content";

// Kept in memory so a short database outage never brings back the original words.
let lastGood = null;

export function mergeRows(rows) {
  const content = {};
  for (const [page, sections] of Object.entries(defaults)) content[page] = { ...sections };
  for (const { page, section, data } of rows) {
    if (content[page]?.[section]) content[page][section] = { ...defaults[page][section], ...data };
  }
  return content;
}

// All the site's words and pictures: content.<page>.<section>. Cached until an admin saves.
export const getContent = cache(async () => {
  const base = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/+$/, "");
  const key = process.env.NEXT_Publishable_key;
  try {
    if (!base || !key) throw new Error("Supabase keys are missing");
    const res = await fetch(`${base}/rest/v1/site_content?select=page,section,data`, {
      headers: { apikey: key },
      next: { tags: [CONTENT_TAG], revalidate: 600 },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(`Supabase answered ${res.status}`);
    lastGood = mergeRows(await res.json());
    return lastGood;
  } catch (e) {
    console.error("Could not load site content:", e.message);
    return lastGood || mergeRows([]);
  }
});

export async function pageMetadata(page, path) {
  const { [page]: content, site } = await getContent();
  return {
    ...(content.seo.title && { title: content.seo.title }),
    description: content.seo.description || site.seo.description,
    alternates: { canonical: path },
  };
}
