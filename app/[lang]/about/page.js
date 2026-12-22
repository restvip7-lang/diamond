import Image from "next/image";
import Effects from "@/components/Effects";
import PageHead from "@/components/PageHead";
import { getDict } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const { about: x } = getDict(lang);
  return pageMeta({ lang, path: "/about", title: x.cap, description: x.lead });
}

export default async function About({ params }) {
  const { lang } = await params;
  const t = getDict(lang);
  const x = t.about;
  return (
    <main id="top">
      <section className="sec page-top">
        <div className="wrap">
          <PageHead cap={x.cap} title={x.title} />
          <div className="two">
            <Image className="about__img" src="/img/gift-ring-box.jpg" alt={t.gift.alts[0]} width={800} height={1000} sizes="(min-width:981px) 45vw, 90vw" />
            <div className="prose">
              <p className="big">{x.lead}</p>
              {x.story.map((p) => <p key={p}>{p}</p>)}
            </div>
          </div>
        </div>
      </section>
      <section className="sec g" id="certificate">
        <div className="wrap two">
          <div className="prose">
            <h2>{x.certTitle}</h2>
            <p>{x.certLead}</p>
            <p>{x.check}</p>
          </div>
          <div className="certif">
            <p className="certif__top">GRA<span>{x.sample}</span></p>
            <dl>{x.rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
          </div>
        </div>
      </section>
      <Effects />
    </main>
  );
}
