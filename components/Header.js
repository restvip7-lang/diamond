import LangSwitch from "./LangSwitch";
import { waLink } from "@/lib/site";

export default function Header({ lang, t }) {
  return (
    <header className="nav" id="nav">
      <div className="wrap nav__bar">
        <nav className="nav__links" aria-label={t.nav.menu}>
          <a href={`/${lang}#catalog`}>{t.nav.collection}</a>
          <a href={`/${lang}#moissanite`}>{t.nav.moissanite}</a>
          <a href={`/${lang}#gift`}>{t.nav.gift}</a>
        </nav>
        <a className="logo" href={`/${lang}`} aria-label={t.nav.home}>
          Ra.Mi<svg className="spark" aria-hidden="true"><use href="#sp" /></svg>
        </a>
        <div className="nav__end">
          <LangSwitch lang={lang} label={t.nav.language} />
          <a className="btn" href={waLink(t.wa.general)}>{t.nav.order}</a>
        </div>
      </div>
    </header>
  );
}
