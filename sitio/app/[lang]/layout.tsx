import type { Metadata } from "next";
import "../globals.css";
import { fontVars } from "@/lib/fonts";
import { LANGS, type Lang } from "@/lib/content";
import { home } from "@/lib/home";
import Motion from "@/components/Motion";
import Sky from "@/components/Sky";
import Nav from "@/components/Nav";

export const dynamicParams = false;
export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const lang = (await params).lang as Lang;
  const h = home[lang];
  return {
    title: { default: "Alejandro Vélez", template: "%s · Alejandro Vélez" },
    description: h.hero.lede,
    alternates: { languages: { es: "/es/", en: "/en/" } },
    openGraph: { title: "Alejandro Vélez", description: h.hero.lede, images: ["/alejandro.webp"], locale: lang === "es" ? "es_CO" : "en_US", type: "website" },
  };
}

// Marca la página como animable antes del primer pintado, para que el contenido no parpadee.
const boot = 'if(!matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.classList.add("js-motion")';

export default async function LangLayout({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  const lang = (await params).lang as Lang;
  const h = home[lang];
  return (
    <html lang={lang} className={fontVars} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
      </head>
      <body>
        <a className="skip" href="#main">{h.nav.skip}</a>
        <Nav lang={lang} d={h.nav} />
        <Sky />
        <main id="main">{children}</main>
        <footer className="foot">
          <div className="container mono">
            <span>© 2026 Alejandro Vélez</span>
            <span>{h.footer}</span>
          </div>
        </footer>
        <Motion />
      </body>
    </html>
  );
}
