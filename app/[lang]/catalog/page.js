import CatalogView from "@/components/CatalogView";
import { getDict } from "@/lib/i18n";

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const t = getDict(lang);
  return { title: `${t.catalog.all} · Ra.Mi` };
}

export default async function Catalog({ params }) {
  const { lang } = await params;
  return <CatalogView lang={lang} />;
}
