import { notFound } from "next/navigation";
import CatalogView from "@/components/CatalogView";
import { getDict, locales } from "@/lib/i18n";
import { categories } from "@/lib/products";

export function generateStaticParams() {
  return locales.flatMap((lang) => categories.map((category) => ({ lang, category })));
}
export const dynamicParams = false;

export async function generateMetadata({ params }) {
  const { lang, category } = await params;
  const t = getDict(lang);
  return { title: `${t.categories[category]?.name || ""} · Ra.Mi` };
}

export default async function Category({ params }) {
  const { lang, category } = await params;
  if (!categories.includes(category)) notFound();
  return <CatalogView lang={lang} category={category} />;
}
