import { locales } from "@/lib/i18n";
import { categories, getProducts } from "@/lib/products";
import { siteUrl } from "@/lib/site";

export default function sitemap() {
  const paths = [
    "", "/catalog", "/gifts", "/size", "/about", "/privacy",
    ...categories.map((c) => `/catalog/${c}`),
    ...getProducts().map((p) => `/product/${p.slug}`),
  ];
  return paths.flatMap((path) =>
    locales.map((lang) => ({
      url: `${siteUrl}/${lang}${path}`,
      alternates: { languages: Object.fromEntries(locales.map((l) => [l, `${siteUrl}/${l}${path}`])) },
    }))
  );
}
