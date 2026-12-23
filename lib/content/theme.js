import shades from "./shades.json" with { type: "json" };

// The website's colours. The admin picks up to three, and every shade in shades.json is worked out from them.
// theme-plugin.cjs makes those shades changeable in the finished CSS. Nothing picked means the original colours.
export const ORIGINAL = { accent: "#e3aa45", background: "#fdf9f3", dark: "#17120f" };

export const safeColor = (v) => (/^#[0-9a-f]{6}$/i.test(v) ? v.toLowerCase() : "");

const clamp = (n, min, max) => Math.min(max, Math.max(min, n));
const toLinear = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const toGamma = (c) => (c <= 0.0031308 ? c * 12.92 : 1.055 * c ** (1 / 2.4) - 0.055);

// OKLCH: l is how light it looks (0 to 1), c how strong the colour is, h which colour it is.
export function toLch(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => toLinear(parseInt(hex.slice(i, i + 2), 16) / 255));
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  const a = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const y = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  return { l: 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, c: Math.hypot(a, y), h: Math.atan2(y, a) };
}

function toRgb({ l, c, h }) {
  const a = c * Math.cos(h), b = c * Math.sin(h);
  const L = (l + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const M = (l - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const S = (l - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [4.0767416621 * L - 3.3077115913 * M + 0.2309699292 * S, -1.2684380046 * L + 2.6097574011 * M - 0.3413193965 * S, -0.0041960863 * L - 0.7034186147 * M + 1.707614701 * S];
}

// Screens can't show every colour, so a too strong one is softened until it fits.
export function toHex(lch) {
  let { l, c, h } = lch;
  let rgb = toRgb({ l, c, h });
  while (c > 0 && rgb.some((v) => v < -0.0005 || v > 1.0005)) {
    c = Math.max(0, c - 0.004);
    rgb = toRgb({ l, c, h });
  }
  return `#${rgb.map((v) => Math.round(clamp(toGamma(clamp(v, 0, 1)), 0, 1) * 255).toString(16).padStart(2, "0")).join("")}`;
}

const GREY = 0.004;

// Shades keep their own lightness as far as possible, so text stays as readable as in the original design.
const recolor = {
  accent(shade, from, to) {
    const move = clamp(to.l, 0.68, 0.86) - from.l;
    const middle = shade.l > 0.66 && shade.l < 0.84;
    const l = middle ? shade.l + move : shade.l >= 0.84 ? shade.l : shade.l + Math.min(0, move) * 0.5;
    return { l, c: shade.c * clamp(to.c / from.c, 0, 1.6), h: to.c < GREY ? shade.h : shade.h + to.h - from.h };
  },
  background(shade, from, to) {
    return { l: clamp(shade.l + clamp(to.l, 0.94, 1) - from.l, 0.92, 1), c: Math.max(0, shade.c + clamp(to.c, 0, 0.05) - from.c), h: to.c < GREY ? shade.h : to.h };
  },
  dark(shade, from, to) {
    const move = shade.l < 0.4 ? clamp(to.l, 0.12, 0.32) - from.l : 0;
    return { l: clamp(shade.l + move, 0.08, Math.max(0.42, shade.l)), c: clamp(shade.c + (to.c - from.c) * 0.8, 0, 0.13), h: to.c < GREY ? shade.h : to.h };
  },
};

// { "a86f1f": "#1f6fa8", ... } for the colours that were changed. "all" also lists the ones that were not.
export function themeShades(theme, all = false) {
  const out = {};
  for (const [family, list] of Object.entries(shades)) {
    const picked = safeColor(theme?.[family] || "");
    const changed = picked && picked !== ORIGINAL[family];
    if (!changed && !all) continue;
    const from = toLch(ORIGINAL[family]), to = changed && toLch(picked);
    for (const hex of list) out[hex] = changed ? toHex(recolor[family](toLch(`#${hex}`), from, to)) : `#${hex}`;
  }
  return out;
}

export function themeCss(theme, all = false) {
  const vars = Object.entries(themeShades(theme, all)).map(([hex, color]) => `--t-${hex}:${color}`);
  return vars.length ? `${all ? ":root:root" : ":root"}{${vars.join(";")}}` : "";
}
