import Effects from "@/components/Effects";
import PageHead from "@/components/PageHead";
import ProductCard from "@/components/ProductCard";
import { getDict } from "@/lib/i18n";
import { giftBands, productsInBand } from "@/lib/products";
import { pageMeta } from "@/lib/seo";
import { waLink } from "@/lib/site";

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const { gifts: x } = getDict(lang);
  return pageMeta({ lang, path: "/gifts", title: x.title, description: x.lead });
}

export default async function Gifts({ params }) {
  const { lang } = await params;
  const t = getDict(lang);
  const x = t.gifts;
  return (
    <main id="top">
      <section className="sec page-top">
        <div className="wrap">
          <PageHead cap={x.cap} title={x.title} lead={x.lead} />
          {giftBands.map((b, i) => {
            const items = productsInBand(b);
            return items.length > 0 && (
              <section key={b.id} id={b.id} className="band">
                <div className="band__head"><h2>{x.bands[i]}</h2><p>{x.notes[i]}</p></div>
                <div className="grid4">{items.map((p) => <ProductCard key={p.slug} p={p} lang={lang} t={t} />)}</div>
              </section>
            );
          })}
          <div className="help">
            <h2>{x.help}</h2>
            <p>{x.helpText}</p>
            <a className="btn" href={waLink(t.wa.gift)}>WhatsApp<svg aria-hidden="true"><use href="#ar" /></svg></a>
          </div>
        </div>
      </section>
      <Effects />
    </main>
  );
}
