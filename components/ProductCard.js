import Image from "next/image";
import { pick } from "@/lib/products";
import { formatPrice } from "@/lib/site";

export default function ProductCard({ p, lang, t }) {
  const name = pick(p.name, lang);
  const tag = pick(p.tag, lang);
  const price = formatPrice(p.price, lang);
  return (
    <a className="card" href={`/${lang}/product/${p.slug}`}>
      <div className="card__img">
        {tag && <span className="card__tag">{tag}</span>}
        {p.photos[0] && <Image src={p.photos[0]} alt={pick(p.alt, lang) || name} width={600} height={750} sizes="(min-width:981px) 30vw, 50vw" />}
      </div>
      <span className="card__name">{name}</span>
      <span className="card__row">
        <span>{t.products.metal}</span>
        <span className="price">{price || t.products.onRequest}</span>
      </span>
    </a>
  );
}
