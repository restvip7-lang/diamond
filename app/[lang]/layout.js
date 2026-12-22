import { Analytics } from "@vercel/analytics/next";
import { notFound } from "next/navigation";
import "../globals.css";
import { locales, isLocale, getDict, htmlLang } from "@/lib/i18n";
import { fontVars } from "@/lib/fonts";
import { pageMeta } from "@/lib/seo";
import { site, siteUrl } from "@/lib/site";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Sprite from "@/components/Sprite";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return { metadataBase: new URL(siteUrl), ...pageMeta({ lang }) };
}

export const viewport = { themeColor: "#0b0b0c" };

const moScript = "if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('mo')";

export default async function LangLayout({ children, params }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDict(lang);
  return (
    <html lang={htmlLang[lang]} className={`${fontVars}${site.demo ? " has-demo" : ""}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: moScript }} />
      </head>
      <body>
        <Sprite />
        <div className="curtain" aria-hidden="true"><span>Ra.Mi</span></div>
        <div className="grain" aria-hidden="true" />
        <div className="frame" aria-hidden="true">
          {[0, 1, 2, 3].map((i) => <svg key={i}><use href="#sp" /></svg>)}
        </div>
        <div className="cur" aria-hidden="true" />
        <Header lang={lang} t={t} />
        {children}
        <Footer lang={lang} t={t} />
        <Analytics />
      </body>
    </html>
  );
}
