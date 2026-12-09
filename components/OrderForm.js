"use client";

import { useEffect, useRef, useState } from "react";
import { normalizePhone, cleanName } from "@/lib/order";

// One order form: product, name, phone. The server sends it to Telegram (app/api/order).
// Any link with data-order="<slug>" (product cards) picks the product and scrolls here.
export default function OrderForm({ lang, t, products, waHref }) {
  const o = t.order;
  const [product, setProduct] = useState("");
  const [errors, setErrors] = useState({});
  const [state, setState] = useState("idle"); // idle | sending | done | failed
  const started = useRef(0);
  const formRef = useRef(null);
  const nameRef = useRef(null);

  useEffect(() => {
    started.current = Date.now();
    const fromUrl = new URLSearchParams(window.location.search).get("item");
    if (fromUrl && products.some((p) => p.slug === fromUrl)) setProduct(fromUrl);

    const onClick = (e) => {
      const a = e.target.closest?.("a[data-order]");
      if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
      e.preventDefault();
      setProduct(a.dataset.order);
      setState((s) => (s === "done" ? "idle" : s));
      document.getElementById("order")?.scrollIntoView({ behavior: "smooth", block: "start" });
      setTimeout(() => nameRef.current?.focus({ preventScroll: true }), 700);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [products]);

  async function submit(e) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const next = {};
    if (!cleanName(f.get("name"))) next.name = true;
    if (!normalizePhone(f.get("phone"))) next.phone = true;
    setErrors(next);
    if (next.name || next.phone) {
      e.currentTarget.querySelector(next.name ? "#o-name" : "#o-phone")?.focus();
      return;
    }
    setState("sending");
    try {
      const r = await fetch("/api/order", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          product,
          name: f.get("name"),
          phone: f.get("phone"),
          company: f.get("company"),
          lang,
          elapsed: Date.now() - started.current,
        }),
      });
      const data = await r.json().catch(() => ({}));
      if (data.ok) {
        setState("done");
        formRef.current?.reset();
        setProduct("");
      } else if (data.errors) {
        setErrors(data.errors);
        setState("idle");
      } else {
        setState("failed");
      }
    } catch {
      setState("failed");
    }
  }

  if (state === "done") {
    return (
      <div className="order__done" role="status">
        <svg className="spark" aria-hidden="true"><use href="#sp" /></svg>
        <p className="disp">{o.okTitle}</p>
        <p className="lead">{o.ok}</p>
        <button type="button" className="link" onClick={() => { started.current = Date.now(); setState("idle"); }}>{o.again}</button>
      </div>
    );
  }

  return (
    <form ref={formRef} className="order__form" onSubmit={submit} noValidate>
      <div className="field">
        <label htmlFor="o-product">{o.product}</label>
        <div className="field__select">
          <select id="o-product" name="product" value={product} onChange={(e) => setProduct(e.target.value)}>
            <option value="">{o.other}</option>
            {products.map((p) => (
              <option key={p.slug} value={p.slug}>{p.price ? `${p.name} · ${p.price}` : p.name}</option>
            ))}
          </select>
        </div>
      </div>
      <div className="field">
        <label htmlFor="o-name">{o.name}</label>
        <input
          ref={nameRef} id="o-name" name="name" type="text" autoComplete="name" maxLength={60} required
          aria-invalid={errors.name || undefined} aria-describedby={errors.name ? "o-name-err" : undefined}
          onInput={() => errors.name && setErrors((x) => ({ ...x, name: false }))}
        />
        {errors.name && <p className="field__err" id="o-name-err">{o.errName}</p>}
      </div>
      <div className="field">
        <label htmlFor="o-phone">{o.phone}</label>
        <input
          id="o-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="+7 7__ ___ __ __" maxLength={20} required
          aria-invalid={errors.phone || undefined} aria-describedby={errors.phone ? "o-phone-err" : undefined}
          onInput={() => errors.phone && setErrors((x) => ({ ...x, phone: false }))}
        />
        {errors.phone && <p className="field__err" id="o-phone-err">{o.errPhone}</p>}
      </div>
      <div className="field--trap" aria-hidden="true">
        <label htmlFor="o-company">Company</label>
        <input id="o-company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="order__send">
        <button className="btn" type="submit" disabled={state === "sending"}>
          {state === "sending" ? o.sending : o.submit}
          <svg aria-hidden="true"><use href="#ar" /></svg>
        </button>
        <p className="order__note">{o.consent}</p>
      </div>
      <p className="order__fail" role="alert">
        {state === "failed" && <>{o.errSend} <a href={waHref}>WhatsApp</a></>}
      </p>
    </form>
  );
}
