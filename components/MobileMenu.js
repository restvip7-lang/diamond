"use client";
import { useRef } from "react";

// Phone and tablet menu. A native modal dialog keeps focus inside and closes on Esc.
export default function MobileMenu({ t, big, small, wa, children }) {
  const ref = useRef(null);
  const close = () => ref.current?.close();
  return (
    <>
      <button type="button" className="burger" aria-label={t.open} aria-haspopup="dialog" onClick={() => ref.current?.showModal()}>
        <i /><i />
      </button>
      <dialog ref={ref} className="menu" aria-label={t.menu}>
        <div className="menu__top">
          {children}
          <button type="button" className="burger burger--x" aria-label={t.close} onClick={close}><i /><i /></button>
        </div>
        <nav aria-label={t.menu} onClick={(e) => e.target.closest("a") && close()}>
          <ul className="menu__big">{big.map(([href, label]) => <li key={href}><a href={href}>{label}</a></li>)}</ul>
          <ul className="menu__small">{small.map(([href, label]) => <li key={href}><a href={href}>{label}</a></li>)}</ul>
          <a className="btn" href={wa[0]}>{wa[1]}</a>
        </nav>
      </dialog>
    </>
  );
}
