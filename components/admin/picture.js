const TYPES = ["image/png", "image/jpeg", "image/webp"];
const MAX_UPLOAD = 4 * 1024 * 1024;

function load(url, remote) {
  return new Promise((resolve, reject) => {
    const el = new Image();
    if (remote) el.crossOrigin = "anonymous";
    el.onload = () => resolve(el);
    el.onerror = () => reject(new Error("This picture can't be opened. Try another one."));
    el.src = url;
  });
}

// source: a File from the computer, or a row of the media table.
export async function prepareFile(source) {
  const remote = !(source instanceof File);
  if (!remote) {
    if (!TYPES.includes(source.type)) throw new Error("Please choose a PNG, JPG or WebP picture.");
    if (source.size > 20 * 1024 * 1024) throw new Error("This picture is over 20 MB. Please choose a smaller one.");
  }
  const url = remote ? source.url : URL.createObjectURL(source);
  const el = await load(url, remote);
  if (el.naturalWidth * el.naturalHeight > 80e6) throw new Error("This picture is too large to open. Please choose a smaller one.");
  return { url, el, remote, name: source.name };
}

// Cuts and shrinks the picture in the browser, so uploads are quick and the website stays fast.
export async function renderPicture(picture, field, view) {
  const { naturalWidth: iw, naturalHeight: ih } = picture.el;
  const free = field.crop === false;
  let width = free ? Math.min(iw, field.w, (ih > iw ? field.w : Infinity) * (iw / ih)) : Math.min(field.w, 1 / view.s);
  for (let i = 0; i < 6; i++) {
    const w = Math.max(1, Math.round(width));
    const h = Math.max(1, Math.round(free ? (width * ih) / iw : (width * field.h) / field.w));
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");
    ctx.imageSmoothingQuality = "high";
    if (free) ctx.drawImage(picture.el, 0, 0, w, h);
    else ctx.drawImage(picture.el, view.x * w, view.y * w, iw * view.s * w, ih * view.s * w);
    // Browsers that can't write WebP give a PNG instead, which may need shrinking to fit.
    const blob = await new Promise((done) => canvas.toBlob(done, "image/webp", 0.9));
    if (blob && blob.size <= MAX_UPLOAD) return blob;
    width *= 0.8;
  }
  throw new Error("This picture is too big to upload. Please choose a smaller one.");
}

export async function uploadPicture(blob, name) {
  const form = new FormData();
  form.set("file", blob);
  form.set("name", name);
  let res, json;
  try {
    res = await fetch("/admin/media/upload", { method: "POST", body: form });
    json = await res.json();
  } catch {
    throw new Error("The picture could not be uploaded. Check your internet and try again.");
  }
  if (!res.ok || !json.ok) throw new Error(json.message || "The picture could not be uploaded.");
  return json.media;
}
