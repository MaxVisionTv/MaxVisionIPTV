import "server-only";
import { loadContent } from "./editor";
import { deleteImage } from "./imagekit";

const DAY = 24 * 60 * 60 * 1000;

// Every picture address inside a piece of content.
export function pictures(value, found = new Set()) {
  if (Array.isArray(value)) value.forEach((v) => pictures(v, found));
  else if (value && typeof value === "object") {
    if (typeof value.src === "string") found.add(value.src);
    Object.values(value).forEach((v) => pictures(v, found));
  }
  return found;
}

// Deletes the pictures that a save replaced, plus uploads that never made it onto the website within a day.
// A picture that is still used anywhere on the website always stays.
export async function deleteReplaced(db, replaced) {
  const { rows } = await loadContent(db);
  const used = pictures(rows.map((r) => r.data));
  const { data: media, error } = await db.from("media").select("id, file_id, url, created_by, created_at");
  if (error) throw new Error(error.message);
  const forgotten = (m) => m.created_by !== "Original site" && Date.now() - new Date(m.created_at) > DAY;
  for (const m of media.filter((x) => !used.has(x.url) && (replaced.has(x.url) || forgotten(x)))) {
    try {
      await deleteImage(m.file_id);
      const { error: rowError } = await db.from("media").delete().eq("id", m.id);
      if (rowError) throw new Error(rowError.message);
    } catch (e) {
      console.error("Old picture not deleted:", m.url, e.message);
    }
  }
}
