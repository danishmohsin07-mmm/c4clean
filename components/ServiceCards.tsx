"use client";

/* Home-page services grid.
   - Cards rise into place as you scroll (scrubbed with useScroll/useTransform).
   - The description stays hidden until hover (or keyboard focus), then slides open.
   - On touch screens there is no hover, so the description is always shown. */
import { useEffect, useRef, useState } from "react";
import { LazyMotion, domAnimation, m as motion, useReducedMotion, useScroll, useTransform, type Variants } from "motion/react";
import TransitionLink from "./TransitionLink";
import { Img } from "./Blocks";
import { Arrow } from "./Icons";
import { SERVICES } from "@/lib/content";

const EASE = [0.16, 1, 0.3, 1] as const;

const details: Variants = {
  rest: { height: 0, opacity: 0, transition: { duration: 0.45, ease: EASE, when: "afterChildren" } },
  open: { height: "auto", opacity: 1, transition: { duration: 0.6, ease: EASE, when: "beforeChildren", staggerChildren: 0.07 } },
};
const line: Variants = {
  rest: { y: 18, opacity: 0, transition: { duration: 0.25 } },
  open: { y: 0, opacity: 1, transition: { duration: 0.55, ease: EASE } },
};
const photo: Variants = {
  rest: { scale: 1.04, filter: "grayscale(.7) brightness(.62)" },
  open: { scale: 1.12, filter: "grayscale(0) brightness(.5)" },
};
const bar: Variants = { rest: { scaleX: 0 }, open: { scaleX: 1 } };
const chip: Variants = { rest: { rotate: 0, scale: 0.85, opacity: 0.6 }, open: { rotate: 45, scale: 1, opacity: 1 } };

function useCanHover() {
  const [can, setCan] = useState(true);
  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const set = () => setCan(mq.matches);
    set();
    mq.addEventListener("change", set);
    return () => mq.removeEventListener("change", set);
  }, []);
  return can;
}

/* scroll-scrubbed entrance; `col` delays later columns so a row arrives as a wave */
function Rise({ col, children }: { col: number; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.55"] });
  const y = useTransform(scrollYProgress, [0, 1], [110 + col * 50, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [0, 1]);
  const rotateX = useTransform(scrollYProgress, [0, 1], [14, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.92, 1]);
  return (
    <motion.div ref={ref} style={reduce ? undefined : { y, opacity, rotateX, scale, transformPerspective: 1200 }} className="h-full">
      {children}
    </motion.div>
  );
}

function Card({ s, col, canHover }: { s: (typeof SERVICES)[number]; col: number; canHover: boolean }) {
  const [active, setActive] = useState(false);
  const state = active || !canHover ? "open" : "rest";
  return (
    <Rise col={col}>
      <TransitionLink
        href={`/services#${s.id}`}
        data-cursor="View"
        onMouseEnter={() => setActive(true)}
        onMouseLeave={() => setActive(false)}
        onFocus={() => setActive(true)}
        onBlur={() => setActive(false)}
        className="relative isolate flex aspect-[4/5] h-full flex-col justify-end overflow-hidden rounded-(--r) bg-ash p-[clamp(20px,2vw,32px)] max-sm:aspect-[5/6]"
      >
        <motion.div initial="rest" animate={state} className="contents">
          <motion.div variants={photo} transition={{ duration: 1.1, ease: EASE }} className="absolute inset-0 -z-20">
            <Img name={s.img} alt={`${s.name} by C4 Cleaning: ${s.alt}`} sizes="(max-width: 640px) 100vw, (max-width: 900px) 50vw, 33vw" className="size-full object-cover" />
          </motion.div>
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(10,10,10,.05)_25%,rgba(10,10,10,.92))]" />

          <div className="absolute inset-x-[clamp(20px,2vw,32px)] top-[clamp(18px,1.8vw,28px)] flex items-start justify-between">
            <span className="text-[13px] font-extrabold tracking-[.1em] [font-stretch:120%]">{s.n} / 05</span>
            <div className="flex items-center gap-2">
              {s.tag && <span className="rounded-full bg-lime px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[.12em] text-ink">{s.tag}</span>}
              <motion.span variants={chip} transition={{ duration: 0.6, ease: EASE }} className="grid size-10 place-items-center rounded-full bg-lime text-ink [&_svg]:w-[14px]">
                <Arrow />
              </motion.span>
            </div>
          </div>

          <h3 className="t-h3 [--fs:clamp(24px,2.2vw,36px)]">{s.name}</h3>

          <motion.div variants={details} className="overflow-hidden">
            <motion.p variants={line} className="mt-3 max-w-[30em] text-[15px] leading-[1.5] text-soft">{s.desc}</motion.p>
            <motion.span variants={line} className="mt-[18px] inline-flex items-center gap-[10px] text-[12px] font-bold uppercase tracking-[.1em] text-lime [&_svg]:w-[14px]">
              See what&apos;s included <Arrow />
            </motion.span>
          </motion.div>

          <motion.i variants={bar} transition={{ duration: 0.7, ease: EASE }} className="absolute inset-x-0 bottom-0 block h-[3px] origin-left bg-lime" />
        </motion.div>
      </TransitionLink>
    </Rise>
  );
}

export default function ServiceCards() {
  const canHover = useCanHover();
  return (
    <LazyMotion features={domAnimation} strict>
    <div className="grid grid-cols-3 gap-[clamp(12px,1.4vw,22px)] max-lg:grid-cols-2 max-sm:grid-cols-1">
      {SERVICES.map((s, i) => <Card key={s.id} s={s} col={i % 3} canHover={canHover} />)}
      <Rise col={SERVICES.length % 3}>
        <TransitionLink
          href="/contact#quote"
          data-cursor="Go"
          className="group/q relative flex aspect-[4/5] h-full flex-col justify-between overflow-hidden rounded-(--r) bg-lime p-[clamp(20px,2vw,32px)] text-ink max-sm:aspect-[5/6]"
        >
          <span className="text-[13px] font-extrabold tracking-[.1em] [font-stretch:120%]">Next →</span>
          <h3 className="t-h2 [--fs:clamp(30px,3.2vw,54px)]">Not sure what you need?</h3>
          <span className="inline-flex items-center gap-[10px] text-[12px] font-bold uppercase tracking-[.1em] [&_svg]:w-[14px] [&_svg]:transition-[translate] [&_svg]:duration-500 [&_svg]:ease-expo group-hover/q:[&_svg]:translate-x-1 group-hover/q:[&_svg]:-translate-y-1">
            Build a quote in 60 seconds <Arrow />
          </span>
        </TransitionLink>
      </Rise>
    </div>
    </LazyMotion>
  );
}
