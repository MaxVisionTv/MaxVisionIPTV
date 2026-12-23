export function whatsappUrl(business, message) {
  return `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(message || business.message)}`;
}

// Fills {plan}, {price} and the like inside a message written by the admin.
export const fill = (text, values) => text.replace(/\{(\w+)\}/g, (all, key) => values[key] ?? all);

export const money = (business, amount) => `${business.currency}${Number(amount).toLocaleString("en-US")}`;

// Repeats a short list so an endless strip is always wide enough; the second half mirrors the first.
export function repeat(items, atLeast) {
  const half = [];
  while (items.length && half.length < atLeast) half.push(...items);
  return [...half, ...half];
}

export const telHref = (phone) => `tel:${phone.replace(/[^\d+]/g, "")}`;
