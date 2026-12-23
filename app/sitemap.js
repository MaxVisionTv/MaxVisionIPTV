import { PAGE_LINKS } from "@/lib/content/schema";
import { site } from "@/lib/site";

export default function sitemap() {
  return PAGE_LINKS.map(({ href }) => ({ url: `${site.url}${href === "/" ? "" : href}` }));
}
