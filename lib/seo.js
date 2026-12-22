import { getDict, locales } from "./i18n";
import { site } from "./site";

// Title, description, language links and share picture for one page.
// path is the part after the language: "", "/catalog", "/product/kaplya".
export function pageMeta({ lang, path = "", title, description, image = "/img/hero-studs.jpg" }) {
  const t = getDict(lang);
  const full = title ? `${title} · Ra.Mi` : t.meta.title;
  const desc = description || t.meta.description;
  const languages = Object.fromEntries(locales.map((l) => [l, `/${l}${path}`]));
  return {
    title: full,
    description: desc,
    alternates: { canonical: `/${lang}${path}`, languages: { ...languages, "x-default": `/ru${path}` } },
    openGraph: { title: full, description: desc, images: [image], url: `/${lang}${path}`, siteName: "Ra.Mi", type: "website" },
    ...(site.demo && { robots: { index: false, follow: true } }),
  };
}
