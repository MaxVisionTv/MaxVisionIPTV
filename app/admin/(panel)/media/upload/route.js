import { getAdmin } from "@/lib/server/auth";
import { deleteImage, imageType, uploadImage } from "@/lib/server/imagekit";

const MAX_BYTES = 4 * 1024 * 1024;
const fail = (status, message) => Response.json({ ok: false, message }, { status });

export async function POST(request) {
  const origin = request.headers.get("origin");
  let sameSite = false;
  try {
    sameSite = new URL(origin).host === request.headers.get("host");
  } catch {
    // A missing or broken Origin header is refused below.
  }
  if (!sameSite) return fail(403, "This upload did not come from the admin.");

  const admin = await getAdmin();
  if (!admin) return fail(401, "You have been signed out. Please sign in again.");
  if (!(Number(request.headers.get("content-length")) <= MAX_BYTES + 20000)) return fail(413, "This picture is too big.");

  let file;
  try {
    const form = await request.formData();
    file = { blob: form.get("file"), name: String(form.get("name") || "") };
    if (!(file.blob instanceof Blob)) throw new Error("No file");
  } catch {
    return fail(400, "No picture arrived. Please try again.");
  }
  if (file.blob.size > MAX_BYTES) return fail(413, "This picture is too big.");

  const bytes = new Uint8Array(await file.blob.arrayBuffer());
  const type = imageType(bytes);
  if (!type) return fail(415, "Only PNG, JPG and WebP pictures can be used.");
  const base = file.name.replace(/\.[^.]*$/, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 50) || "picture";

  let uploaded;
  try {
    uploaded = await uploadImage(bytes, `${base}.${type}`);
    const { data, error } = await admin.db.from("media").insert({ ...uploaded, created_by: admin.email }).select("id, url, name, width, height, bytes, created_at").single();
    if (error) throw new Error(error.message);
    return Response.json({ ok: true, media: data });
  } catch (e) {
    console.error("Upload failed:", e.message);
    if (uploaded) await deleteImage(uploaded.file_id).catch(() => {});
    return fail(502, "The picture could not be uploaded. Please try again.");
  }
}
