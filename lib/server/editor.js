import "server-only";
import { mergeRows } from "@/lib/content";

// Current content straight from the database, plus who changed what and when.
export async function loadContent(db) {
  const { data, error } = await db.from("site_content").select("page, section, data, updated_at, updated_by").order("updated_at", { ascending: false });
  if (error) throw new Error(error.message);
  return { content: mergeRows(data), rows: data };
}
