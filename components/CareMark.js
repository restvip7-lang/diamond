// Service icons as engraved medallions: hairline ring, dotted inner ring, four
// tiny diamonds at the cardinal points, a spark that orbits the ring, and a
// jewellery-specific line icon with its own small life (see .care__mark in CSS):
//   0 care       a brilliant: lines draw, glints twinkle, light sweeps the stone
//   1 delivery   a ribboned box: slides in, speed lines flicker, the box bobs
//   2 exchange   a ring between arrows: the arrows turn half a circle now and then
//   3 guarantee  a seal: stamps down, tick draws, ribbon tails sway
// Lines marked .d draw themselves in when the block scrolls into view.
const icons = [
  (i) => (
    <>
      <clipPath id={`cm-stone-${i}`}><path d="M18 15h12l6 6-12 15-12-15z" /></clipPath>
      <g clipPath={`url(#cm-stone-${i})`}><rect className="shine" x="6" y="8" width="5" height="34" /></g>
      <path className="d" pathLength="1" d="M18 15h12l6 6-12 15-12-15z" />
      <path className="d" pathLength="1" d="M12 21h24M18 15l3 6 3-6 3 6 3-6M21 21l3 15 3-15" />
      <path className="glint g1" d="M38 4.5l1.3 3.4 3.4 1.3-3.4 1.3-1.3 3.4-1.3-3.4-3.4-1.3 3.4-1.3z" />
      <path className="glint g2" d="M8.5 29l.9 2.3 2.3.9-2.3.9-.9 2.3-.9-2.3-2.3-.9 2.3-.9z" />
    </>
  ),
  () => (
    <>
      <g className="box">
        <path className="d" pathLength="1" d="M17 22h24v16H17zM15 17h28v5H15zM29 17v21" />
        <path className="d" pathLength="1" d="M29 17c-2-5-8-6-8-2.5 0 2 4 2.5 8 2.5zM29 17c2-5 8-6 8-2.5 0 2-4 2.5-8 2.5z" />
      </g>
      <path className="speed s1" d="M3 26h8" />
      <path className="speed s2" d="M6 31h7" />
      <path className="speed s3" d="M9 36h5" />
    </>
  ),
  () => (
    <>
      <circle className="d" pathLength="1" cx="24" cy="27.5" r="7.5" />
      <path className="d gem" pathLength="1" d="M21 14.5h6l2 2.5-5 3.5-5-3.5z" />
      <g className="turn">
        <path className="d" pathLength="1" d="M8.6 21A16.5 16.5 0 0 1 35.5 13M36 7.5V13h-5.5M39.4 34A16.5 16.5 0 0 1 12.5 42M12 47.5V42h5.5" />
      </g>
    </>
  ),
  () => (
    <>
      <g className="tails">
        <path className="tail t1" d="M18 29.5L14 43l5-2.2 3 4 2-12.4" />
        <path className="tail t2" d="M30 29.5L34 43l-5-2.2-3 4-2-12.4" />
      </g>
      <g className="stamp">
        <circle cx="24" cy="19" r="12" />
        <circle cx="24" cy="19" r="8.5" />
      </g>
      <path className="d tick" pathLength="1" d="M19.8 19.2l3 3 5.6-5.8" />
    </>
  ),
];

export default function CareMark({ i }) {
  return (
    <span className={`care__mark cm${i}`} aria-hidden="true">
      <svg viewBox="0 0 96 96">
        <circle className="d" pathLength="1" cx="48" cy="48" r="46" />
        <circle className="dots" cx="48" cy="48" r="40.5" />
        <g className="ticks">
          <path d="M48 0l2 2-2 2-2-2zM96 48l-2 2-2-2 2-2zM48 96l-2-2 2-2 2 2zM0 48l2-2 2 2-2 2z" />
        </g>
        <g className="orbit">
          <path d="M48-2.6l1.4 3.2 3.2 1.4-3.2 1.4-1.4 3.2-1.4-3.2-3.2-1.4 3.2-1.4z" />
        </g>
        <g className="icon" transform="translate(20.4 20.4) scale(1.15)">{icons[i](i)}</g>
      </svg>
    </span>
  );
}
