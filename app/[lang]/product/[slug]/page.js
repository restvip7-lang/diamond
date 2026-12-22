import { notFound } from "next/navigation";
import Image from "next/image";
import BuyPanel from "@/components/BuyPanel";
import Effects from "@/components/Effects";
import ProductCard from "@/components/ProductCard";
import { getDict, locales } from "@/lib/i18n";
import { getProduct, getProducts, getRelated, pick } from "@/lib/products";
import { pageMeta } from "@/lib/seo";
import { formatNumber, formatPrice, siteUrl } from "@/lib/site";

export function generateStaticParams() {
  return locales.flatMap((lang) => getProducts().map((p) => ({ lang, slug: p.slug })));
}
export const dynamicParams = false;

export async function generateMetadata({ params }) {
  const { lang, slug } = await params;
  const p = getProduct(slug);
  if (!p) return {};
  const price = formatPrice(p.price, lang);
  return pageMeta({
    lang,
    path: `/product/${slug}`,
    title: price ? `${pick(p.name, lang)}, ${price}` : pick(p.name, lang),
    description: pick(p.about, lang),
    image: p.photos[0],
  });
}

export default async function Product({ params }) {
  const { lang, slug } = await params;
  const p = getProduct(slug);
  if (!p) notFound();
  const t = getDict(lang);
  const x = t.product;
  const name = pick(p.name, lang);
  const price = formatPrice(p.price, lang);
  const url = `${siteUrl}/${lang}/product/${slug}`;
  const s = p.stone || {};
  const rows = [
    [x.metal, t.products.metal],
    [x.cut, pick(s.cut, lang)],
    [x.mm, s.mm && `${lang === "en" ? s.mm : s.mm.replaceAll(".", ",")} ${x.mmu}`],
    [x.carat, s.carat && `${formatNumber(s.carat, lang)} ${x.carats}`],
    [x.weight, p.weight && `${formatNumber(p.weight, lang)} ${x.g}`],
    [x.clasp, pick(p.clasp, lang)],
    [x.cert, x.certv],
    [x.box, x.boxv],
  ].filter(([, v]) => v);

  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Product",
        name,
        description: pick(p.about, lang),
        sku: slug,
        image: p.photos.map((f) => siteUrl + f),
        brand: { "@type": "Brand", name: "Ra.Mi" },
        ...(p.price != null && {
          offers: {
            "@type": "Offer", url, price: p.price, priceCurrency: "KZT",
            availability: `https://schema.org/${p.inStock === false ? "PreOrder" : "InStock"}`,
          },
        }),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          [x.home, `/${lang}`], [t.categories[p.category].name, `/${lang}/catalog/${p.category}`], [name, `/${lang}/product/${slug}`],
        ].map(([n, path], i) => ({ "@type": "ListItem", position: i + 1, name: n, item: siteUrl + path })),
      },
    ],
  };

  return (
    <main id="top">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
      <section className="sec page-top pdp">
        <div className="wrap">
          <nav className="crumbs" aria-label={t.catalog.pageTitle}>
            <a href={`/${lang}/catalog`}>{t.catalog.pageTitle}</a>
            <a href={`/${lang}/catalog/${p.category}`}>{t.categories[p.category].name}</a>
          </nav>
          <div className="pdp__grid">
            <div className="pdp__pics">
              {p.photos.map((src, i) => (
                <Image
                  key={src} src={src} width={1200} height={1500} preload={i === 0}
                  alt={i ? `${name}, ${x.photo.toLowerCase()} ${i + 1}` : pick(p.alt, lang) || name}
                  sizes={i ? "(min-width:981px) 28vw, (min-width:601px) 45vw, 88vw" : "(min-width:981px) 56vw, 90vw"}
                />
              ))}
            </div>
            <div className="pdp__side">
              <h1>{name}</h1>
              <p className="pdp__price">
                <span className="price">{price || t.products.onRequest}</span>
                <span>{p.inStock === false ? x.outStock : x.inStock}. {x.kaspi}</span>
              </p>
              {p.about && <p className="pdp__about">{pick(p.about, lang)}</p>}
              <BuyPanel
                lang={lang} slug={slug} name={name} price={price} url={url}
                sizes={p.sizes} sizeLabel={x.size[p.category]}
                t={{ buy: x.buy, wa: x.wa, sizeHelp: x.sizeHelp, sizeSkip: x.sizeSkip, sizeWord: x.sizeWord, formTitle: x.formTitle }}
                order={t.order} hello={t.wa.hello}
              />
              <div className="specs">
                <details open>
                  <summary><h2>{x.specs}</h2><i /></summary>
                  <dl>{rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
                </details>
                <details>
                  <summary><h2>{x.service}</h2><i /></summary>
                  {t.care.items.map(([h, d]) => <p key={h}><b>{h}</b>{d}</p>)}
                </details>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="sec related">
        <div className="wrap">
          <h2>{x.related}</h2>
          <div className="grid4">{getRelated(p).map((r) => <ProductCard key={r.slug} p={r} lang={lang} t={t} />)}</div>
        </div>
      </section>
      <Effects />
    </main>
  );
}
