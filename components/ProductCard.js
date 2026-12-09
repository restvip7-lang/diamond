import { pick } from "@/lib/products";
import { formatPrice } from "@/lib/site";

export default function ProductCard({ p, lang, t }) {
  const name = pick(p.name, lang);
  const tag = pick(p.tag, lang);
  const price = formatPrice(p.price, lang);
  return (
    <a className="card" href={`/${lang}?item=${p.slug}#order`} data-order={p.slug}>
      <div className="card__img">
        <span className="card__cta" aria-hidden="true">{t.products.order}<svg><use href="#ar" /></svg></span>
        {tag && <span className="card__tag">{tag}</span>}
        {p.photos[0] && <img src={p.photos[0]} alt={pick(p.alt, lang) || name} loading="lazy" />}
      </div>
      <span className="card__name">{name}</span>
      <span className="card__row">
        <span>{t.products.metal}</span>
        <span className="price">{price || t.products.onRequest}</span>
      </span>
    </a>
  );
}
