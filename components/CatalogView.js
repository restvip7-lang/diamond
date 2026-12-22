import { getDict } from "@/lib/i18n";
import { getProducts, categories } from "@/lib/products";
import { waLink } from "@/lib/site";
import ProductCard from "./ProductCard";
import Effects from "./Effects";

export default function CatalogView({ lang, category }) {
  const t = getDict(lang);
  const all = getProducts();
  const items = category ? all.filter((p) => p.category === category) : all;
  const title = category ? t.categories[category].name : t.catalog.all;
  return (
    <main id="top">
      <section className="sec page-top" aria-labelledby="cat-h">
        <div className="wrap">
          <div className="sec__head">
            <div><span className="cap">{t.catalog.pageTitle}</span><h1 className="disp page-h" id="cat-h">{title}</h1></div>
          </div>
          <nav className="filters" aria-label={t.catalog.pageTitle}>
            <a href={`/${lang}/catalog`} aria-current={!category ? "page" : undefined}>{t.catalog.all}</a>
            {categories.map((c) => (
              <a key={c} href={`/${lang}/catalog/${c}`} aria-current={c === category ? "page" : undefined}>{t.categories[c].name}</a>
            ))}
          </nav>
          {items.length ? (
            <div className="grid4 grid--cat">
              {items.map((p) => <ProductCard key={p.slug} p={p} lang={lang} t={t} />)}
            </div>
          ) : (
            <p className="empty">{t.catalog.empty} <a href={waLink(t.wa.general)} style={{ textDecoration: "underline" }}>WhatsApp</a></p>
          )}
        </div>
      </section>
      <Effects />
    </main>
  );
}
