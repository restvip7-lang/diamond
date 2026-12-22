import { site, waLink } from "@/lib/site";

export default function Footer({ lang, t }) {
  const f = t.footer;
  const c = t.categories;
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot__cta">
          <h2 className="disp">{f.title}</h2>
          <a className="btn" href={waLink(t.wa.general)}>{f.cta}<svg aria-hidden="true"><use href="#ar" /></svg></a>
        </div>
        <p className="foot__word" aria-hidden="true">Ra.Mi<svg className="spark"><use href="#sp" /></svg></p>
        <div className="foot__cols">
          <div><p className="tag">{f.tagline}<br />{f.city}</p></div>
          <div>
            <h3>{f.colCollection}</h3>
            <ul>
              {["studs", "rings", "necklaces", "bracelets"].map((k) => (
                <li key={k}><a href={`/${lang}/catalog/${k}`}>{c[k].name}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h3>{f.colBrand}</h3>
            <ul>
              <li><a href={`/${lang}/about`}>{f.about}</a></li>
              <li><a href={`/${lang}/gifts`}>{f.gifts}</a></li>
              <li><a href={`/${lang}#moissanite`}>{f.aboutStone}</a></li>
            </ul>
          </div>
          <div>
            <h3>{f.colContact}</h3>
            <ul>
              <li><a href={waLink(t.wa.general)}>WhatsApp {site.phoneLabel}</a></li>
              <li><a href={site.instagram}>Instagram</a></li>
              <li><a href={`/${lang}/size`}>{f.size}</a></li>
              <li><a href={`/${lang}#faq`}>{f.faq}</a></li>
            </ul>
          </div>
        </div>
        <div className="legal"><span>© {new Date().getFullYear()} Ra.Mi</span><a href={`/${lang}/privacy`}>{f.privacy}</a><span>{f.legal}</span></div>
      </div>
    </footer>
  );
}
