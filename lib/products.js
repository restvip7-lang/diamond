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
