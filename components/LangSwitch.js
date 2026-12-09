"use client";
import { usePathname } from "next/navigation";

const names = { kk: "ҚАЗ", ru: "РУС", en: "ENG" };
const full = { kk: "Қазақша", ru: "Русский", en: "English" };

export default function LangSwitch({ lang, label }) {
  const path = usePathname() || `/${lang}`;
  const rest = path.replace(/^\/(ru|kk|en)(?=\/|$)/, "");
  return (
    <nav className="lang" aria-label={label}>
      {["kk", "ru", "en"].map((l) => (
        <a key={l} href={`/${l}${rest}`} hrefLang={l} lang={l} aria-label={full[l]} aria-current={l === lang ? "true" : undefined}>
          {names[l]}
        </a>
      ))}
    </nav>
  );
}
