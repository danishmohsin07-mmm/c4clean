import type { ReactNode } from "react";
import Image from "next/image";
import { IMG_SIZE } from "@/lib/images";
import Btn from "./Btn";
import TransitionLink from "./TransitionLink";
import { CONTACT, PAGES, SERVICES, STATS, WA_URL } from "@/lib/content";
import { cx } from "@/lib/ui";

/* ---------- small shared building blocks ---------- */

/* Optimized photo: Next serves AVIF/WebP at the width the screen needs.
   `sizes` must describe how wide the image renders, or phones download desktop sizes. */
type ImgProps = { name: string; alt: string; sizes?: string; priority?: boolean } & Omit<React.ComponentProps<typeof Image>, "src" | "alt" | "width" | "height" | "sizes" | "priority">;
export function Img({ name, alt, sizes = "100vw", priority = false, ...rest }: ImgProps) {
  const [w, h] = IMG_SIZE[name] ?? [960, 1280];
  return (
    <Image
      src={`/img/${name}.webp`}
      alt={alt}
      width={w}
      height={h}
      sizes={sizes}
      {...(priority ? { preload: true, fetchPriority: "high" as const } : { loading: "lazy" as const })}
      {...rest}
    />
  );
}

type Tone = "dark" | "coal" | "lime" | "bone";
const TONE: Record<Tone, string> = {
  dark: "",
  coal: "bg-coal",
  lime: "bg-lime text-ink tone-light",
  bone: "bg-bone text-ink tone-light",
};

export function Section({ tone = "dark", className, children, ...rest }: { tone?: Tone; className?: string; children: ReactNode } & React.HTMLAttributes<HTMLElement>) {
  return (
    <section className={cx("sec", TONE[tone], className)} {...rest}>
      {children}
    </section>
  );
}

/* lime haze in the top-right of hero areas */
export function Glow() {
  return <div aria-hidden="true" className="pointer-events-none absolute -right-[20vw] -top-[25vw] size-[70vw] rounded-full bg-[radial-gradient(circle,rgba(222,255,18,.16),transparent_62%)]" />;
}

type MarqueeVariant = "lime" | "tilt" | "foot";
export function Marquee({ items, variant = "lime", dir, speed, hidden }: { items: ReactNode[]; variant?: MarqueeVariant; dir?: "r"; speed?: number; hidden?: boolean }) {
  const foot = variant === "foot";
  return (
    <div
      className={cx(
        "marquee flex overflow-hidden whitespace-nowrap",
        foot ? "bg-transparent pt-[clamp(20px,3vw,50px)] text-lime" : "bg-lime py-[clamp(14px,1.6vw,26px)] text-ink",
        variant === "tilt" && "relative z-[2] -my-[10px] rotate-[-1.6deg] scale-[1.03]"
      )}
      data-marquee={dir ?? ""}
      data-speed={speed}
      aria-hidden={hidden || undefined}
    >
      <div className="marquee__track inline-flex flex-none will-change-transform">
        {items.map((it, i) => (
          <span
            key={i}
            className={cx(
              "inline-flex items-center gap-[.5em] pr-[.5em] font-extrabold uppercase leading-none [font-stretch:120%] [&_em]:text-[1.08em] [&_em]:normal-case",
              foot ? "text-[clamp(70px,15vw,290px)] tracking-[-.05em]" : "text-[clamp(26px,4vw,68px)] tracking-[-.02em]"
            )}
          >
            {it}
            <i aria-hidden="true" className="ml-[.1em] inline-block size-[.34em] rotate-45 bg-current" />
          </span>
        ))}
      </div>
    </div>
  );
}

export function Stats({ dark = false }: { dark?: boolean }) {
  const rule = dark ? "border-line" : "border-black/20";
  return (
    <div className={cx("grid grid-cols-4 border-t max-md:grid-cols-2", dark ? "border-line" : "border-current")}>
      {STATS.map((s) => (
        <div
          key={s.label}
          className={cx(
            "min-w-0 border-r px-[clamp(16px,2.2vw,40px)] pb-[clamp(18px,2vw,30px)] pt-[clamp(24px,3vw,48px)] first:pl-0 last:border-r-0 last:pr-0 max-md:px-[clamp(14px,4vw,28px)] max-md:pb-[26px] max-md:nth-2:border-r-0 max-md:nth-2:pr-0 max-md:nth-3:pl-0 max-md:[&:nth-child(-n+2)]:border-b",
            rule
          )}
        >
          <b data-count={s.value} data-suffix={s.suffix} className={cx("block whitespace-nowrap text-[clamp(40px,5.2vw,100px)] font-black leading-[.95] tracking-[-.035em] tabular-nums [font-stretch:108%] max-md:text-[clamp(38px,10vw,72px)]", dark && "text-lime")}>
            {`${s.value}${s.suffix}`}
          </b>
          <span className="mt-[18px] block text-[13px] font-semibold uppercase leading-[1.45] tracking-[.1em] max-sm:text-[11px]">{s.label}</span>
        </div>
      ))}
    </div>
  );
}

