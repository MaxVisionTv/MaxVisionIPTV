import "server-only";

const headers = () => ({ Authorization: `Basic ${Buffer.from(`${process.env.IMAGEKIT_PRIVATE_KEY}:`).toString("base64")}` });

export const imageEndpoint = () => process.env.NEXT_PUBLIC_IMAGEKIT_URL_ENDPOINT?.replace(/\/+$/, "");

// Reads the first bytes: a file's name and declared type can lie.
export function imageType(bytes) {
  const ascii = (from, to) => String.fromCharCode(...bytes.slice(from, to));
  if (bytes[0] === 0x89 && ascii(1, 4) === "PNG") return "png";
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return "jpg";
  if (ascii(0, 4) === "RIFF" && ascii(8, 12) === "WEBP") return "webp";
  return null;
}

export async function uploadImage(bytes, name) {
  const form = new FormData();
  form.set("file", new Blob([bytes]), name);
  form.set("fileName", name);
  form.set("folder", "/maxvision/uploads");
  form.set("useUniqueFileName", "true");
  const res = await fetch("https://upload.imagekit.io/api/v1/files/upload", { method: "POST", headers: headers(), body: form, signal: AbortSignal.timeout(45000) });
  if (!res.ok) throw new Error(`ImageKit answered ${res.status}`);
  const file = await res.json();
  return { file_id: file.fileId, url: file.url.split("?")[0], name: file.name, width: file.width, height: file.height, bytes: file.size };
}

export async function deleteImage(fileId) {
  const res = await fetch(`https://api.imagekit.io/v1/files/${encodeURIComponent(fileId)}`, { method: "DELETE", headers: headers(), signal: AbortSignal.timeout(15000) });
  if (!res.ok && res.status !== 404) throw new Error(`ImageKit answered ${res.status}`);
}
