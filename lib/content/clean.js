import { iconNames } from "./icons.js";
import { getSection } from "./schema.js";
import { ORIGINAL, safeColor } from "./theme.js";

const LOCAL_IMAGE = /^\/(images\/)?[\w./-]+\.(png|jpe?g|webp|avif)$/i;
const CONTROL = /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g;

const oneLine = (v, max) => String(v ?? "").replace(CONTROL, "").replace(/\s+/g, " ").trim().slice(0, max);
const multiLine = (v, max) => String(v ?? "").replace(CONTROL, "").replace(/\r\n?/g, "\n").trim().slice(0, max);
const slug = (v) => oneLine(v, 60).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

function safeUrl(v) {
  const url = oneLine(v, 500);
  try {
    return new URL(url).protocol === "https:" ? url : "";
  } catch {
    return "";
  }
}

export function imageHost(endpoint) {
  return endpoint ? `${endpoint.replace(/\/+$/, "")}/` : null;
}

export function isSafeImage(src, endpoint) {
  if (typeof src !== "string" || src.length > 600 || src.includes("..")) return false;
  const host = imageHost(endpoint);
  return LOCAL_IMAGE.test(src) || Boolean(host && src.startsWith(host) && !/[\s"'<>\\?#]/.test(src));
}

// Problems the admin has to fix are collected with the path to the field; anything else is tidied quietly.
function cleanField(f, value, ctx, path) {
  const problem = (msg) => ctx.errors.push({ path, message: msg });
  switch (f.type) {
    case "text": {
      const v = oneLine(value, f.max);
      if (!v && !f.optional) problem("Please fill this in.");
      return v;
    }
    case "textarea": {
      const v = multiLine(value, f.max);
      if (!v && !f.optional && !/message$/i.test(f.name)) problem("Please fill this in.");
      return v;
    }
    case "heading": {
      const v = { before: oneLine(value?.before, 80), gold: oneLine(value?.gold, 60), after: oneLine(value?.after, 60) };
      if (!v.before && !v.gold && !v.after) problem("Please write a heading.");
      return v;
    }
    case "digits": {
      const v = String(value ?? "").replace(/\D/g, "").replace(/^00/, "").slice(0, 15);
      if (v.length < 8) problem("Write the full number with the country code.");
      return v;
    }
    case "email": {
      const v = oneLine(value, 120);
      if (v && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) problem("This email address doesn't look right.");
      return v;
    }
    case "url": {
      const v = safeUrl(value);
      if (oneLine(value, 500) && !v) problem("Paste the full address, starting with https://");
      return v;
    }
    case "link": {
      const raw = oneLine(value, 500);
      if (/^\/(?![/\\])[\w\-/#?=&%.]*$/.test(raw)) return raw;
      const v = safeUrl(raw);
      if (!v) problem("Pick a page, or paste a full address starting with https://");
      return v;
    }
    // Empty means the original colour.
    case "color": {
      const v = safeColor(value);
      return v === ORIGINAL[f.name] ? "" : v;
    }
    case "toggle":
      return value === true;
    case "number": {
      const n = Number(value);
      if (value === "" || value === null || !Number.isFinite(n) || n < f.min || n > f.max) {
        problem(`Write a number from ${f.min} to ${f.max.toLocaleString("en-US")}.`);
        return 0;
      }
      return Math.round(n * 100) / 100;
    }
    case "icon":
      return iconNames.includes(value) ? value : iconNames[0];
    case "choice": {
      const options = (ctx.data?.[f.from] || []).map((o) => oneLine(o?.name, 30));
      if (options.includes(value)) return value;
      problem("Pick one from the list.");
      return "";
    }
    case "image": {
      if (!value?.src) {
        if (!f.optional) problem("Please add a picture.");
        return null;
      }
      const w = Math.round(Number(value.w)), h = Math.round(Number(value.h));
      if (!isSafeImage(value.src, ctx.imageEndpoint) || !(w > 0 && w < 20000) || !(h > 0 && h < 20000)) {
        problem("This picture can't be used. Please upload it again.");
        return null;
      }
      if (ctx.stored && !value.src.startsWith("/") && !ctx.stored.has(value.src)) {
        problem("This picture has been deleted. Please add another one.");
        return null;
      }
      return { src: value.src, w, h, alt: oneLine(value.alt, 200) };
    }
    case "strings": {
      const items = (Array.isArray(value) ? value : []).map((v) => (f.long ? multiLine(v, f.max) : oneLine(v, f.max))).filter(Boolean).slice(0, f.limit);
      if (items.length < (f.min ?? 1)) problem(`Add at least one ${f.item || "line"}.`);
      return items;
    }
    case "order": {
      const seen = new Set();
      const order = (Array.isArray(value) ? value : [])
        .filter((o) => Object.hasOwn(f.options, o?.id) && !seen.has(o.id) && seen.add(o.id))
        .map((o) => ({ id: o.id, show: o.show !== false }));
      for (const id of Object.keys(f.options)) if (!seen.has(id)) order.push({ id, show: true });
      return order;
    }
    case "list": {
      const items = (Array.isArray(value) ? value : []).slice(0, f.limit);
      if (items.length < f.min) problem(f.min === 1 ? `Add at least one ${f.item}.` : `Add at least ${f.min}.`);
      const taken = new Set();
      return items.map((item, i) => {
        const out = cleanFields(f.fields, item, ctx, [...path, i]);
        const idField = f.fields.find((x) => x.type === "id");
        if (idField) {
          const base = slug(item?.[idField.name]) || slug(out[idField.from]) || f.item;
          let id = base;
          for (let n = 2; taken.has(id); n++) id = `${base}-${n}`;
          taken.add(id);
          out[idField.name] = id;
        }
        return out;
      });
    }
    default:
      return undefined;
  }
}

function cleanFields(fields, data, ctx, path) {
  const out = {};
  for (const f of fields) if (f.type !== "id") out[f.name] = cleanField(f, data?.[f.name], ctx, [...path, f.name]);
  return out;
}

// Keeps only what the schema knows, in the shape it expects. stored: addresses of the uploads that exist, when they should be checked.
export function cleanSection(page, section, data, imageEndpoint, stored) {
  const schema = getSection(page, section);
  if (!schema) return { data: null, errors: [{ path: [], message: "Unknown section." }] };
  const ctx = { errors: [], imageEndpoint, stored, data };
  return { data: cleanFields(schema.fields, data, ctx, []), errors: ctx.errors };
}