/* Page header. `title` is the real <h1> (keywords for search); `children` is the big display line. */
export function PageHero({ crumb, title, children, row, className }: { crumb: string; title: string; children: ReactNode; row?: ReactNode; className?: string }) {
  return (
    <section className={cx("relative overflow-hidden pt-[clamp(140px,17vw,260px)]", className ?? "pb-[clamp(50px,7vw,110px)]")}>
      <Glow />
      <div className="wrap">
        <nav aria-label="Breadcrumb">
          <ol className="flex gap-[.8em] text-[12px] uppercase tracking-[.14em] text-mute [&_a:hover]:text-lime">
            <li><TransitionLink href="/">Home</TransitionLink></li>
            <li aria-hidden="true">/</li>
            <li aria-current="page">{crumb}</li>
          </ol>
        </nav>
        <h1 className="eyebrow mt-[clamp(14px,1.6vw,24px)]">{title}</h1>
        <p className="t-display mt-[.15em] [--fs:clamp(48px,11.4vw,230px)]" data-split="" data-now="">
          {children}
        </p>
        {row && <div className="mt-[clamp(24px,3vw,48px)] flex flex-wrap items-end justify-between gap-[30px]">{row}</div>}
      </div>
    </section>
  );
}

export function Cta({ children = <>Ready for the <em>big</em> reveal?</> }: { children?: ReactNode }) {
  return (
    <Section tone="lime" className="overflow-hidden text-center">
      <div className="wrap">
        <p className="eyebrow">We work for you 24/7</p>
        <h2 className="t-display mt-[.25em] [--fs:clamp(46px,11vw,220px)]" data-split="">
          {children}
        </h2>
        <p className="lede mx-auto mt-[22px] max-w-[34em]" data-reveal="">
          Tell us about the site and we will come back with a clear, no-hidden-charges estimate.
        </p>
        <div className="mt-[clamp(26px,3.4vw,54px)] flex flex-wrap justify-center gap-3" data-reveal="">
          <Btn href="/contact#quote" variant="ink" size="lg">Build my quote</Btn>
          <Btn href={WA_URL} variant="wa" size="lg">WhatsApp us</Btn>
        </div>
      </div>
    </Section>
  );
}

const footHead = "mb-4 text-[11px] font-bold uppercase tracking-[.16em] text-mute";
const footLink = "transition-colors duration-300 hover:text-lime";

export function Footer() {
  return (
    <footer className="overflow-hidden border-t border-line bg-ink pt-[clamp(50px,7vw,110px)]">
      <div className="wrap grid grid-cols-[1.4fr_1fr_1fr_1fr] gap-[clamp(24px,3vw,56px)] max-lg:grid-cols-2">
        <div className="max-lg:col-span-full">
          <p className="max-w-[14em] text-[clamp(22px,2.4vw,38px)] font-bold leading-[1.1] tracking-[-.02em] [font-stretch:110%]">
            Customers first. We deliver more than a service — we deliver <em className="text-lime">peace of mind.</em>
          </p>
        </div>
        <div>
          <h2 className={footHead}>Explore</h2>
          <ul className="[&_li]:mb-2">
            {PAGES.map((p) => (
              <li key={p.href}><TransitionLink className={footLink} href={p.href}>{p.label}</TransitionLink></li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className={footHead}>Services</h2>
          <ul className="[&_li]:mb-2">
            {SERVICES.map((s) => (
              <li key={s.id}><TransitionLink className={footLink} href={`/services#${s.id}`}>{s.short}</TransitionLink></li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className={footHead}>Contact</h2>
          <ul className="[&_li]:mb-2">
            <li><a className={footLink} href={`tel:${CONTACT.phone}`}>{CONTACT.phoneText}</a></li>
            <li><a className={footLink} href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li>
            <li>{CONTACT.address}</li>
            <li><a className={footLink} href={CONTACT.instagram} target="_blank" rel="noopener">Instagram ↗</a></li>
          </ul>
        </div>
      </div>
      <Marquee items={["Crystal Clear", <em key="e">Shining standards</em>, "Spotless results"]} variant="foot" speed={110} hidden />
      <div className="mx-auto flex w-full max-w-[1560px] flex-wrap justify-between gap-[10px] py-[22px] pl-(--pad) pr-[84px] text-[12px] tracking-[.06em] text-mute max-lg:pb-[90px] max-lg:pr-0">
        <span>© {new Date().getFullYear()} C4 — Crystal Clear Cleaning Company</span>
        <span>Lahore · Serving all of Pakistan · 24/7</span>
      </div>
    </footer>
  );
}

export function Grid3({ children }: { children: ReactNode }) {
  return <div className="grid grid-cols-3 gap-[clamp(10px,1.2vw,20px)] max-xl:grid-cols-2 max-sm:grid-cols-1">{children}</div>;
}

export function Spot({ n, title, text }: { n: number; title: string; text: string }) {
  return (
    <div
      className="spot relative isolate flex min-h-[clamp(220px,20vw,320px)] flex-col justify-between overflow-hidden rounded-(--r) bg-coal p-[clamp(22px,2.4vw,40px)] shadow-[inset_0_0_0_1px_var(--color-line)] before:absolute before:left-[calc(var(--mx,50%)-210px)] before:top-[calc(var(--my,50%)-210px)] before:-z-10 before:size-[420px] before:bg-[radial-gradient(circle,rgba(222,255,18,.28),transparent_62%)] before:opacity-0 before:transition-opacity before:duration-400 hover:before:opacity-100"
      data-reveal=""
    >
      <span className="font-serif text-[clamp(34px,3.4vw,58px)] italic leading-none text-lime">{String(n).padStart(2, "0")}</span>
      <div>
        <h3 className="t-h3 mb-[10px] [--fs:clamp(19px,1.7vw,28px)]">{title}</h3>
        <p className="text-[15px] text-[#b9b9b0]">{text}</p>
      </div>
    </div>
  );
}
