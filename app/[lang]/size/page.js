import Effects from "@/components/Effects";
import PageHead from "@/components/PageHead";
import { getDict } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { formatNumber, waLink } from "@/lib/site";

const sizes = Array.from({ length: 11 }, (_, i) => 15 + i / 2);

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const { size: x } = getDict(lang);
  return pageMeta({ lang, path: "/size", title: x.title, description: x.lead });
}

export default async function Size({ params }) {
  const { lang } = await params;
  const { size: x } = getDict(lang);
  const n = (v) => formatNumber(v, lang);
  return (
    <main id="top">
      <section className="sec page-top">
        <div className="wrap">
          <PageHead cap={x.cap} title={x.title} lead={x.lead} />
          <div className="two">
            <div>
              <ol className="ways">{x.ways.map(([h, p]) => <li key={h}><h2>{h}</h2><p>{p}</p></li>)}</ol>
              <h2>{x.otherTitle}</h2>
              <table><tbody>{x.other.map(([k, v]) => <tr key={k}><td>{k}</td><td style={{ whiteSpace: "normal" }}>{v}</td></tr>)}</tbody></table>
              <a className="btn" href={waLink(x.wa)}>{x.cta}</a>
            </div>
            <div>
              <table>
                <thead><tr>{x.th.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
                <tbody>
                  {sizes.map((s) => <tr key={s}><td>{n(s)}</td><td>{n(s)}</td><td>{n(Math.round(s * Math.PI * 10) / 10)}</td></tr>)}
                </tbody>
              </table>
              <p className="tip">{x.tip}</p>
            </div>
          </div>
        </div>
      </section>
      <Effects />
    </main>
  );
}
