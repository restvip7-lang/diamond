import LangSwitch from "./LangSwitch";
import MobileMenu from "./MobileMenu";
import { site, waLink } from "@/lib/site";
import { categories } from "@/lib/products";

export default function Header({ lang, t }) {
  const main = [
    [`/${lang}/catalog`, t.nav.collection],
    [`/${lang}/gifts`, t.nav.gift],
    [`/${lang}#moissanite`, t.nav.moissanite],
    [`/${lang}/about`, t.nav.about],
  ];
  return (
    <header className="nav" id="nav">
      {site.demo && <p className="demo">{t.demo}</p>}
      <div className="wrap nav__bar">
        <nav className="nav__links" aria-label={t.nav.menu}>
          {main.map(([href, label]) => <a key={href} href={href}>{label}</a>)}
        </nav>
        <a className="logo" href={`/${lang}`} aria-label={t.nav.home}>
          Ra.Mi<svg className="spark" aria-hidden="true"><use href="#sp" /></svg>
        </a>
        <div className="nav__end">
          <LangSwitch lang={lang} label={t.nav.language} />
          <a className="btn" href={`/${lang}#order`}>{t.nav.order}</a>
          <MobileMenu
            t={{ open: t.nav.open, close: t.nav.close, menu: t.nav.menu }}
            big={[[`/${lang}/catalog`, t.catalog.all], ...categories.map((c) => [`/${lang}/catalog/${c}`, t.categories[c].name])]}
            small={[...main.slice(1), [`/${lang}/size`, t.nav.size]]}
            wa={[waLink(t.wa.general), `WhatsApp ${site.phoneLabel}`]}
          >
            <LangSwitch lang={lang} label={t.nav.language} />
          </MobileMenu>
        </div>
      </div>
    </header>
  );
}
