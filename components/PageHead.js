export default function PageHead({ cap, title, lead }) {
  return (
    <div className="sec__head">
      <div><span className="cap">{cap}</span><h1 className="disp page-h">{title}</h1></div>
      {lead && <p className="lead">{lead}</p>}
    </div>
  );
}
