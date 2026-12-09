import { Cormorant_Garamond, Jost } from "next/font/google";
import { notFound } from "next/navigation";
import "../globals.css";
import { locales, isLocale, getDict, htmlLang } from "@/lib/i18n";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Sprite from "@/components/Sprite";

const serif = Cormorant_Garamond({ subsets: ["latin", "cyrillic"], weight: ["300", "400", "500"], style: ["normal", "italic"], variable: "--font-serif", display: "swap" });
const sans = Jost({ subsets: ["latin", "cyrillic"], weight: ["300", "400", "500"], variable: "--font-sans", display: "swap" });

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const t = getDict(lang);
  const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  return {
    metadataBase: new URL(host ? `https://${host}` : "http://localhost:3000"),
    title: t.meta.title,
    description: t.meta.description,
    alternates: { languages: { ru: "/ru", kk: "/kk", en: "/en" } },
    openGraph: { title: t.meta.title, description: t.meta.description, images: ["/img/hero-studs.jpg"], type: "website" },
  };
}

export const viewport = { themeColor: "#0b0b0c" };

const moScript = "if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('mo')";

export default async function LangLayout({ children, params }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDict(lang);
  return (
    <html lang={htmlLang[lang]} className={`${serif.variable} ${sans.variable}`} suppressHydrationWarning>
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
      </body>
    </html>
  );
}
