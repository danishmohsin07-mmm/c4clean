"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { Flip } from "gsap/Flip";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { Img } from "./Blocks";
import { IMG_SIZE } from "@/lib/images";
import { Next, Prev } from "./Icons";
import { GALLERY_FILTERS, SHOTS } from "@/lib/content";
import { lockScroll, prefersReduced } from "@/lib/smooth";
import { cx, hairline, photoCap, shot, shotImg } from "@/lib/ui";

gsap.registerPlugin(Flip, ScrollTrigger);

const lbBtn = "absolute grid size-[52px] place-items-center rounded-full bg-lime text-ink [&_svg]:w-4";

export default function Gallery() {
  const [filter, setFilter] = useState("all");
  const [open, setOpen] = useState<number | null>(null); // index into the visible list
  const flipState = useRef<Flip.FlipState | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const lbImg = useRef<HTMLImageElement>(null);

  const visible = SHOTS.filter((s) => filter === "all" || s.cats.includes(filter));

  const choose = (f: string) => {
    if (f === filter) return;
    if (!prefersReduced() && gridRef.current) flipState.current = Flip.getState(gridRef.current.querySelectorAll(".gal__i"));
    setFilter(f);
  };

  useLayoutEffect(() => {
    const state = flipState.current;
    if (!state) return;
    flipState.current = null;
    Flip.from(state, {
      duration: 0.8, ease: "expo.inOut", absolute: true, stagger: 0.03,
      onEnter: (els) => gsap.fromTo(els, { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.6 }),
      onLeave: (els) => gsap.to(els, { opacity: 0, scale: 0.6, duration: 0.4 }),
      onComplete: () => ScrollTrigger.refresh(),
    });
  }, [filter]);

  const close = useCallback(() => { setOpen(null); lockScroll(false); }, []);
  const show = useCallback((i: number) => setOpen((i + visible.length) % visible.length), [visible.length]);

  useEffect(() => {
    if (open === null) return;
    if (lbImg.current && !prefersReduced()) gsap.fromTo(lbImg.current, { opacity: 0, scale: 0.94 }, { opacity: 1, scale: 1, duration: 0.6, ease: "expo.out" });
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") show(open + 1);
      if (e.key === "ArrowLeft") show(open - 1);
    };
    document.addEventListener("keydown", key);
    return () => document.removeEventListener("keydown", key);
  }, [open, close, show]);

  useEffect(() => () => lockScroll(false), []);

  const cur = open !== null ? visible[open] : null;

  return (
    <>
      <div className="mb-[clamp(22px,3vw,44px)] flex flex-wrap gap-2" role="group" aria-label="Filter gallery">
        {GALLERY_FILTERS.map((b) => (
          <button
            key={b.f}
            aria-pressed={filter === b.f}
            onClick={() => choose(b.f)}
            className={cx("rounded-full px-[1.2em] py-[.7em] text-[13px] font-semibold tracking-[.04em] transition-colors duration-300 aria-pressed:bg-lime aria-pressed:text-ink", hairline)}
          >
            {b.label}
          </button>
        ))}
      </div>

      <div className="grid grid-flow-dense grid-cols-12 gap-[clamp(8px,1.1vw,18px)]" ref={gridRef}>
        {SHOTS.map((s, i) => {
          const hide = filter !== "all" && !s.cats.includes(filter);
          return (
            <button
              key={s.img}
              data-flip-id={s.img}
              data-cursor="Open"
              onClick={() => { lockScroll(true); setOpen(visible.indexOf(s)); }}
              className={cx(
                "gal__i w-full text-left",
                shot,
                s.wide ? "col-span-8 max-md:col-span-12 max-md:aspect-[4/3]" : "col-span-4 aspect-[3/4] max-md:col-span-6",
                hide && "hidden"
              )}
            >
              <Img name={s.img} alt={s.alt} priority={i === 0} loading={i > 0 && i < 4 ? "eager" : undefined} sizes={s.wide ? "(max-width: 760px) 100vw, 66vw" : "(max-width: 760px) 50vw, 33vw"} className={shotImg} />
              <span className={photoCap}>{s.title}</span>
            </button>
          );
        })}
      </div>

      <div
        role="dialog" aria-modal="true" aria-label="Photo viewer"
        className={cx("fixed inset-0 z-200 items-center justify-center bg-[rgba(6,6,6,.94)] px-4 py-[70px]", cur ? "flex" : "hidden")}
        onClick={(e) => { if (e.target === e.currentTarget) close(); }}
      >
        <button className={cx(lbBtn, "right-4 top-4 text-[22px] font-bold")} aria-label="Close" onClick={close}>×</button>
        <button className={cx(lbBtn, "left-4 top-1/2 -mt-[26px]")} aria-label="Previous" onClick={() => open !== null && show(open - 1)}><Prev /></button>
        <button className={cx(lbBtn, "right-4 top-1/2 -mt-[26px]")} aria-label="Next" onClick={() => open !== null && show(open + 1)}><Next /></button>
        {cur && (
          <Image
            ref={lbImg}
            src={`/img/${cur.img}.webp`}
            alt={cur.alt}
            width={IMG_SIZE[cur.img]?.[0] ?? 960}
            height={IMG_SIZE[cur.img]?.[1] ?? 1280}
            sizes="(max-width: 1100px) 100vw, 1100px"
            className="h-auto max-h-full w-auto max-w-[min(100%,1100px)] rounded-[14px] object-contain"
          />
        )}
        <div className="absolute inset-x-0 bottom-[22px] text-center text-[12px] uppercase tracking-[.14em] text-mute">{cur ? `${cur.title} — ${open! + 1} / ${visible.length}` : ""}</div>
      </div>
    </>
  );
}
