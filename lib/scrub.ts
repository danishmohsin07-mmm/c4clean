/* Scroll-scrubbed motion, driven by Motion (Framer Motion's DOM API).
   Every effect here is tied to scroll position: scroll down and it plays forward,
   scroll back up and it rewinds. Nothing fires "once".

   Hooks (data attributes / classes in the page markup):
     [data-split]      heading lines rise out of a mask, staggered
     [data-words]      words brighten as the paragraph passes
     [data-reveal]     fade + lift
     [data-clip]       image box wipes open from the bottom, image settles from a zoom
     [data-parallax]   vertical drift (value = strength, e.g. "0.14")
     [data-count]      number counts up with scroll
     .ticks li         checklist ticks draw in
     .proc__list       timeline rail fills, steps light up
     .hero__copy       hero copy drifts up as you leave the hero
     .stackable .svc   sticky service cards shrink and dim as the next one covers them
     .cmp              before/after handle sweeps across (until the visitor drags it)
     #cover-svg        coverage map routes draw from Lahore */
import { animate, scroll } from "motion";
import { SplitText } from "gsap/SplitText";
import { gsap } from "gsap";

gsap.registerPlugin(SplitText);

type El = HTMLElement;
type Offset = NonNullable<Parameters<typeof scroll>[1]>["offset"];

const $$ = <T extends Element = El>(s: string, c: ParentNode = document) => Array.from(c.querySelectorAll<T>(s));
const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
/* progress of item i out of n when the group shares one scroll range */
const staggered = (p: number, i: number, n: number, gap = 0.12) => {
  const g = n > 1 ? Math.min(gap, 0.6 / (n - 1)) : 0;
  return clamp01((p - i * g) / (1 - (n - 1) * g));
};

/* `start 0.9` = element's top meets 90% down the viewport */
const ENTER: Offset = ["start 0.98", "start 0.62"];

