import { Outfit } from "next/font/google";
import { getContent, shareTags } from "@/lib/content";
import { site as env } from "@/lib/site";
import "./globals.css";

const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit", display: "swap" });

export async function generateMetadata() {
  const { site } = await getContent();
  const { title, suffix, description } = site.seo;
  return {
    metadataBase: new URL(env.url),
    title: { default: title, template: `%s | ${suffix}` },
    description,
    openGraph: shareTags(site),
  };
}

export const viewport = { themeColor: "#fcfcfd", colorScheme: "light" };

// Applies a saved dark theme before the first paint. The admin always keeps its own look.
const themeScript = 'try{if(localStorage.getItem("theme")==="dark"&&!location.pathname.startsWith("/admin"))document.documentElement.dataset.theme="dark"}catch(e){}';

export default function RootLayout({ children }) {
  return (
    <html lang="en-US" className={outfit.variable} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
