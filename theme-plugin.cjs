// Runs on the finished CSS (see postcss.config.mjs). Each colour listed in lib/content/shades.json becomes
// var(--t-<colour>, <colour>), so the colours picked in the admin can replace it. Without a pick nothing changes.
const shades = new Set(Object.values(require("./lib/content/shades.json")).flat());

const hex2 = (n) => Number(n).toString(16).padStart(2, "0");
const asVar = (hex, alpha) => (alpha === undefined ? `var(--t-${hex}, #${hex})` : `color-mix(in srgb, var(--t-${hex}, #${hex}) ${alpha}, transparent)`);
const percent = (a) => (a.endsWith("%") ? a : `${+(Number(a) * 100).toFixed(2)}%`);

function recolor(value) {
  return value
    .replace(/#([0-9a-f]{8}|[0-9a-f]{6})\b/gi, (all, code) => {
      const hex = code.slice(0, 6).toLowerCase();
      if (!shades.has(hex)) return all;
      return code.length === 6 ? asVar(hex) : asVar(hex, `${+((parseInt(code.slice(6), 16) / 255) * 100).toFixed(2)}%`);
    })
    .replace(/rgba?\(\s*(\d{1,3})[\s,]+(\d{1,3})[\s,]+(\d{1,3})\s*(?:[/,]\s*([\d.]+%?)\s*)?\)/g, (all, r, g, b, a) => {
      const hex = hex2(r) + hex2(g) + hex2(b);
      return shades.has(hex) ? asVar(hex, a === undefined ? undefined : percent(a)) : all;
    });
}

module.exports = () => ({
  postcssPlugin: "theme-colours",
  OnceExit(root) {
    root.walkDecls((d) => {
      if (/url\(/i.test(d.value) || d.prop.startsWith("--t-")) return;
      const next = recolor(d.value);
      if (next !== d.value) d.value = next;
    });
    // Also the first values of Tailwind's own variables.
    root.walkAtRules("property", (rule) => rule.walkDecls("initial-value", (d) => { if (d.value.includes("var(")) d.value = d.value.replace(/var\(--t-[0-9a-f]+, (#[0-9a-f]+)\)/g, "$1"); }));
  },
});
module.exports.postcss = true;
