"use client";
// All motion for a page. Motion (the Framer Motion engine) handles entrances and the mouse;
// GSAP handles scroll scenes (ScrollTrigger) and letter reveals (SplitText).
// With prefers-reduced-motion everything is shown still.
import { useEffect } from "react";
import { animate, scroll, inView, hover, press } from "motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

export default function Effects() {
  useEffect(() => {
    const root = document.documentElement;
    const rm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = matchMedia("(hover:hover) and (pointer:fine)").matches;
    const comma = root.lang !== "en";
    const stops = [];
    const add = (fn) => fn && stops.push(fn);
    const on = (el, ev, fn, opt) => { el.addEventListener(ev, fn, opt); stops.push(() => el.removeEventListener(ev, fn, opt)); };

    const nav = document.getElementById("nav");
    const hero = document.querySelector(".hero");
    const pin = document.querySelector(".pin");
    const fw = document.querySelector(".foot__word");
    const cur = document.querySelector(".cur");
    const sp = document.querySelector(".state p");

    // statement: one span per word
    let words = [];
    if (sp && !sp.dataset.split) {
      const sw = (n) => {
        if (n.nodeType === 3) {
          const f = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach((t) => {
            if (!t) return;
            if (/^\s+$/.test(t)) { f.append(t); return; }
            const s = document.createElement("span"); s.className = "sw"; s.textContent = t; f.append(s);
          });
          n.replaceWith(f);
        } else [...n.childNodes].forEach(sw);
      };
      [...sp.childNodes].forEach(sw);
      sp.dataset.split = "1";
    }
    if (sp) words = [...sp.querySelectorAll(".sw")];

    // tag what rises and what opens
    const tag = (sel, attr) => document.querySelectorAll(sel).forEach((el) => {
      el.setAttribute(attr, "");
      const sib = [...el.parentElement.children].filter((c) => c.matches(sel));
      el.style.setProperty("--i", Math.max(0, sib.indexOf(el)));
    });
    tag(".care__item, .fact, .sec__head, .cat, .card__name, .card__row, table tr, details, .foot__cta, .foot__cols > div, .vs > div:last-child > *, .faq > div:first-child, .filters, .rvw, .order__head, .order__form", "data-rv");
    tag(".card__img, .gift > a, .vs__img, .rev__img, .cat__disc", "data-pic");
    const idx = (el) => +el.style.getPropertyValue("--i") || 0;

    const solid = () => nav && nav.classList.toggle("is-solid", scrollY > 40);
    solid();
    on(window, "scroll", solid, { passive: true });

    if (rm) {
      root.classList.remove("mo");
      return () => stops.forEach((f) => f());
    }

    const expo = [0.19, 1, 0.22, 1];
    const soft = { type: "spring", visualDuration: 0.5, bounce: 0.15 };

    // blocks rise into place
    document.querySelectorAll("[data-rv]").forEach((el) => add(inView(el, () => {
      el.classList.add("in");
      animate(el, { opacity: [0, 1], y: [28, 0] }, { type: "spring", visualDuration: 0.9, bounce: 0, delay: idx(el) * 0.08 });
    }, { margin: "0px 0px -8% 0px", amount: 0.05 })));

    // pictures open like a lid; watch the parent because a clipped picture has no area
    const groups = new Map();
    document.querySelectorAll("[data-pic]").forEach((el) => {
      const p = el.parentElement;
      groups.has(p) ? groups.get(p).push(el) : groups.set(p, [el]);
    });
    groups.forEach((els, p) => add(inView(p, () => els.forEach((el) => {
      const d = idx(el) * 0.09, img = el.querySelector("img"), par = el.matches(".gift > a, .vs__img");
      animate(el, { clipPath: ["inset(100% 0% 0% 0%)", "inset(0% 0% 0% 0%)"] }, { duration: 1.3, ease: expo, delay: d });
      if (img) animate(img, { scale: [1.18, par ? 1.12 : 1] }, { duration: 1.6, ease: expo, delay: d });
    }), { amount: 0.05 })));

    // gift and stone photos drift slower than the page
    document.querySelectorAll(".gift > a img, .vs__img img").forEach((img) =>
      add(scroll(animate(img, { y: ["-5%", "5%"] }, { ease: "linear" }), { target: img.parentElement, offset: ["start end", "end start"] })));

    // statement lights up word by word
    if (sp && words.length) add(scroll((p) => {
      const n = Math.round(p * words.length);
      words.forEach((w, k) => w.classList.toggle("on", k < n));
    }, { target: sp, offset: ["start 85%", "end 50%"] }));

    // footer name slides in
    if (fw) add(scroll(animate(fw, { x: ["-6vw", "0vw"] }, { ease: "linear" }), { target: fw, offset: ["start end", "start start"] }));

    // buttons give under the finger; cards lift; category photos lean in
    add(press(".btn", (el) => {
      animate(el, { scale: 0.97 }, { type: "spring", stiffness: 700, damping: 35 });
      return () => animate(el, { scale: 1 }, { type: "spring", stiffness: 500, damping: 22 });
    }));
    add(hover(".card", (el) => { animate(el, { y: -8 }, soft); return () => animate(el, { y: 0 }, soft); }));
    add(hover(".cat", (el) => {
      const im = el.querySelector("img");
      animate(im, { scale: 1.06 }, soft);
      return () => animate(im, { scale: 1 }, soft);
    }));

    if (fine) {
      // main order buttons pull toward the cursor
      document.querySelectorAll(".hero__cta .btn:first-child, .foot__cta .btn").forEach((b) => {
        on(b, "pointermove", (e) => {
          const r = b.getBoundingClientRect();
          animate(b, { x: (e.clientX - r.left - r.width / 2) * 0.22, y: (e.clientY - r.top - r.height / 2) * 0.32 }, { type: "spring", stiffness: 300, damping: 20, mass: 0.6 });
        });
        on(b, "pointerleave", () => animate(b, { x: 0, y: 0 }, { type: "spring", stiffness: 220, damping: 14, mass: 0.6 }));
      });
      // light follows the mouse in the hero and in each fact
      if (hero) {
        on(hero, "pointermove", (e) => {
          const r = hero.getBoundingClientRect();
          hero.style.setProperty("--mx", e.clientX - r.left + "px");
          hero.style.setProperty("--my", e.clientY - r.top + "px");
          hero.style.setProperty("--lo", 1);
        });
        on(hero, "pointerleave", () => hero.style.setProperty("--lo", 0));
      }
      document.querySelectorAll(".fact").forEach((f) => on(f, "pointermove", (e) => {
        const r = f.getBoundingClientRect();
        f.style.setProperty("--x", e.clientX - r.left + "px");
        f.style.setProperty("--y", e.clientY - r.top + "px");
      }));
      // silver ring cursor
      if (cur) {
        let shown = false, big = false;
        on(window, "pointermove", (e) => {
          if (!shown) { animate(cur, { x: e.clientX, y: e.clientY }, { duration: 0 }); animate(cur, { opacity: 0.8 }, { duration: 0.3 }); shown = true; }
          else animate(cur, { x: e.clientX, y: e.clientY }, { type: "spring", stiffness: 520, damping: 42, mass: 0.4 });
          const b = !!e.target.closest("a,button,summary");
          if (b !== big) { big = b; animate(cur, { scale: b ? 1.9 : 1 }, { type: "spring", visualDuration: 0.35, bounce: 0.2 }); }
        }, { passive: true });
        on(document, "pointerleave", () => { animate(cur, { opacity: 0 }, { duration: 0.3 }); shown = false; });
      }
    }

    // FAQ answers settle in when opened
    document.querySelectorAll("details").forEach((d) => on(d, "toggle", () => {
      if (d.open) animate(d.querySelector("p"), { opacity: [0, 1], y: [-8, 0] }, soft);
    }));

    // ---------- GSAP scenes
    const ctx = gsap.context(() => {});
    const mm = gsap.matchMedia();
    let cancelled = false;

    mm.add("(min-width: 601px)", () => {
      if (!pin || !hero) return;
      gsap.set(hero, { "--p": 0 });
      gsap.to(hero, { "--p": 1, ease: "none", scrollTrigger: { trigger: pin, start: "top top", end: "bottom bottom", scrub: 0.8 } });
      return () => hero.style.removeProperty("--p");
    });

    // Opened with an address like /ru#order: ScrollTrigger measures the page and adds room for
    // the pinned row, which used to leave the visitor at the top. Go to the section once it is done,
    // unless they already started scrolling or came back with the browser's Back button.
    let moved = performance.getEntriesByType("navigation")[0]?.type === "back_forward";
    ["wheel", "touchmove", "keydown", "pointerdown"].forEach((ev) => on(window, ev, () => { moved = true; }, { passive: true }));
    const toHash = () => {
      if (moved || cancelled || !location.hash) return;
      document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView({ behavior: "instant" });
    };
    if (document.readyState !== "complete") on(window, "load", () => setTimeout(toHash, 60));
    // links to a section of the page you are on glide
    on(document, "click", (e) => {
      const a = e.target.closest?.("a[href*='#']");
      if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const u = new URL(a.href);
      const to = u.pathname === location.pathname && u.hash && document.getElementById(u.hash.slice(1));
      if (!to) return;
      e.preventDefault();
      history.pushState(null, "", u.hash);
      to.scrollIntoView({ behavior: "smooth" });
    });

    document.fonts.ready.then(() => {
      if (cancelled) return;
      ctx.add(() => {
        // section titles: letters rise out of each line
        document.querySelectorAll("h1.page-h, h2.disp").forEach((h2) => SplitText.create(h2, {
          type: "lines,words,chars", mask: "lines", linesClass: "ln", charsClass: "ch", autoSplit: true,
          onSplit(self) {
            h2.classList.add("split");
            return gsap.from(self.chars, { yPercent: 115, duration: 1.25, ease: "expo.out", stagger: 0.022, scrollTrigger: { trigger: h2, start: "top 88%", once: true } });
          },
        }));

        // facts: hairlines draw, numbers count up, hallmark traces, gauge and segments fill
        const facts = document.querySelector(".facts");
        if (facts) {
          const tl = gsap.timeline({ paused: true, defaults: { ease: "expo.out" } });
          tl.fromTo(facts, { "--l": 0 }, { "--l": 1, duration: 1.4 }, 0)
            .from(facts.querySelectorAll(".hall rect"), { strokeDashoffset: 1, duration: 2.2, stagger: 0.25, ease: "power2.inOut" }, 0.1)
            .from(facts.querySelectorAll(".pct i, .gauge__bar i"), { scaleX: 0, duration: 1.8, ease: "power3.inOut" }, 0.35)
            .from(facts.querySelectorAll(".gauge__spark"), { left: "0%", opacity: 0, duration: 1.8, ease: "power3.inOut" }, 0.35)
            .from(facts.querySelectorAll(".gauge__ticks i"), { scaleY: 0, transformOrigin: "50% 100%", duration: 0.6, stagger: 0.04 }, 0.2)
            .from(facts.querySelectorAll(".chips em"), { opacity: 0, y: 8, duration: 0.9, stagger: 0.12 }, 0.5)
            .from(facts.querySelectorAll(".segs i"), { scaleX: 0, transformOrigin: "0 50%", opacity: 0.2, duration: 0.7, stagger: 0.14, ease: "power2.out" }, 0.5)
            .from(facts.querySelectorAll(".seal"), { opacity: 0, scale: 0.7, duration: 1.4 }, 0.3);
          facts.querySelectorAll("[data-count]").forEach((el) => {
            const to = +el.dataset.count, dec = +el.dataset.dec, o = { v: 0 };
            const fmt = (v) => { const s = v.toFixed(dec); return comma ? s.replace(".", ",") : s; };
            el.textContent = fmt(0);
            tl.to(o, { v: to, duration: 2, ease: "power3.out", onUpdate: () => { el.textContent = fmt(o.v); } }, 0.15);
          });
          ScrollTrigger.create({ trigger: facts, start: "top 78%", once: true, onEnter: () => tl.play() });
        }
      });

      // new arrivals: on desktop the row pins and slides sideways
      mm.add("(min-width: 981px)", () => {
        const lane = document.querySelector("#new .lane");
        if (!lane) return;
        root.classList.add("gs-lane");
        const row = lane.querySelector(".grid4"), bar = lane.querySelector(".lane__bar i"), cnt = lane.querySelector(".lane__count b");
        const n = row.children.length;
        const dist = () => Math.max(0, row.scrollWidth - lane.clientWidth);
        const tl = gsap.timeline({ scrollTrigger: { trigger: lane, start: "center center", end: () => "+=" + dist(), pin: lane, scrub: 0.8, invalidateOnRefresh: true,
          onUpdate: (st) => { if (cnt) cnt.textContent = String(1 + Math.round(st.progress * (n - 1))).padStart(2, "0"); } } });
        tl.to(row, { x: () => -dist(), ease: "none" }, 0).to(bar, { scaleX: 1, ease: "none" }, 0);
        return () => root.classList.remove("gs-lane");
      });
      ScrollTrigger.refresh();
      toHash();
    });

    return () => {
      cancelled = true;
      stops.forEach((f) => { try { f(); } catch {} });
      mm.revert();
      ctx.revert();
    };
  }, []);
  return null;
}
