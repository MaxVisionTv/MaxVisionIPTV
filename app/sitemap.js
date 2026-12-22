import { nav, site } from "@/lib/site";

export default function sitemap() {
  const paths = ["", ...nav.map((n) => n.href).filter((href) => href !== "/"), "/privacy", "/refund"];
  return paths.map((path) => ({ url: `${site.url}${path}` }));
}
