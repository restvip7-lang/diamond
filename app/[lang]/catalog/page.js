import CatalogView from "@/components/CatalogView";
import { getDict } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const t = getDict(lang);
  return pageMeta({ lang, path: "/catalog", title: t.catalog.all, description: t.catalog.desc });
}

export default async function Catalog({ params }) {
  const { lang } = await params;
  return <CatalogView lang={lang} />;
}
