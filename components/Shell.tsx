"use client";

import { useCallback, useEffect, useRef, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import TransitionLink, { NavContext } from "./TransitionLink";
import Btn from "./Btn";
import { WhatsApp } from "./Icons";
import { CONTACT, PAGES, WA_URL } from "@/lib/content";
import { finePointer, lockScroll, prefersReduced, scrollToEl, scrollTop, smooth } from "@/lib/smooth";
import { initPageFx } from "@/lib/fx";

gsap.registerPlugin(ScrollTrigger);

const store = {
  get: (k: string) => { try { return sessionStorage.getItem(k); } catch { return null; } },
  set: (k: string, v: string) => { try { sessionStorage.setItem(k, v); } catch { /* private mode */ } },
};

export default function Shell({ children, footer }: { children: ReactNode; footer: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  const loaderRef = useRef<HTMLDivElement>(null);
  const curtainRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const burgerRef = useRef<HTMLButtonElement>(null);
  const menuTl = useRef<gsap.core.Timeline | null>(null);
  const env = useRef({ reduce: false, fine: false, firstVisit: false });
  const booted = useRef(false);
  const leaving = useRef(false);

  const cols = () => (curtainRef.current ? Array.from(curtainRef.current.children) : []);

  /* ---------- menu ---------- */
  const openMenu = useCallback(() => {
    if (!menuTl.current) return;
    document.documentElement.classList.add("menu-open");
    burgerRef.current?.setAttribute("aria-expanded", "true");
    lockScroll(true);
    menuTl.current.timeScale(1).play();
  }, []);
  const closeMenu = useCallback((fast = false) => {
    if (!menuTl.current || !document.documentElement.classList.contains("menu-open")) return;
    document.documentElement.classList.remove("menu-open");
    burgerRef.current?.setAttribute("aria-expanded", "false");
    lockScroll(false);
    menuTl.current.timeScale(fast ? 3 : 1.6).reverse();
  }, []);

  /* ---------- page transition ---------- */
  const navigate = useCallback(
    (href: string) => {
      const url = new URL(href, window.location.href);
      if (url.pathname === window.location.pathname) {
        closeMenu(true);
        if (url.hash) {
          history.replaceState(null, "", url.hash);
          window.dispatchEvent(new HashChangeEvent("hashchange"));
          scrollToEl(document.querySelector(url.hash));
        } else if (smooth.lenis) smooth.lenis.scrollTo(0);
        else window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      const go = () => router.push(url.pathname + url.hash, { scroll: false });
      if (env.current.reduce || leaving.current) { go(); return; }
      leaving.current = true;
      closeMenu(true);
      gsap.set(cols(), { transformOrigin: "bottom" });
      gsap.to(cols(), { scaleY: 1, duration: 0.6, ease: "expo.inOut", stagger: 0.05, onComplete: go });
    },
    [router, closeMenu]
  );

  /* ---------- one-time setup ---------- */
  useEffect(() => {
    const reduce = prefersReduced(), fine = finePointer();
    env.current = { reduce, fine, firstVisit: !store.get("c4seen") };
    gsap.defaults({ ease: "expo.out", duration: 1.1 });
    const html = document.documentElement;
    const cleanups: (() => void)[] = [];

    if (fine && !reduce) {
      const lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1 });
      smooth.lenis = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      const raf = (t: number) => lenis.raf(t * 1000);
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);
      cleanups.push(() => { gsap.ticker.remove(raf); lenis.destroy(); smooth.lenis = null; });
    }

    /* menu timeline */
    const menu = menuRef.current!;
    menuTl.current = gsap
      .timeline({ paused: true, onReverseComplete: () => { gsap.set(menu, { visibility: "hidden" }); } })
      .set(menu, { visibility: "visible" })
      .fromTo(menu, { clipPath: "circle(0px at calc(100% - 44px) 40px)" }, { clipPath: "circle(160% at calc(100% - 44px) 40px)", duration: 1, ease: "expo.inOut" })
      .from(menu.querySelectorAll(".menu__links a"), { yPercent: 110, duration: 0.8, stagger: 0.06 }, 0.35)
      .from(menu.querySelectorAll(".menu__foot > *"), { opacity: 0, y: 16, stagger: 0.05, duration: 0.6 }, 0.6);
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") closeMenu(); };
    document.addEventListener("keydown", onKey);
    cleanups.push(() => { document.removeEventListener("keydown", onKey); menuTl.current?.kill(); menuTl.current = null; });

    /* header hide + progress bar */
    const top = document.querySelector<HTMLElement>(".top"), prog = document.querySelector<HTMLElement>(".progress");
    const st = ScrollTrigger.create({
      start: 0, end: "max",
      onUpdate: (s) => {
        if (prog) prog.style.transform = `scaleX(${s.progress})`;
        top?.classList.toggle("is-hidden", s.direction === 1 && s.scroll() > 400 && !html.classList.contains("menu-open"));
      },
    });
    cleanups.push(() => st.kill());

    /* custom cursor */
    if (fine && !reduce) {
      const cur = document.querySelector<HTMLElement>(".cursor")!, lab = cur.querySelector<HTMLElement>(".cursor__label")!;
      html.classList.add("has-cursor");
      const cx = gsap.quickTo(cur, "x", { duration: 0.35, ease: "power3" }), cy = gsap.quickTo(cur, "y", { duration: 0.35, ease: "power3" });
      const move = (e: PointerEvent) => { cx(e.clientX); cy(e.clientY); };
      const over = (e: PointerEvent) => {
        const el = e.target as HTMLElement;
        const t = el.closest?.("[data-cursor]");
        const h = el.closest?.("a,button,label,input,select,[role=button]");
        cur.classList.toggle("is-label", !!t);
        cur.classList.toggle("is-hover", !t && !!h);
        if (t) lab.textContent = t.getAttribute("data-cursor");
      };
      window.addEventListener("pointermove", move, { passive: true });
      document.addEventListener("pointerover", over);
      cleanups.push(() => { window.removeEventListener("pointermove", move); document.removeEventListener("pointerover", over); html.classList.remove("has-cursor"); });
    }

    const fail = window.setTimeout(() => { loaderRef.current?.classList.remove("is-on"); curtainRef.current?.classList.remove("is-in"); }, 6000);
    cleanups.push(() => clearTimeout(fail));
    return () => cleanups.forEach((f) => f());
  }, [closeMenu]);

  /* ---------- per-route: run page motion, then reveal ---------- */
  useEffect(() => {
    let fx: ReturnType<typeof initPageFx> | null = null;
    let cancelled = false;
    const timers: number[] = [];
    const { reduce } = env.current;
    const first = !booted.current;

    const start = () => {
      if (cancelled) return;
      booted.current = true;
      if (!first) scrollTop();
      fx = initPageFx(env.current);
      const hash = window.location.hash;
      if (hash) timers.push(window.setTimeout(() => scrollToEl(document.querySelector(hash), true), first ? 300 : 50));

      const loader = loaderRef.current!, curtain = curtainRef.current!;
      const done = () => fx?.playIntro();
      if (reduce) {
        loader.classList.remove("is-on"); curtain.classList.remove("is-in");
        gsap.set(cols(), { scaleY: 0 });
        done();
      } else if (first && env.current.firstVisit) {
        store.set("c4seen", "1");
        curtain.classList.remove("is-in");
        lockScroll(true);
        const n = { v: 0 }, num = loader.querySelector<HTMLElement>(".loader__num")!;
        gsap.set(loader, { clipPath: "inset(0 0 0% 0)" });
        gsap.timeline({ onComplete: () => { loader.classList.remove("is-on"); lockScroll(false); } })
          .from(loader.querySelector(".loader__mark"), { yPercent: 30, opacity: 0, duration: 0.6 })
          .to(n, { v: 100, duration: 0.9, ease: "power2.inOut", onUpdate: () => { num.textContent = ("00" + Math.round(n.v)).slice(-3); } }, 0)
          .to(loader.querySelector(".loader__mark"), { scale: 1.2, duration: 0.5, ease: "power3.in" }, 0.75)
          .to(loader, { clipPath: "inset(0 0 100% 0)", duration: 0.85, ease: "expo.inOut" }, 0.95)
          .add(done, 1.15);
      } else {
        loader.classList.remove("is-on");
        const wasCovering = first || leaving.current;
        leaving.current = false;
        if (wasCovering) {
          gsap.set(cols(), { scaleY: 1, transformOrigin: "top" });
          curtain.classList.remove("is-in");
          gsap.to(cols(), { scaleY: 0, duration: 0.9, ease: "expo.inOut", stagger: 0.06 });
          gsap.delayedCall(0.35, done);
        } else done();
      }
    };

    if (first) {
      let ran = false;
      const once = () => { if (!ran) { ran = true; start(); } };
      timers.push(window.setTimeout(once, 1500));
      if (document.fonts?.ready) document.fonts.ready.then(once);
      else once();
    } else {
      /* wait one frame so the new route's DOM is painted before measuring */
      const id = requestAnimationFrame(() => start());
      timers.push(-id);
    }

    return () => {
      cancelled = true;
      timers.forEach((t) => (t < 0 ? cancelAnimationFrame(-t) : clearTimeout(t)));
      fx?.kill();
    };
  }, [pathname]);

  return (
    <NavContext.Provider value={navigate}>
      {/* first-visit loader */}
      <div className="loader fixed inset-0 z-[10000] hidden items-end justify-between bg-lime p-(--pad) text-ink js:[&.is-on]:flex is-on" aria-hidden="true" ref={loaderRef}>
        <div className="loader__mark absolute left-1/2 top-1/2 -translate-1/2 text-[clamp(120px,26vw,380px)] font-black leading-[.8] tracking-[-.06em] [font-stretch:120%]">
          C<sup className="relative top-[.1em] align-top text-[.28em] tracking-normal">4</sup><b className="ml-[.02em] inline-block size-[.2em] bg-ink" />
        </div>
        <div className="max-w-[16em] text-[12px] font-bold uppercase tracking-[.16em]">Crystal Clear Cleaning Company<br />Shining standards, spotless results.</div>
        <div className="loader__num text-[clamp(48px,9vw,140px)] font-extrabold leading-[.8] tabular-nums [font-stretch:120%]">000</div>
      </div>

      {/* page-transition curtain: five lime columns */}
      <div className="curtain group/cur pointer-events-none fixed inset-0 z-[9999] grid grid-cols-5 is-in" aria-hidden="true" ref={curtainRef}>
        {[0, 1, 2, 3, 4].map((i) => (
          <span key={i} className="origin-bottom bg-lime will-change-transform [transform:scaleY(0)] js:group-[.is-in]/cur:[transform:scaleY(1)]" />
        ))}
      </div>

      <div className="progress fixed left-0 top-0 z-[120] h-[3px] w-full origin-left bg-lime [transform:scaleX(0)]" aria-hidden="true" />

      <div className="cursor group/cur pointer-events-none fixed left-0 top-0 z-[9998] hidden mix-blend-difference has-cursor:block [&.is-label]:mix-blend-normal" aria-hidden="true">
        <div className="absolute -m-[7px] size-[14px] rounded-full bg-lime transition-[width,height,margin] duration-[350ms] ease-expo group-[.is-hover]/cur:-m-[27px] group-[.is-hover]/cur:size-[54px] group-[.is-label]/cur:-m-[46px] group-[.is-label]/cur:size-[92px]" />
        <div className="cursor__label absolute left-0 top-0 -translate-1/2 scale-0 whitespace-nowrap text-[11px] font-extrabold uppercase tracking-[.1em] text-ink transition-[scale] duration-[350ms] ease-expo group-[.is-label]/cur:scale-100" />
      </div>

      <header className="top fixed inset-x-0 top-0 z-100 py-[clamp(12px,1.4vw,22px)] transition-transform duration-600 ease-expo [&.is-hidden]:[transform:translateY(-110%)] menu-open:z-[120] menu-open:[transform:none]!">
        <div className="wrap flex items-center justify-between gap-4">
          <TransitionLink className="group/logo inline-flex items-center gap-3 text-[13px] font-extrabold uppercase leading-[1.05] tracking-[.06em] [font-stretch:112%] menu-open:text-ink" href="/" aria-label="C4 Cleaning — home">
            <span className="logo__mark grid size-12 flex-none place-items-center rounded-[10px] bg-lime text-[30px] font-black leading-none tracking-[-.06em] text-ink transition-[rotate,scale,border-radius] duration-600 ease-expo group-hover/logo:-rotate-8 group-hover/logo:scale-[1.06] group-hover/logo:rounded-full menu-open:bg-ink menu-open:text-lime">
              <span className="inline-flex -translate-x-px items-end">
                C<sup className="top-0 ml-px self-start text-[.34em] tracking-normal">4</sup><b className="-ml-[.12em] mb-[.14em] size-[.2em] bg-ink menu-open:bg-lime" />
              </span>
            </span>
            <span className="max-xs:hidden">Crystal Clear<small className="mt-[3px] block text-[10px] font-medium tracking-[.14em] opacity-65">Cleaning Company</small></span>
          </TransitionLink>

          <nav className="flex items-center gap-1 rounded-full bg-[rgba(18,18,18,.6)] p-1.5 shadow-[inset_0_0_0_1px_var(--color-line)] backdrop-blur-[14px] max-xl:hidden" aria-label="Main">
            {PAGES.map((p) => (
              <TransitionLink
                key={p.href}
                href={p.href}
                aria-current={pathname === p.href ? "page" : undefined}
                className="relative rounded-full px-[1.15em] py-[.7em] text-[13px] font-semibold tracking-[.03em] transition-[color,background-color] duration-300 hover:bg-white/8 aria-[current=page]:bg-lime aria-[current=page]:text-ink aria-[current=page]:hover:bg-lime"
              >
                {p.label}
              </TransitionLink>
            ))}
          </nav>

          <div className="flex items-center gap-[10px]">
            <Btn href="/contact#quote" className="max-xl:hidden">Get a quote</Btn>
            <button
              className="burger relative z-[130] hidden size-12 rounded-full bg-lime max-xl:block menu-open:bg-ink"
              aria-label="Menu" aria-expanded="false" ref={burgerRef}
              onClick={() => (document.documentElement.classList.contains("menu-open") ? closeMenu() : openMenu())}
            >
              <span className="absolute inset-x-[14px] top-[19px] h-0.5 bg-ink transition-[rotate,top] duration-500 ease-expo menu-open:top-[23px] menu-open:rotate-45 menu-open:bg-lime" />
              <span className="absolute inset-x-[14px] top-[27px] h-0.5 bg-ink transition-[rotate,top] duration-500 ease-expo menu-open:top-[23px] menu-open:-rotate-45 menu-open:bg-lime" />
            </button>
          </div>
        </div>
      </header>

      {/* full-screen menu (≤1020px) */}
      <div className="menu invisible fixed inset-0 z-[110] flex flex-col justify-between overflow-auto bg-lime px-(--pad) pb-(--pad) pt-[110px] text-ink [clip-path:circle(0px_at_calc(100%-44px)_40px)]" ref={menuRef}>
        <ul className="menu__links">
          {PAGES.map((p, i) => (
            <li key={p.href} className="overflow-hidden">
              <TransitionLink href={p.href} className="flex items-baseline gap-[.4em] border-b border-black/18 py-[.12em] text-[clamp(40px,11vw,96px)] font-extrabold uppercase leading-[1.02] tracking-[-.04em] [font-stretch:118%]">
                <small className="text-[12px] font-semibold tracking-[.1em] opacity-60">0{i + 1}</small>{p.label}
              </TransitionLink>
            </li>
          ))}
        </ul>
        <div className="menu__foot mt-8 flex flex-wrap gap-x-7 gap-y-[14px] font-semibold">
          <a href={`tel:${CONTACT.phone}`}>{CONTACT.phoneText}</a>
          <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
          <a href={WA_URL} target="_blank" rel="noopener">WhatsApp</a>
          <a href={CONTACT.instagram} target="_blank" rel="noopener">Instagram</a>
        </div>
      </div>

      <main>
        {/* keyed per route: React swaps this wrapper whole, so it never fights GSAP's DOM changes (pin spacers, split text) */}
        <div key={pathname}>{children}</div>
      </main>
      {footer}
      <a
        className="fixed bottom-[clamp(14px,2vw,28px)] right-[clamp(14px,2vw,28px)] z-90 grid size-[60px] place-items-center rounded-full bg-wa text-white shadow-[0_14px_34px_-10px_rgba(37,211,102,.7)] transition-[scale,rotate] duration-500 ease-expo before:absolute before:inset-0 before:animate-ring-sm before:rounded-full before:border-2 before:border-wa hover:-rotate-8 hover:scale-110 [&_svg]:size-[30px]"
        href={WA_URL} target="_blank" rel="noopener" aria-label="Chat on WhatsApp"
      >
        <WhatsApp />
      </a>
    </NavContext.Provider>
  );
}
