export default function Facts({ t }) {
  const f = t.facts;
  return (
    <div className="facts">
      <div className="fact">
        <span className="fact__k">{f.silver.k}</span>
        <div className="fact__fig">
          <b className="hall">
            <svg viewBox="0 0 220 120" preserveAspectRatio="none" aria-hidden="true">
              <rect pathLength="1" x="1" y="1" width="218" height="118" rx="59" />
              <rect pathLength="1" x="8" y="8" width="204" height="104" rx="52" />
            </svg>
            <span data-count="925" data-dec="0">925</span>
          </b>
        </div>
        <div className="fact__strip"><span className="pct"><i style={{ "--v": 0.925 }} /></span><em>{f.silver.strip}</em></div>
        <p>{f.silver.p}</p>
      </div>
      <div className="fact">
        <span className="fact__k">{f.hardness.k}</span>
        <div className="fact__fig"><b><span data-count="9.25" data-dec="2">9,25</span></b></div>
        <div className="fact__strip gauge" aria-hidden="true">
          <span className="gauge__bar"><i style={{ "--v": 0.925 }} /><svg className="gauge__spark"><use href="#sp" /></svg></span>
          <span className="gauge__ticks">{Array.from({ length: 11 }, (_, i) => <i key={i} />)}</span>
          <span className="gauge__lbl"><em>1</em><em>{f.hardness.scale}</em></span>
        </div>
        <p>{f.hardness.p}</p>
      </div>
      <div className="fact">
        <span className="fact__k">{f.cert.k}</span>
        <div className="fact__fig">
          <b>GRA</b>
          <svg className="seal" viewBox="0 0 100 100" aria-hidden="true">
            <defs><path id="sealpath" d="M50 50m-38 0a38 38 0 1 1 76 0a38 38 0 1 1-76 0" /></defs>
            <circle cx="50" cy="50" r="47" /><circle cx="50" cy="50" r="29" />
            <text><textPath href="#sealpath" textLength="236">{f.cert.seal}</textPath></text>
            <use href="#sp" x="41" y="41" width="18" height="18" />
          </svg>
        </div>
        <div className="fact__strip chips">{f.cert.chips.map((c) => <em key={c}>{c}</em>)}</div>
        <p>{f.cert.p}</p>
      </div>
      <div className="fact">
        <span className="fact__k">{f.pay.k}</span>
        <div className="fact__fig"><b>Kaspi</b></div>
        <div className="fact__strip segs" aria-hidden="true">{Array.from({ length: 6 }, (_, i) => <i key={i} />)}</div>
        <p>{f.pay.p}</p>
      </div>
    </div>
  );
}
