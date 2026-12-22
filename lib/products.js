import fs from "node:fs";
import path from "node:path";

// Each product is one JSON file in content/products. See README.md.
export const categories = ["studs", "rings", "necklaces", "bracelets"];
export const categoryPhotos = {
  studs: "/img/cat-studs.jpg",
  rings: "/img/cat-rings.jpg",
  necklaces: "/img/cat-necklace.jpg",
  bracelets: "/img/cat-bracelet.jpg",
};

const dir = path.join(process.cwd(), "content", "products");

export function getProducts() {
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".json"))
    .map((f) => {
      const data = JSON.parse(fs.readFileSync(path.join(dir, f), "utf8"));
      return { slug: f.replace(/\.json$/, ""), order: 999, isNew: false, price: null, tag: null, photos: [], ...data };
    })
    .filter((p) => p.hidden !== true)
    .sort((a, b) => a.order - b.order);
}

export function pick(field, lang) {
  if (field == null) return null;
  if (typeof field === "string") return field;
  return field[lang] || field.ru || Object.values(field)[0];
}

export function getProduct(slug) {
  return getProducts().find((p) => p.slug === slug);
}

// Gift page: three price bands in tenge.
export const giftBands = [
  { id: "a", min: 0, max: 30000 },
  { id: "b", min: 30000, max: 50000 },
  { id: "c", min: 50000, max: Infinity },
];

export function productsInBand({ min, max }) {
  return getProducts()
    .filter((p) => p.price != null && p.price >= min && p.price < max)
    .sort((a, b) => a.price - b.price);
}

// Four pieces to show under a product: other categories first, closest in price.
export function getRelated(product, n = 4) {
  const gap = (p) => Math.abs((p.price ?? 0) - (product.price ?? 0));
  return getProducts()
    .filter((p) => p.slug !== product.slug)
    .sort((a, b) => (a.category === product.category) - (b.category === product.category) || gap(a) - gap(b))
    .slice(0, n);
}
