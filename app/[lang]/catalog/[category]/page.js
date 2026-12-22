import { notFound } from "next/navigation";
import CatalogView from "@/components/CatalogView";
import { getDict, locales } from "@/lib/i18n";
import { categories, categoryPhotos } from "@/lib/products";
import { pageMeta } from "@/lib/seo";

export function generateStaticParams() {
  return locales.flatMap((lang) => categories.map((category) => ({ lang, category })));
}
export const dynamicParams = false;

export async function generateMetadata({ params }) {
  const { lang, category } = await params;
  const t = getDict(lang);
  if (!categories.includes(category)) return {};
  return pageMeta({ lang, path: `/catalog/${category}`, title: t.categories[category].name, description: t.catalog.desc, image: categoryPhotos[category] });
}

export default async function Category({ params }) {
  const { lang, category } = await params;
  if (!categories.includes(category)) notFound();
  return <CatalogView lang={lang} category={category} />;
}
