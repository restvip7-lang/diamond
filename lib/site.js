// Contacts in one place. Change the number here and it changes everywhere.
export const site = {
  whatsapp: "77783186171",
  phoneLabel: "+7 778 318 6171",
  instagram: "https://www.instagram.com/rami.muass/",
};

export function waLink(text) {
  const base = `https://wa.me/${site.whatsapp}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

export function formatPrice(value, lang) {
  if (value == null) return null;
  const n = new Intl.NumberFormat(lang === "en" ? "en-US" : "ru-RU").format(value);
  return `${n} ₸`;
}
