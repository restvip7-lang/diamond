"use client";
import { useEffect, useRef, useState } from "react";
import OrderForm from "./OrderForm";
import { waLink } from "@/lib/site";

// Size, "Order" (opens a two-field form right here) and WhatsApp with the piece already written in.
export default function BuyPanel({ lang, slug, name, price, sizes, sizeLabel, url, t, order, hello }) {
  const [size, setSize] = useState("");
  const [open, setOpen] = useState(false);
  const [bar, setBar] = useState(false);
  const cta = useRef(null);
  const form = useRef(null);

  // phone: once the buttons scroll away, a thin bar keeps "Order" within reach
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setBar(!e.isIntersecting), { rootMargin: "0px 0px 100000px 0px" }); // only "above the screen" counts
    io.observe(cta.current);
    return () => io.disconnect();
  }, []);

  const start = () => {
    setOpen(true);
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    requestAnimationFrame(() => {
      form.current?.scrollIntoView({ block: "center", behavior: calm ? "auto" : "smooth" });
      form.current?.querySelector("input")?.focus({ preventScroll: true });
    });
  };
  const show = (s) => (lang === "en" ? s : s.replace(".", ","));
  const wa = waLink(`${hello}: ${name}${size ? `, ${t.sizeWord} ${show(size)}` : ""}${price ? `, ${price}` : ""}. ${url}`);

  return (
    <div className="buy">
      {sizes && (
        <div>
          <fieldset className="chips-f">
            <legend>{sizeLabel}</legend>
            <div className="chips-f__row">
              {[...sizes, ""].map((s) => (
                <label key={s || "none"} className="chip">
                  <input type="radio" name="size" value={s} checked={size === s} onChange={() => setSize(s)} />
                  <span>{s ? show(s) : t.sizeSkip}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <a className="txt" href={`/${lang}/size`}>{t.sizeHelp}</a>
        </div>
      )}
      <div className="buy__cta" ref={cta}>
        <button type="button" className="btn btn--full" aria-expanded={open} onClick={start}>{t.buy}</button>
        <a className="btn" href={wa}>{t.wa}</a>
      </div>
      {open && (
        <div className="buy__form" ref={form}>
          <h2>{t.formTitle}</h2>
          <OrderForm lang={lang} t={{ order }} waHref={wa} fixed={slug} size={size} />
        </div>
      )}
      <div className={`bar${bar ? " on" : ""}`}>
        <p>{name}<span>{price}</span></p>
        <button type="button" className="btn btn--full" onClick={start}>{t.buy}</button>
      </div>
    </div>
  );
}
