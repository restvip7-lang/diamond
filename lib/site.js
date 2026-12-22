// Contacts in one place. Change the number here and it changes everywhere.
export const site = {
  // true: the "test version" line shows on every page and Google is asked not to index the site.
  // Set to false once products, prices, reviews and seller details are real.
  demo: true,
  whatsapp: "77783186171",
  phoneLabel: "+7 778 318 6171",
  instagram: "https://www.instagram.com/rami.muass/",
};

// Vercel sets this to the main domain, so a bought domain is picked up by itself.
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const siteUrl = host ? `https://${host}` : "http://localhost:3000";

export function waLink(text) {
  const base = `https://wa.me/${site.whatsapp}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

export function formatPrice(value, lang) {
  if (value == null) return null;
  const n = new Intl.NumberFormat(lang === "en" ? "en-US" : "ru-RU").format(value);
  return `${n} ₸`;
}

export function formatNumber(value, lang) {
  return new Intl.NumberFormat(lang === "en" ? "en-US" : "ru-RU").format(value);
}
