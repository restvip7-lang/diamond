import ru from "../messages/ru.json";
import kk from "../messages/kk.json";
import en from "../messages/en.json";

export const locales = ["ru", "kk", "en"];
export const defaultLocale = "ru";
const dicts = { ru, kk, en };

export function isLocale(lang) {
  return locales.includes(lang);
}

export function getDict(lang) {
  return dicts[lang] || dicts[defaultLocale];
}

// html lang attribute
export const htmlLang = { ru: "ru", kk: "kk", en: "en" };