export function initScrub({ reduce }: { reduce: boolean }) {
  const offs: (() => void)[] = [];
  const track = (target: Element, offset: Offset, fn: (p: number) => void) => offs.push(scroll(fn, { target, offset }));
  const drive = (anim: ReturnType<typeof animate>, target: Element, offset: Offset) => {
    offs.push(scroll(anim, { target, offset }));
    offs.push(() => anim.stop());
  };

  if (reduce) {
    $$(".step").forEach((s) => s.classList.add("is-on"));
    $$(".ticks li").forEach((li) => li.classList.add("is-in"));
    return () => offs.splice(0).forEach((f) => f());
  }

  /* ---------- heading lines ---------- */
  $$("[data-split]:not([data-now])").forEach((el) => {
    let lines: El[] = [];
    let last = 0;
    const paint = (p: number) => {
      last = p;
      lines.forEach((l, i) => {
        const t = easeOut(staggered(p, i, lines.length));
        l.style.transform = `translate3d(0,${(1 - t) * 110}%,0) rotate(${(1 - t) * 3}deg)`;
      });
    };
    const split = SplitText.create(el, {
      type: "lines", mask: "lines", linesClass: "split-l", autoSplit: true, aria: "none",
      onSplit(self) {
        lines = self.lines as El[];
        lines.forEach((l) => (l.style.transformOrigin = "0 100%"));
        paint(last);
      },
    });
    track(el, ["start 0.98", "start 0.5"], paint);
    offs.push(() => split.revert());
  });

  /* ---------- words brighten ---------- */
  $$("[data-words]").forEach((el) => {
    const split = SplitText.create(el, { type: "words", wordsClass: "w", aria: "none" });
    const words = split.words as El[];
    track(el, ["start 0.8", "end 0.45"], (p) => {
      words.forEach((w, i) => {
        const t = clamp01(p * words.length - i);
        w.style.opacity = String(0.4 + 0.6 * t); // never below ~3:1 contrast
      });
    });
    offs.push(() => split.revert());
  });

  /* ---------- fade + lift ---------- */
  $$("[data-reveal]").forEach((el) => {
    drive(animate(el, { opacity: [0, 1], y: [46, 0] }, { ease: "easeOut" }), el, ENTER);
    offs.push(() => { el.style.opacity = ""; el.style.transform = ""; });
  });

  /* ---------- clip-in images ---------- */
  $$("[data-clip]").forEach((el) => {
    const range: Offset = ["start 1", "start 0.4"];
    drive(animate(el, { clipPath: ["inset(100% 0% 0% 0% round 24px)", "inset(0% 0% 0% 0% round 24px)"] }, { ease: [0.65, 0, 0.35, 1] }), el, range);
    const img = el.querySelector("img");
    if (img) drive(animate(img, { scale: [1.35, 1] }, { ease: "easeOut" }), el, range);
    offs.push(() => { el.style.clipPath = ""; });
  });

  /* ---------- parallax ---------- */
  $$("[data-parallax]").forEach((el) => {
    const v = parseFloat(el.getAttribute("data-parallax") || "0") * 50;
    drive(animate(el, { y: [`${-v}%`, `${v}%`] }, { ease: "linear" }), el.parentElement || el, ["start end", "end start"]);
    offs.push(() => { el.style.transform = ""; });
  });

  /* ---------- counters ---------- */
  $$("[data-count]").forEach((el) => {
    const end = parseFloat(el.getAttribute("data-count") || "0");
    const suf = el.getAttribute("data-suffix") || "";
    track(el, ["start 1", "start 0.5"], (p) => { el.textContent = Math.round(easeOut(p) * end) + suf; });
    offs.push(() => { el.textContent = end + suf; });
  });

  /* ---------- checklist ticks ---------- */
  $$(".ticks").forEach((ul) => {
    const items = $$("li", ul);
    track(ul, ["start 0.9", "end 0.6"], (p) => {
      items.forEach((li, i) => {
        const t = easeOut(staggered(p, i, items.length, 0.1));
        li.style.opacity = String(0.6 + 0.4 * t); // stays readable (4.5:1) before it animates in
        li.style.transform = `translate3d(${(1 - t) * -18}px,0,0)`;
        const path = li.querySelector<SVGPathElement>("path");
        if (path) path.style.strokeDashoffset = String(24 * (1 - t));
      });
    });
    offs.push(() => items.forEach((li) => { li.style.opacity = ""; li.style.transform = ""; li.querySelector<SVGPathElement>("path")?.style.removeProperty("stroke-dashoffset"); }));
  });

  /* ---------- process rail + steps ---------- */
  $$(".proc__list").forEach((list) => {
    const rail = list.querySelector(".proc__rail i");
    if (rail) drive(animate(rail, { scaleY: [0, 1] }, { ease: "linear" }), list, ["start 0.65", "end 0.65"]);
    $$(".step", list).forEach((s) => track(s, ["start 0.65", "start 0.64"], (p) => s.classList.toggle("is-on", p > 0.5)));
  });

  /* ---------- hero copy drifts away ---------- */
  $$(".hero").forEach((hero) => {
    const copy = hero.querySelector(".hero__copy");
    if (copy) drive(animate(copy, { y: ["0%", "-12%"], opacity: [1, 0.35] }, { ease: "linear" }), hero, ["start start", "end start"]);
  });

  /* ---------- sticky service cards ---------- */
  const stackable = document.querySelector(".stackable");
  if (stackable) {
    const mq = window.matchMedia("(min-width: 1000px) and (min-height: 760px)");
    let local: (() => void)[] = [];
    const setup = () => {
      local.splice(0).forEach((f) => f());
      if (!mq.matches) return;
      const cards = $$(".svc", stackable);
      cards.forEach((c, i) => {
        const nextCard = cards[i + 1];
        if (!nextCard) return;
        local.push(scroll((p: number) => {
          c.style.transform = `scale(${1 - 0.1 * p})`;
          c.style.filter = `brightness(${1 - 0.5 * p})`;
        }, { target: nextCard, offset: ["start end", "start 92px"] }));
        local.push(() => { c.style.transform = ""; c.style.filter = ""; });
      });
    };
    setup();
    mq.addEventListener("change", setup);
    offs.push(() => { mq.removeEventListener("change", setup); local.splice(0).forEach((f) => f()); });
  }

  /* ---------- before / after handle ---------- */
  $$(".cmp").forEach((c) => {
    const inp = c.querySelector<HTMLInputElement>("input");
    if (!inp) return;
    let touched = false;
    const grab = () => { touched = true; };
    inp.addEventListener("pointerdown", grab);
    inp.addEventListener("keydown", grab);
    offs.push(() => { inp.removeEventListener("pointerdown", grab); inp.removeEventListener("keydown", grab); });
    track(c, ["start 0.9", "center 0.5"], (p) => {
      if (touched) return;
      inp.value = String(Math.round(88 - 50 * easeOut(p)));
      c.style.setProperty("--pos", inp.value + "%");
    });
  });

  return () => offs.splice(0).forEach((f) => f());
}

/* Coverage map: route arcs draw and cities appear as the map scrolls in. Called by fx.ts once the SVG exists. */
export function scrubMap(svg: SVGSVGElement, arcs: { arc: SVGPathElement | null; g: Element }[]) {
  const n = arcs.length;
  const lens = arcs.map(({ arc }) => (arc ? arc.getTotalLength() : 0));
  arcs.forEach(({ arc }, i) => { if (arc) arc.style.strokeDasharray = String(lens[i]); });
  const stop = scroll((p: number) => {
    arcs.forEach(({ arc, g }, i) => {
      const t = easeOut(staggered(p, i, n, 0.05));
      if (arc) arc.style.strokeDashoffset = String(lens[i] * (1 - t));
      (g as SVGGElement).style.opacity = String(clamp01(t * 1.6 - 0.3));
    });
  }, { target: svg, offset: ["start 0.95", "center 0.5"] });
  return () => {
    stop();
    arcs.forEach(({ arc, g }) => { arc?.style.removeProperty("stroke-dasharray"); arc?.style.removeProperty("stroke-dashoffset"); (g as SVGGElement).style.opacity = ""; });
  };
}
