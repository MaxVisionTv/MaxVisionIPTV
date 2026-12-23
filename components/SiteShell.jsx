import { getContent } from "@/lib/content";
import { themeCss } from "@/lib/content/theme";
import Footer from "./Footer";
import Header from "./Header";
import PointerFX from "./PointerFX";
import ScrollReveal from "./ScrollReveal";
import SiteProvider from "./SiteProvider";

// Everything around a public page. The admin has its own.
export default async function SiteShell({ children }) {
  const { site } = await getContent();
  const colors = themeCss(site.theme); // only #rrggbb values, checked in lib/content/theme.js
  return (
    <SiteProvider value={{ business: site.business, logo: site.branding.logo, header: site.header }}>
      {colors && <style dangerouslySetInnerHTML={{ __html: colors }} />}
      <a href="#main" className="btn btn-main sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50">Skip to content</a>
      <Header />
      <ScrollReveal />
      <PointerFX />
      <main id="main">{children}</main>
      <Footer site={site} />
    </SiteProvider>
  );
}
