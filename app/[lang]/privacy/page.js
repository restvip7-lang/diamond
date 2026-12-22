import Effects from "@/components/Effects";
import PageHead from "@/components/PageHead";
import { getDict } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const { privacy: x } = getDict(lang);
  return pageMeta({ lang, path: "/privacy", title: x.title, description: x.blocks[0][1] });
}

export default async function Privacy({ params }) {
  const { lang } = await params;
  const { privacy: x } = getDict(lang);
  return (
    <main id="top">
      <section className="sec page-top">
        <div className="wrap">
          <PageHead cap={x.cap} title={x.title} />
          <div className="prose">{x.blocks.map(([h, p]) => <section key={h}><h2>{h}</h2><p>{p}</p></section>)}</div>
        </div>
      </section>
      <Effects />
    </main>
  );
}
