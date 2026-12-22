import { Outfit } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PointerFX from "@/components/PointerFX";
import ScrollReveal from "@/components/ScrollReveal";
import { site } from "@/lib/site";
import "./globals.css";

const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit", display: "swap" });

export const metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Max Vision | Premium IPTV Service — 25K+ Channels & 190K+ Movies", template: "%s | Max Vision" },
  description:
    "Max Vision IPTV — 25K+ live channels, 190K+ movies & TV shows, live sports, 4K streaming on all devices. Start your free trial today.",
  openGraph: { type: "website", siteName: "Max Vision", locale: "en_US" },
};

export const viewport = { themeColor: "#fcfcfd", colorScheme: "light" };

export default function RootLayout({ children }) {
  return (
    <html lang="en-US" className={outfit.variable} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        {/* Applies a saved dark theme before the first paint. */}
        <script dangerouslySetInnerHTML={{ __html: 'try{if(localStorage.getItem("theme")==="dark")document.documentElement.dataset.theme="dark"}catch(e){}' }} />
      </head>
      <body>
        <a href="#main" className="btn btn-main sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50">Skip to content</a>
        <Header />
        <ScrollReveal />
        <PointerFX />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
