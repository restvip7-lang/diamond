import { getDict } from "@/lib/i18n";
import { getProducts, getProduct, categories, categoryPhotos, giftBands } from "@/lib/products";
import { site, waLink } from "@/lib/site";
import ProductCard from "@/components/ProductCard";
import Facts from "@/components/Facts";
import Effects from "@/components/Effects";
import OrderForm from "@/components/OrderForm";
import CareMark from "@/components/CareMark";
import { pick } from "@/lib/products";
import { formatPrice } from "@/lib/site";


function Words({ text, start = 0 }) {
  return text.split(" ").map((w, i) => (
    <span key={i}>
      <span className="w"><span className="wi" style={{ "--i": start + i }}>{w}</span></span>{" "}
    </span>
  ));
}

export default async function Home({ params }) {
  const { lang } = await params;
  const t = getDict(lang);
  const products = getProducts().filter((p) => p.isNew).slice(0, 8);
  const n1 = t.hero.title1.split(" ").length;
  const marq = [...t.marquee, ...t.marquee];
  const looks = ["/img/look-studs.jpg", "/img/look-necklace.jpg", "/img/look-earring.jpg"];
  const gifts = ["/img/gift-ring-box.jpg", "/img/gift-velvet-box.jpg", "/img/gift-bow.jpg"];

  return (
    <main id="top">
      <div className="pin">
        <section className="hero" aria-labelledby="hero-h">
          <div className="hero__stone">
            <div className="zoom">
              <img src="/img/hero-studs.jpg" alt={t.hero.alt} fetchPriority="high" />
              <span className="flare" style={{ left: "31%", top: "27%" }} aria-hidden="true"><i /></span>
              <span className="flare f2" style={{ left: "79%", top: "26%" }} aria-hidden="true"><i /></span>
            </div>
          </div>
          <svg className="twinkle" style={{ top: "20svh", right: "30vw" }} aria-hidden="true"><use href="#sp" /></svg>
          <svg className="twinkle" style={{ top: "58svh", right: "8vw", animationDelay: "1.1s", width: 12, height: 12 }} aria-hidden="true"><use href="#sp" /></svg>
          <span className="cue" aria-hidden="true" />
          <div className="wrap">
            <div className="hero__text">
              <p className="cap reveal">{t.hero.eyebrow}</p>
              <h1 className="disp" id="hero-h">
                <Words text={t.hero.title1} />
                <em><Words text={t.hero.title2} start={n1} /></em>
              </h1>
              <div className="hero__foot reveal d3">
                <p className="lead">{t.hero.lead}</p>
                <div className="hero__cta">
                  <a className="btn" href={waLink(t.wa.general)}>{t.hero.cta}<svg aria-hidden="true"><use href="#ar" /></svg></a>
                  <a className="btn btn--ghost" href="#catalog">{t.hero.ghost}</a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      <div className="marq" aria-hidden="true">
        <div className="marq__track">
          {marq.map((m, i) => <span key={i}>{m}<svg><use href="#sp" /></svg></span>)}
        </div>
      </div>

      <section className="sec g" id="catalog" aria-labelledby="cat-h">
        <div className="wrap">
          <div className="sec__head">
            <div><span className="cap">{t.catalog.cap}</span><h2 className="disp" id="cat-h">{t.catalog.title}</h2></div>
            <a className="link" href={`/${lang}/catalog`}>{t.catalog.all}</a>
          </div>
          <div className="cats">
            {categories.map((c) => (
              <a key={c} className="cat" href={`/${lang}/catalog/${c}`}>
                <div className="cat__disc"><img src={categoryPhotos[c]} alt={t.categories[c].alt} loading="lazy" /></div>
                <span className="disp">{t.categories[c].name}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="sec" id="new" aria-labelledby="new-h">
        <div className="wrap">
          <div className="sec__head">
            <div><span className="cap">{t.products.cap}</span><h2 className="disp" id="new-h">{t.products.title}</h2></div>
            <a className="link" href={`/${lang}/catalog`}>{t.products.link}</a>
          </div>
          <div className="lane">
            <div className="grid4">
              {products.map((p) => <ProductCard key={p.slug} p={p} lang={lang} t={t} />)}
            </div>
            <div className="lane__hint" aria-hidden="true">
              <span className="lane__count"><b>01</b> / {String(products.length).padStart(2, "0")} · {t.products.scroll}</span>
              <span className="lane__bar"><i /></span>
            </div>
          </div>
        </div>
      </section>

      <section className="sec" aria-label={t.facts.label} style={{ paddingTop: 0 }}>
        <div className="wrap"><Facts t={t} /></div>
      </section>

      <section className="sec g" id="moissanite" aria-labelledby="vs-h">
        <div className="wrap vs">
          <div className="vs__img"><img src="/img/stone.jpg" alt={t.vs.alt} loading="lazy" /></div>
          <div>
            <span className="cap">{t.vs.cap}</span>
            <h2 className="disp" id="vs-h">{t.vs.title}</h2>
            <p className="lead">{t.vs.lead}</p>
            <table>
              <thead><tr>{t.vs.th.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
              <tbody>
                {t.vs.rows.map(([k, a, b, win]) => (
                  <tr key={k}><td>{k}</td><td className={win === 1 ? "win" : undefined}>{a}</td><td className={win === 2 ? "win" : undefined}>{b}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="state" aria-label={t.statement.label}>
        <svg className="spark" aria-hidden="true"><use href="#sp" /></svg>
        <p>{t.statement.a} <em>{t.statement.b}</em></p>
      </section>

      <section className="sec g" id="gift" aria-labelledby="gift-h">
        <div className="wrap">
          <div className="sec__head">
            <div><span className="cap">{t.gift.cap}</span><h2 className="disp" id="gift-h">{t.gift.title}</h2></div>
            <p className="lead">{t.gift.lead}</p>
          </div>
          <div className="gift">
            {gifts.map((src, i) => (
              <a key={src} href={waLink(t.wa.gift)} aria-label={t.gift.aria}><img src={src} alt={t.gift.alts[i]} loading="lazy" /></a>
            ))}
          </div>
          <nav className="budget" aria-label={t.gift.budget}>
            <h3>{t.gift.budget}</h3>
            {giftBands.map((b, i) => <a key={b.id} href={`/${lang}/gifts#${b.id}`}>{t.gifts.bands[i]}</a>)}
          </nav>
          <div className="care" aria-label={t.care.label}>
            {t.care.items.map(([h, p], i) => (
              <div key={h} className="care__item">
                <CareMark i={i} />
                <h3>{h}</h3>
                <p>{p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec" id="reviews" aria-labelledby="rev-h">
        <div className="wrap">
          <div className="sec__head">
            <div><span className="cap">{t.looks.cap}</span><h2 className="disp" id="rev-h">{t.looks.title}</h2></div>
            <a className="link" href="https://www.instagram.com/rami.muass/">Instagram</a>
          </div>
          <div className="revs">
            {t.looks.items.map(([cap, alt], i) => (
              <figure key={cap} className="rev">
                <div className="rev__img"><img src={looks[i]} alt={alt} loading="lazy" /></div>
                <figcaption className="who">{cap}</figcaption>
              </figure>
            ))}
          </div>
          <div className="rvws">
            <h3 className="disp">{t.reviews.title}</h3>
            {site.demo && <p className="lead">{t.reviews.note}</p>}
            <ul>
              {t.reviews.items.map(([text, who, slug]) => {
                const p = getProduct(slug);
                return (
                  <li key={slug} className="rvw">
                    {site.demo && <span className="rvw__tag">{t.reviews.label}</span>}
                    <blockquote>{text}</blockquote>
                    <p>{who}{p && <a href={`/${lang}/product/${slug}`}>{pick(p.name, lang)}</a>}</p>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      <section className="sec g" id="faq" aria-labelledby="faq-h">
        <div className="wrap faq">
          <div><span className="cap">{t.faq.cap}</span><h2 className="disp" id="faq-h">{t.faq.title}</h2></div>
          <div>
            {t.faq.items.map(([q, a], i) => (
              <details key={q} open={i === 0}><summary>{q}<i /></summary><p>{a}</p></details>
            ))}
          </div>
        </div>
      </section>
      <section className="sec" id="order" aria-labelledby="order-h">
        <div className="wrap order">
          <div className="order__head">
            <span className="cap">{t.order.cap}</span>
            <h2 className="disp" id="order-h">{t.order.title}</h2>
            <p className="lead">{t.order.lead}</p>
          </div>
          <OrderForm
            lang={lang}
            t={{ order: t.order }}
            waHref={waLink(t.wa.general)}
            products={getProducts().map((p) => ({ slug: p.slug, name: pick(p.name, lang), price: formatPrice(p.price, lang) }))}
          />
        </div>
      </section>
      <Effects />
    </main>
  );
}
