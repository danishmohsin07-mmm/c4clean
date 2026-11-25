/* Page-level motion: runs once per route, returns a cleanup that undoes everything it did.
   Ported 1:1 from the original static site's main.js. */
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { COVERAGE_CITIES } from "./content";
import { smooth } from "./smooth";

gsap.registerPlugin(ScrollTrigger, SplitText);

type Opts = { reduce: boolean; fine: boolean; firstVisit: boolean };
type El = HTMLElement;

const $ = <T extends Element = El>(s: string, c: ParentNode = document) => c.querySelector<T>(s);
const $$ = <T extends Element = El>(s: string, c: ParentNode = document) => Array.from(c.querySelectorAll<T>(s));
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

export function initPageFx({ reduce, fine, firstVisit }: Opts) {
  const offs: (() => void)[] = [];
  const intro: (() => void)[] = [];
  const on = (t: EventTarget, type: string, fn: EventListenerOrEventListenerObject, o?: AddEventListenerOptions | boolean) => {
    t.addEventListener(type, fn, o);
    offs.push(() => t.removeEventListener(type, fn, o));
  };
  const tick = (fn: gsap.TickerCallback) => {
    gsap.ticker.add(fn);
    offs.push(() => gsap.ticker.remove(fn));
  };
  const timers: number[] = [];
  const later = (fn: () => void, ms: number) => timers.push(window.setTimeout(fn, ms));
  const added: Element[] = [];
  const mms: gsap.MatchMedia[] = [];

  const ctx = gsap.context(() => {
    /* ---------- magnetic / spotlight / tilt ---------- */
    if (fine && !reduce) {
      $$(".btn, .rbtn, .burger, .logo__mark").forEach((el) => {
        const mx = gsap.quickTo(el, "x", { duration: 0.6, ease: "elastic.out(1,.5)" });
        const my = gsap.quickTo(el, "y", { duration: 0.6, ease: "elastic.out(1,.5)" });
        on(el, "pointermove", ((e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          mx((e.clientX - r.left - r.width / 2) * 0.3);
          my((e.clientY - r.top - r.height / 2) * 0.4);
        }) as EventListener);
        on(el, "pointerleave", () => { mx(0); my(0); });
      });
      $$(".spot").forEach((el) => {
        on(el, "pointermove", ((e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          el.style.setProperty("--mx", e.clientX - r.left + "px");
          el.style.setProperty("--my", e.clientY - r.top + "px");
        }) as EventListener);
      });
      $$("[data-tilt]").forEach((el) => {
        gsap.set(el, { transformPerspective: 900 });
        const rx = gsap.quickTo(el, "rotationX", { duration: 0.6 });
        const ry = gsap.quickTo(el, "rotationY", { duration: 0.6 });
        on(el, "pointermove", ((e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          ry(((e.clientX - r.left) / r.width - 0.5) * 10);
          rx(-((e.clientY - r.top) / r.height - 0.5) * 10);
        }) as EventListener);
        on(el, "pointerleave", () => { rx(0); ry(0); });
      });
    }

    /* ---------- marquees ---------- */
    $$("[data-marquee]").forEach((m) => {
      const track = $(".marquee__track", m)!;
      const w = track.getBoundingClientRect().width;
      if (!w) return;
      const copies = Math.ceil(window.innerWidth / w) + 1;
      for (let i = 0; i < copies; i++) {
        const c = track.cloneNode(true) as El;
        c.setAttribute("aria-hidden", "true");
        m.appendChild(c);
        added.push(c);
      }
      if (reduce) return;
      const dir = m.getAttribute("data-marquee") === "r" ? 1 : -1;
      const speed = parseFloat(m.getAttribute("data-speed") || "70");
      const tracks = $$(".marquee__track", m);
      let x = dir === 1 ? -w : 0, boost = 0, active = false;
      ScrollTrigger.create({
        trigger: m, start: "top bottom", end: "bottom top",
        onToggle: (s) => { active = s.isActive; },
        onUpdate: (s) => { boost = clamp(s.getVelocity() / 260, -14, 14); },
      });
      tick((_t, dt) => {
        if (!active) return;
        boost *= 0.92;
        x += dir * ((speed * dt) / 1000) * (1 + Math.abs(boost)) * (boost * dir < -0.4 ? -1 : 1);
        if (x <= -w) x += w;
        if (x > 0) x -= w;
        for (const t of tracks) t.style.transform = `translate3d(${x}px,0,0)`;
      });
      offs.push(() => tracks.forEach((t) => (t.style.transform = "")));
    });

    /* ---------- text + scroll reveals ---------- */
    if (!reduce) {
      $$("[data-split]").forEach((el) => {
        const now = el.hasAttribute("data-now");
        if (now) gsap.set(el, { autoAlpha: 0 });
        SplitText.create(el, {
          type: "lines", mask: "lines", linesClass: "split-l", autoSplit: true,
          onSplit(self) {
            if (now) {
              const tw = gsap.from(self.lines, { yPercent: 110, rotation: 3, transformOrigin: "0 100%", duration: 1.2, stagger: 0.09, paused: true });
              intro.push(() => { gsap.set(el, { autoAlpha: 1 }); tw.play(); });
              return tw;
            }
            return gsap.from(self.lines, {
              yPercent: 110, rotation: 3, transformOrigin: "0 100%", duration: 1.2, stagger: 0.09,
              scrollTrigger: { trigger: el, start: "top 88%", once: true },
            });
          },
        });
      });
      $$("[data-words]").forEach((el) => {
        const s = SplitText.create(el, { type: "words", wordsClass: "w" });
        gsap.fromTo(s.words, { opacity: 0.14 }, { opacity: 1, stagger: 0.1, ease: "none", scrollTrigger: { trigger: el, start: "top 78%", end: "bottom 45%", scrub: 0.6 } });
      });
      if ($$("[data-reveal]").length) gsap.set("[data-reveal]", { opacity: 0, y: 46 });
      if ($$("[data-reveal]").length) ScrollTrigger.batch("[data-reveal]", {
        start: "top 90%", once: true,
        onEnter: (els) => { gsap.to(els, { opacity: 1, y: 0, duration: 1.1, stagger: 0.08, overwrite: true }); },
      });
      $$("[data-clip]").forEach((el) => {
        const img = $("img", el);
        gsap.fromTo(el, { clipPath: "inset(100% 0 0 0 round 24px)" }, {
          clipPath: "inset(0% 0 0 0 round 24px)", duration: 1.5, ease: "expo.inOut",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
          onComplete: () => { el.style.clipPath = ""; },
        });
        if (img) gsap.from(img, { scale: 1.35, duration: 1.9, scrollTrigger: { trigger: el, start: "top 90%", once: true } });
      });
      $$("[data-parallax]").forEach((el) => {
        const v = parseFloat(el.getAttribute("data-parallax") || "0");
        gsap.fromTo(el, { yPercent: -v * 50 }, { yPercent: v * 50, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true } });
      });
      $$("[data-count]").forEach((el) => {
        const end = parseFloat(el.getAttribute("data-count") || "0");
        const suf = el.getAttribute("data-suffix") || "";
        const o = { v: 0 };
        el.textContent = "0" + suf;
        gsap.to(o, { v: end, duration: 2.2, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 90%", once: true }, onUpdate: () => { el.textContent = Math.round(o.v) + suf; } });
        offs.push(() => { el.textContent = end + suf; });
      });
      $$(".ticks").forEach((ul) => {
        ScrollTrigger.create({
          trigger: ul, start: "top 85%", once: true,
          onEnter: () => {
            $$("li", ul).forEach((li, i) => later(() => li.classList.add("is-in"), i * 90));
            gsap.from($$("li", ul), { opacity: 0, x: -18, stagger: 0.09, duration: 0.8 });
          },
        });
      });
    } else {
      $$(".ticks li").forEach((li) => li.classList.add("is-in"));
    }

    /* ---------- hero ---------- */
    const hero = $(".hero");
    if (hero && !reduce) {
      gsap.set(".hero .eyebrow, .hero__lede, .hero__cta > *, .hero__meta > *", { opacity: 0, y: 30 });
      gsap.set(".hero__panel", { clipPath: "inset(100% 0 0 0)" });
      gsap.set(".badge", { scale: 0, rotation: -120 });
      intro.push(() => {
        gsap.to(".hero .eyebrow, .hero__lede, .hero__cta > *, .hero__meta > *", { opacity: 1, y: 0, stagger: 0.07, delay: 0.25 });
        gsap.to(".hero__panel", { clipPath: "inset(0% 0 0 0)", duration: 1.5, ease: "expo.inOut", delay: 0.1, clearProps: "clipPath" });
        gsap.to(".badge", { scale: 1, rotation: 0, duration: 1.2, delay: 0.9, ease: "back.out(1.6)" });
      });
      gsap.to(".hero__copy", { yPercent: -12, ease: "none", scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true } });

      const cv = $<HTMLCanvasElement>(".hero__dust", hero);
      if (cv) {
        const c2 = cv.getContext("2d")!;
        let W = 0, H = 0, mx = -999, my = -999, vis = true;
        const N = window.innerWidth < 700 ? 36 : 90;
        const size = () => { W = cv.width = hero.offsetWidth; H = cv.height = hero.offsetHeight; };
        size();
        on(window, "resize", size);
        const P = Array.from({ length: N }, () => ({
          x: Math.random() * W, y: Math.random() * H, r: Math.random() * 2.2 + 0.5,
          vx: (Math.random() - 0.5) * 0.25, vy: -Math.random() * 0.3 - 0.05, a: Math.random() * 0.5 + 0.15, l: Math.random() < 0.25,
        }));
        on(hero, "pointermove", ((e: PointerEvent) => { const r = hero.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; }) as EventListener, { passive: true });
        ScrollTrigger.create({ trigger: hero, start: "top bottom", end: "bottom top", onToggle: (s) => { vis = s.isActive; } });
        tick(() => {
          if (!vis) return;
          c2.clearRect(0, 0, W, H);
          for (const p of P) {
            const dx = p.x - mx, dy = p.y - my, d = dx * dx + dy * dy;
            if (d < 22500) { const f = (1 - d / 22500) * 1.6, dd = Math.sqrt(d) || 1; p.x += (dx / dd) * f; p.y += (dy / dd) * f; }
            p.x += p.vx; p.y += p.vy;
            if (p.y < -5) { p.y = H + 5; p.x = Math.random() * W; }
            if (p.x < -5) p.x = W + 5;
            if (p.x > W + 5) p.x = -5;
            c2.globalAlpha = p.a;
            c2.fillStyle = p.l ? "#DEFF12" : "#f1f0e8";
            c2.beginPath(); c2.arc(p.x, p.y, p.r, 0, 6.283); c2.fill();
          }
        });
      }
    }

    /* ---------- wipe-to-clean ---------- */
    $$("[data-wipe]").forEach((box) => {
      const cv = $<HTMLCanvasElement>("canvas", box)!, c2 = cv.getContext("2d")!, out = $(".wipe__hud b", box);
      const G = 16;
      let W = 0, H = 0, cells = new Uint8Array(G * G), cleared = 0, last: { x: number; y: number } | null = null, done = false;
      const paint = () => {
        W = cv.width = Math.round(box.clientWidth);
        H = cv.height = Math.round(box.clientHeight);
        if (!W || !H) return;
        c2.globalCompositeOperation = "source-over";
        const g = c2.createLinearGradient(0, 0, W, H);
        g.addColorStop(0, "rgba(176,164,140,.93)"); g.addColorStop(0.5, "rgba(150,140,122,.9)"); g.addColorStop(1, "rgba(120,112,98,.95)");
        c2.fillStyle = g; c2.fillRect(0, 0, W, H);
        for (let i = 0; i < 2600; i++) {
          c2.fillStyle = Math.random() < 0.5 ? `rgba(255,250,235,${Math.random() * 0.22})` : `rgba(40,34,26,${Math.random() * 0.2})`;
          const s = Math.random() * 2.4 + 0.4;
          c2.fillRect(Math.random() * W, Math.random() * H, s, s);
        }
        for (let j = 0; j < 14; j++) {
          c2.strokeStyle = `rgba(255,250,235,${Math.random() * 0.08 + 0.03})`;
          c2.lineWidth = Math.random() * 26 + 6; c2.lineCap = "round";
          c2.beginPath();
          const y = Math.random() * H;
          c2.moveTo(-20, y);
          c2.bezierCurveTo(W * 0.3, y + 60 - Math.random() * 120, W * 0.7, y + 60 - Math.random() * 120, W + 20, y + 40 - Math.random() * 80);
          c2.stroke();
        }
        cells = new Uint8Array(G * G); cleared = 0; done = false; last = null;
        box.classList.remove("is-clean");
        if (out) out.textContent = "0%";
      };
      const finish = () => {
        done = true;
        box.classList.add("is-clean", "is-touched");
        if (out) out.textContent = "100%";
        gsap.to(cv, { opacity: 0, duration: 0.9, ease: "power2.out" });
      };
      const mark = (x: number, y: number, r: number) => {
        if (done) return;
        const cw = W / G, ch = H / G;
        const a = Math.floor((x - r * 0.8) / cw), b = Math.floor((x + r * 0.8) / cw), c = Math.floor((y - r * 0.8) / ch), d = Math.floor((y + r * 0.8) / ch);
        for (let i = Math.max(0, a); i <= Math.min(G - 1, b); i++)
          for (let j = Math.max(0, c); j <= Math.min(G - 1, d); j++)
            if (!cells[j * G + i]) { cells[j * G + i] = 1; cleared++; }
        const pct = Math.round((cleared / (G * G)) * 100);
        if (out) out.textContent = pct + "%";
        if (pct >= 82) finish();
      };
      const stroke = (x0: number, y0: number, x1: number, y1: number, r: number) => {
        c2.globalCompositeOperation = "destination-out";
        c2.lineCap = "round"; c2.lineJoin = "round"; c2.lineWidth = r * 2; c2.strokeStyle = "#000";
        c2.shadowColor = "#000"; c2.shadowBlur = r * 0.5;
        c2.beginPath(); c2.moveTo(x0, y0); c2.lineTo(x1, y1); c2.stroke(); c2.shadowBlur = 0;
        const steps = Math.max(1, Math.round(Math.hypot(x1 - x0, y1 - y0) / (r * 0.6)));
        for (let i = 0; i <= steps; i++) mark(x0 + ((x1 - x0) * i) / steps, y0 + ((y1 - y0) * i) / steps, r);
      };
      const pos = (e: PointerEvent) => { const r = cv.getBoundingClientRect(); return { x: ((e.clientX - r.left) * W) / r.width, y: ((e.clientY - r.top) * H) / r.height }; };
      on(box, "pointermove", ((e: PointerEvent) => {
        if (done) return;
        const p = pos(e), r = Math.max(34, W * 0.11);
        if (last) { box.classList.add("is-touched"); stroke(last.x, last.y, p.x, p.y, r); }
        last = p;
      }) as EventListener, { passive: true });
      ["pointerleave", "pointercancel", "pointerup"].forEach((ev) => on(box, ev, () => { last = null; }));
      const again = $("[data-wipe-reset]", box);
      if (again) on(again, "click", () => { gsap.set(cv, { opacity: 1 }); paint(); });
      paint();
      let rt = 0;
      on(window, "resize", () => { clearTimeout(rt); rt = window.setTimeout(() => { if (!done && Math.abs(box.clientWidth - W) > 4) paint(); }, 200); });
      offs.push(() => { clearTimeout(rt); box.classList.remove("is-clean", "is-touched"); cv.style.opacity = ""; });
      if (!reduce) {
        const o = { t: 0 };
        let px: number | null = null, py = 0;
        gsap.to(o, {
          t: 1, duration: 1.5, delay: firstVisit ? 3.1 : 1.5, ease: "power2.inOut",
          onUpdate: () => {
            if (box.classList.contains("is-touched")) return;
            const x = W * (0.12 + 0.76 * o.t), y = H * (0.5 + Math.sin(o.t * Math.PI * 2) * 0.13);
            if (px != null) stroke(px, py, x, y, Math.max(30, W * 0.09));
            px = x; py = y;
          },
        });
      }
    });

    /* ---------- horizontal services ---------- */
    const hs = $("[data-hscroll]");
    if (hs) {
      const track = $(".hs__track", hs)!, bar = $(".hs__bar i", hs);
      const mm = gsap.matchMedia();
      mms.push(mm);
      mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
        hs.classList.add("is-pinned");
        const dist = () => Math.max(0, track.scrollWidth - window.innerWidth);
        const tw = gsap.to(track, {
          x: () => -dist(), ease: "none",
          scrollTrigger: {
            trigger: hs, start: "bottom bottom", end: () => "+=" + dist(), pin: true, scrub: 0.8, invalidateOnRefresh: true, anticipatePin: 1,
            onUpdate: (s) => { if (bar) bar.style.transform = `scaleX(${s.progress})`; },
          },
        });
        $$(".scard", track).forEach((c) => {
          const img = $("img", c);
          if (!img) return;
          gsap.fromTo(img, { xPercent: -5 }, { xPercent: 5, ease: "none", scrollTrigger: { trigger: c, containerAnimation: tw, start: "left right", end: "right left", scrub: true } });
        });
        return () => { hs.classList.remove("is-pinned"); gsap.set(track, { clearProps: "transform" }); };
      });
    }

    /* ---------- process rail ---------- */
    const list = $(".proc__list");
    if (list) {
      if (reduce) $$(".step", list).forEach((s) => s.classList.add("is-on"));
      else {
        gsap.to(".proc__rail i", { scaleY: 1, ease: "none", scrollTrigger: { trigger: list, start: "top 65%", end: "bottom 65%", scrub: true } });
        $$(".step", list).forEach((s) =>
          ScrollTrigger.create({ trigger: s, start: "top 65%", onEnter: () => s.classList.add("is-on"), onLeaveBack: () => s.classList.remove("is-on") })
        );
      }
    }

    /* ---------- coverage constellation ---------- */
    const svg = $<SVGSVGElement>("#cover-svg");
    if (svg) {
      const NS = "http://www.w3.org/2000/svg", VW = 640, VH = 560;
      const px = (lon: number) => 50 + ((lon - 61.5) / (76.2 - 61.5)) * (VW - 120);
      const py = (lat: number) => 40 + ((37 - lat) / (37 - 24)) * (VH - 90);
      const mk = (n: string, a: Record<string, string | number>, p?: Element) => {
        const e = document.createElementNS(NS, n);
        for (const k in a) e.setAttribute(k, String(a[k]));
        if (p) p.appendChild(e);
        return e;
      };
      const root = mk("g", {}, svg);
      added.push(root);
      const grid = mk("g", { class: "grid" }, root);
      for (let gx = 20; gx < VW; gx += 24) for (let gy = 20; gy < VH; gy += 24) mk("circle", { cx: gx, cy: gy, r: 1 }, grid);
      const arcsG = mk("g", {}, root), ptsG = mk("g", {}, root), pulseG = mk("g", {}, root);
      const hq = COVERAGE_CITIES[0], hx = px(hq[1]), hy = py(hq[2]);
      const map = svg.parentElement!, cityList = $(".cities");
      const nodes: Record<string, { g: Element; arc: SVGPathElement | null }> = {};
      COVERAGE_CITIES.forEach((c, i) => {
        const [name, lon, lat, isHq] = c;
        const x = px(lon), y = py(lat);
        const g = mk("g", { class: "city" + (isHq ? " is-hq" : "") }, ptsG);
        let arc: SVGPathElement | null = null;
        mk("circle", { class: "ring", cx: x, cy: y, r: 5 }, g);
        mk("circle", { class: "dot", cx: x, cy: y, r: isHq ? 6 : 3.5 }, g);
        const left = ["Sialkot", "Lahore", "Gilgit", "Faisalabad"].includes(name);
        const t = mk("text", { x: x + (left ? -10 : 10), y: y + (name === "Faisalabad" ? 16 : name === "Lahore" ? -6 : 4), "text-anchor": left ? "end" : "start" }, g);
        t.textContent = name + (isHq ? " · HQ" : "");
        if (!isHq) {
          const mxp = (hx + x) / 2, myp = (hy + y) / 2, dx = x - hx, dy = y - hy, k = 0.22;
          arc = mk("path", { class: "arc", d: `M${hx} ${hy} Q${mxp - dy * k} ${myp + dx * k} ${x} ${y}` }, arcsG) as SVGPathElement;
          const len = arc.getTotalLength();
          if (!reduce) {
            const a = arc;
            gsap.fromTo(a, { strokeDasharray: len, strokeDashoffset: len }, { strokeDashoffset: 0, duration: 1.6, delay: i * 0.08, ease: "power2.inOut", scrollTrigger: { trigger: svg, start: "top 75%", once: true } });
            gsap.from(g, { opacity: 0, duration: 0.6, delay: 0.6 + i * 0.08, scrollTrigger: { trigger: svg, start: "top 75%", once: true } });
            const dot = mk("circle", { r: 2.6, fill: "#DEFF12", opacity: 0 }, pulseG);
            const o = { t: 0 };
            gsap.to(o, {
              t: 1, duration: 1.8 + Math.random() * 1.6, delay: 2 + Math.random() * 3, repeat: -1, repeatDelay: 1 + Math.random() * 3, ease: "power1.inOut",
              scrollTrigger: { trigger: svg, start: "top bottom", end: "bottom top", toggleActions: "play pause resume pause" },
              onUpdate: () => {
                const p = a.getPointAtLength(len * o.t);
                dot.setAttribute("cx", String(p.x)); dot.setAttribute("cy", String(p.y)); dot.setAttribute("opacity", String(Math.sin(o.t * Math.PI)));
              },
            });
          }
        }
        nodes[name] = { g, arc };
        if (cityList) {
          const b = document.createElement("button");
          b.type = "button"; b.textContent = name; b.setAttribute("data-city", name);
          cityList.appendChild(b);
          added.push(b);
        }
      });
      const focus = (name: string | null) => {
        map.classList.toggle("has-focus", !!name);
        for (const k in nodes) {
          const isOn = k === name;
          nodes[k].g.classList.toggle("is-on", isOn);
          nodes[k].arc?.classList.toggle("is-on", isOn);
        }
        if (cityList) $$("button", cityList).forEach((b) => b.classList.toggle("is-on", b.getAttribute("data-city") === name));
      };
      if (cityList) {
        const pick = (e: Event) => { const b = (e.target as El).closest("button"); if (b) focus(b.getAttribute("data-city")); };
        on(cityList, "pointerover", pick);
        on(cityList, "click", pick);
        on(cityList, "pointerleave", ((e: PointerEvent) => { if (e.pointerType === "mouse") focus(null); }) as EventListener);
      }
      offs.push(() => map.classList.remove("has-focus"));
    }

    /* ---------- testimonial stack ---------- */
    const st = $(".stack");
    if (st) {
      const cards = $$(".tcard", st), order = cards.slice(), cnt = $("[data-tcount]");
      let busy = false;
      const layout = (animate: boolean) => {
        order.forEach((c, i) => {
          const v: gsap.TweenVars = { x: 0, y: i * -16, scale: 1 - i * 0.05, rotation: i ? (i % 2 ? 2.5 : -2.5) : 0, zIndex: 10 - i, opacity: 1 };
          if (animate) gsap.to(c, { ...v, duration: 0.8 });
          else gsap.set(c, v);
        });
        if (cnt) cnt.textContent = `0${cards.indexOf(order[0]) + 1} / 0${cards.length}`;
      };
      const next = (dir = 1) => {
        if (busy) return;
        busy = true;
        const c = order.shift()!;
        gsap.to(c, {
          x: dir * (st.offsetWidth * 0.9 + 120), rotation: dir * 16, opacity: 0, duration: reduce ? 0 : 0.55, ease: "power2.in",
          onComplete: () => { order.push(c); gsap.set(c, { x: 0, y: -60, scale: 0.8, opacity: 0, zIndex: 0 }); layout(true); busy = false; },
        });
      };
      const prev = () => {
        if (busy) return;
        busy = true;
        const c = order.pop()!;
        order.unshift(c);
        gsap.fromTo(c, { x: -(st.offsetWidth + 120), rotation: -16, opacity: 0, zIndex: 20, scale: 1, y: 0 }, { x: 0, rotation: 0, opacity: 1, duration: reduce ? 0 : 0.7, onComplete: () => { layout(true); busy = false; } });
      };
      layout(false);
      const nb = $("[data-tnext]"), pb = $("[data-tprev]");
      if (nb) on(nb, "click", () => next(1));
      if (pb) on(pb, "click", prev);
      let sx: number | null = null, dx = 0, top: El | null = null;
      on(st, "pointerdown", ((e: PointerEvent) => { if (busy) return; sx = e.clientX; dx = 0; top = order[0]; }) as EventListener);
      on(window, "pointermove", ((e: PointerEvent) => { if (sx == null || !top) return; dx = e.clientX - sx; gsap.set(top, { x: dx, rotation: dx / 22 }); }) as EventListener, { passive: true });
      const end = () => {
        if (sx == null) return;
        sx = null;
        if (Math.abs(dx) > 70) next(dx > 0 ? 1 : -1);
        else if (top) gsap.to(top, { x: 0, rotation: 0, duration: 0.6, ease: "elastic.out(1,.6)" });
      };
      on(window, "pointerup", end);
      on(window, "pointercancel", end);
    }

    /* ---------- services stacking cards ---------- */
    const stackable = $(".stackable");
    if (stackable && !reduce) {
      const mm = gsap.matchMedia();
      mms.push(mm);
      mm.add("(min-width: 1000px) and (min-height: 760px)", () => {
        const cards = $$(".svc", stackable);
        cards.forEach((c, i) => {
          if (i === cards.length - 1) return;
          gsap.to(c, { scale: 0.9, filter: "brightness(.5)", ease: "none", scrollTrigger: { trigger: cards[i + 1], start: "top bottom", end: "top 92px", scrub: true } });
        });
      });
    }

    /* ---------- compare slider ---------- */
    $$(".cmp").forEach((c) => {
      const inp = $<HTMLInputElement>("input", c);
      if (!inp) return;
      const set = () => c.style.setProperty("--pos", inp.value + "%");
      on(inp, "input", set);
      set();
      if (!reduce) {
        const o = { v: 88 };
        inp.value = "88";
        set();
        gsap.to(o, { v: 38, duration: 2, ease: "expo.inOut", scrollTrigger: { trigger: c, start: "top 70%", once: true }, onUpdate: () => { inp.value = String(o.v); set(); } });
      }
    });
  });

  /* refresh positions as late images arrive */
  const refresh = () => ScrollTrigger.refresh();
  $$<HTMLImageElement>("main img, footer img").forEach((i) => { if (!i.complete) on(i, "load", refresh, { once: true }); });
  ScrollTrigger.refresh();

  return {
    playIntro() { intro.splice(0).forEach((f) => f()); },
    kill() {
      timers.forEach(clearTimeout);
      offs.splice(0).forEach((f) => f());
      mms.forEach((m) => m.revert());
      ctx.revert();
      added.splice(0).forEach((n) => n.remove());
      if (smooth.lenis) smooth.lenis.resize();
    },
  };
}
