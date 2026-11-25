import Btn from "@/components/Btn";
import TransitionLink from "@/components/TransitionLink";
import { Cta, Glow, Img, Marquee, Section, Stats } from "@/components/Blocks";
import { Arrow, Next, Prev } from "@/components/Icons";
import { REVIEWS, SERVICES, STEPS } from "@/lib/content";
import { cx, headRow, photoCap, shot, shotImg } from "@/lib/ui";

const PREVIEW = [
  { p: "-0.12", items: [["p-living", "Double-height lounge with chandelier after cleaning", "Lounge"], ["p-kitchen-wood", "Kitchen after post-construction cleaning", "Kitchen"]] },
  { p: "0.16", items: [["p-hall", "Polished marble floor in a hallway", "Marble hall"], ["p-bedroom", "Master bedroom after deep cleaning", "Bedroom"]] },
  { p: "-0.06", items: [["p-stairs", "Wooden staircase after cleaning", "Staircase"], ["p-kitchen-dark", "Dark glass kitchen after cleaning", "Kitchen"]] },
];

const TCARD = [
  "bg-ink text-bone shadow-[0_30px_60px_-30px_rgba(0,0,0,.5)]",
  "bg-lime text-ink shadow-[0_30px_60px_-30px_rgba(0,0,0,.5)]",
  "bg-white text-ink shadow-[0_30px_60px_-30px_rgba(0,0,0,.5),inset_0_0_0_1px_rgba(0,0,0,.12)]",
];

const roundBtn =
  "rbtn grid size-14 place-items-center rounded-full shadow-[inset_0_0_0_1px_currentColor] transition-colors duration-[350ms] hover:bg-ink hover:text-lime [&_svg]:w-4";

const scardBase =
  "scard group/card relative isolate flex h-[min(66svh,600px)] min-h-[440px] w-[min(78vw,460px)] flex-none snap-center flex-col overflow-hidden rounded-(--r) p-[clamp(18px,1.8vw,30px)] [transform-style:preserve-3d] group-[.is-pinned]/hs:h-[min(52svh,600px)] group-[.is-pinned]/hs:min-h-[340px]";
const scardTop = "absolute top-[clamp(16px,1.6vw,26px)] text-[13px] font-extrabold tracking-[.1em] [font-stretch:120%]";
const scardGo =
  "inline-flex items-center gap-[10px] text-[12px] font-bold uppercase tracking-[.1em] [&_svg]:w-[14px] [&_svg]:transition-[translate] [&_svg]:duration-500 [&_svg]:ease-expo group-hover/card:[&_svg]:translate-x-1 group-hover/card:[&_svg]:-translate-y-1";

export default function Home() {
  return (
    <>
      {/* ---------- hero ---------- */}
      <section className="hero relative flex min-h-svh items-center overflow-hidden pb-[clamp(40px,5vw,70px)] pt-[clamp(110px,12vw,170px)] max-lg:items-start">
        <Glow />
        <canvas className="hero__dust pointer-events-none absolute inset-0 size-full opacity-90" aria-hidden="true" />
        <div className="wrap relative grid grid-cols-[minmax(0,1.5fr)_minmax(0,.9fr)] items-center gap-[clamp(24px,4vw,72px)] max-lg:grid-cols-1">
          <div className="hero__copy">
            <p className="eyebrow">Post-construction cleaning · Lahore → all of Pakistan</p>
            <h1 className="t-display mb-[clamp(20px,2.4vw,36px)] mt-[clamp(18px,2vw,30px)] [--fs:clamp(42px,6.3vw,124px)]" data-split="" data-now="">
              After the builders leave, <em className="text-lime">we make it</em> crystal clear.
            </h1>
            <p className="lede hero__lede">
              C4 turns dusty, just-finished sites into spotless, move-in-ready spaces — and keeps homes, offices and whole facilities that way. Shining standards, spotless results.
            </p>
            <div className="hero__cta mt-[clamp(22px,2.6vw,40px)] flex flex-wrap gap-3">
              <Btn href="/contact#quote" size="lg">Get a free estimate</Btn>
              <Btn href="/services" variant="ghost" size="lg">Our services</Btn>
            </div>
            <ul className="hero__meta mt-[clamp(28px,3.6vw,56px)] flex flex-wrap gap-x-[34px] gap-y-[10px] border-t border-line pt-[22px] text-[13px] text-mute [&_b]:block [&_b]:text-[clamp(20px,1.8vw,28px)] [&_b]:font-extrabold [&_b]:text-bone [&_b]:[font-stretch:115%]">
              <li><b>24/7</b>We work for you</li>
              <li><b>350+</b>Satisfied clients</li>
              <li><b>500+</b>Spaces cleaned</li>
            </ul>
          </div>

          <div className="hero__panel relative w-full max-w-[520px] justify-self-end max-lg:max-w-none max-lg:justify-self-stretch">
            <div className="badge pointer-events-none absolute -right-[18px] -top-[18px] z-[3] aspect-square w-[clamp(96px,9vw,140px)] max-lg:-top-[30px] max-lg:right-2" aria-hidden="true">
              <svg viewBox="0 0 120 120" className="size-full animate-spin-slow">
                <circle cx="60" cy="60" r="60" fill="#DEFF12" />
                <defs><path id="bc" d="M60 60m-44 0a44 44 0 1 1 88 0a44 44 0 1 1-88 0" /></defs>
                <text className="fill-ink text-[11.5px] font-bold uppercase tracking-[.16em]"><textPath href="#bc">Call for estimate · We work 24/7 · </textPath></text>
                <path d="M48 72 72 48M54 48h18v18" fill="none" stroke="#0a0a0a" strokeWidth="4" />
              </svg>
            </div>
            <div className="group/wipe relative aspect-[3/4] max-h-[66svh] w-full touch-pan-y select-none justify-self-end overflow-hidden rounded-(--r) bg-ash max-lg:aspect-[4/5] max-lg:max-h-none" data-wipe="" data-cursor="Wipe">
              <Img name="p-foyer" alt="Polished marble foyer after a C4 post-construction clean" priority className="absolute inset-0 size-full object-cover" />
              <canvas aria-hidden="true" className="absolute inset-0 size-full" />
              <div className="wipe__hud absolute left-[14px] top-[14px] flex items-center gap-[10px] rounded-full bg-[rgba(10,10,10,.72)] px-3 py-2 text-[11px] font-bold uppercase tracking-[.12em] backdrop-blur-[8px]">
                <span>Dust removed</span><b className="min-w-[3.2ch] text-right tabular-nums text-lime">0%</b>
              </div>
              <div className="absolute bottom-[18px] left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-lime px-4 py-[10px] text-[11px] font-extrabold uppercase tracking-[.12em] text-ink transition-[opacity,translate] duration-500 ease-expo group-[.is-touched]/wipe:translate-y-3 group-[.is-touched]/wipe:opacity-0">
                ← Wipe the dust away →
              </div>
              <div className="absolute inset-x-[14px] bottom-[14px] flex translate-y-[140%] items-center justify-between rounded-[14px] bg-lime px-4 py-[14px] text-[13px] font-extrabold uppercase tracking-[.04em] text-ink transition-[translate] duration-800 ease-expo [font-stretch:112%] group-[.is-clean]/wipe:translate-y-0">
                <span>Handover ready.</span>
                <button type="button" data-wipe-reset="" className="link-u">Dust it again</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Marquee variant="tilt" items={["Post-construction", <em key="a">Commercial</em>, "Residential deep clean", <em key="b">Window &amp; facade</em>, "Facility management"]} />

      {/* ---------- manifesto ---------- */}
      <Section>
        <div className="wrap">
          <p className="eyebrow mb-[2em]">Why C4</p>
          <p data-words="" className="max-w-[18em] text-[clamp(26px,4.2vw,76px)] font-semibold leading-[1.06] tracking-[-.03em] [font-stretch:108%] [&_.w]:inline-block">
            Construction leaves dust in every vent, haze on every tile and paint on every pane. We are the last crew on site — the one that makes the whole project finally look finished.
          </p>
          <div className="mt-[clamp(40px,6vw,96px)] grid grid-cols-3 gap-6 border-t border-line pt-7 max-md:grid-cols-1 [&_h4]:mb-[10px] [&_h4]:text-[13px] [&_h4]:font-bold [&_h4]:uppercase [&_h4]:tracking-[.12em] [&_h4]:text-lime [&_p]:text-[#bdbdb4]">
            <div data-reveal=""><h4>Trusted professionals</h4><p>Every team member is professionally trained to deliver consistent, high-quality cleaning.</p></div>
            <div data-reveal=""><h4>Transparent pricing</h4><p>No hidden charges — clear, fair pricing that reflects premium service.</p></div>
            <div data-reveal=""><h4>Guaranteed satisfaction</h4><p>Thorough checklists and a final review so no corner is missed.</p></div>
          </div>
        </div>
      </Section>

      {/* ---------- services: horizontal scroll (pinned on desktop) ---------- */}
      <section className="group/hs relative overflow-hidden bg-coal" data-hscroll="" id="services">
        <div className="wrap mb-[clamp(28px,3.4vw,54px)] flex flex-wrap items-end justify-between gap-6 pt-[clamp(64px,8vw,120px)] group-[.is-pinned]/hs:mb-[clamp(20px,2.4vw,36px)] group-[.is-pinned]/hs:pt-[clamp(84px,7vw,110px)]">
          <div>
            <p className="eyebrow">Services</p>
            <h2 className="t-h2 mt-[.3em]" data-split="">One crew.<br /><em className="text-lime">Five ways</em> to shine.</h2>
          </div>
          <Btn href="/services" variant="ghost">All services</Btn>
        </div>
        <div className="snap-x snap-mandatory overflow-x-auto [-webkit-overflow-scrolling:touch] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden group-[.is-pinned]/hs:snap-none group-[.is-pinned]/hs:overflow-visible">
          <div className="hs__track flex w-max gap-[clamp(14px,1.6vw,26px)] px-(--pad) pb-[clamp(64px,8vw,120px)] will-change-transform group-[.is-pinned]/hs:pb-[clamp(60px,7vw,96px)]">
            {SERVICES.map((s) => (
              <TransitionLink
                key={s.id}
                href={`/services#${s.id}`}
                data-tilt=""
                data-cursor="View"
                className={cx(scardBase, "justify-end bg-ash after:absolute after:inset-0 after:-z-10 after:bg-[linear-gradient(180deg,rgba(10,10,10,.1)_20%,rgba(10,10,10,.92))]")}
              >
                <Img name={s.img} alt={s.name} className="absolute -inset-[6%] -z-20 h-[112%] w-[112%] object-cover brightness-60 grayscale-70 transition-[scale,filter] duration-[1200ms] ease-expo group-hover/card:scale-[1.07] group-hover/card:filter-none" />
                <span className={cx(scardTop, "left-[clamp(18px,1.8vw,30px)]")}>{s.n} / 05</span>
                {s.tag && <span className="absolute right-[clamp(18px,1.8vw,30px)] top-[clamp(16px,1.6vw,26px)] rounded-full bg-lime px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[.12em] text-ink">{s.tag}</span>}
                <h3 className="t-h3">{s.name}</h3>
                <p className="mb-[18px] mt-3 max-w-[30em] text-[15px] text-soft">{s.desc}</p>
                <span className={cx(scardGo, "text-lime")}>See what&apos;s included <Arrow /></span>
              </TransitionLink>
            ))}
            <TransitionLink href="/contact#quote" data-cursor="Go" className={cx(scardBase, "justify-between bg-lime pt-16 text-ink")}>
              <span className={cx(scardTop, "left-[clamp(18px,1.8vw,30px)]")}>Next →</span>
              <h3 className="t-h2 [--fs:clamp(30px,3.3vw,54px)]">Not sure what you need?</h3>
              <span className={scardGo}>Build a quote in 60 seconds <Arrow /></span>
            </TransitionLink>
          </div>
        </div>
        <div className="hs__bar absolute inset-x-(--pad) bottom-[clamp(28px,3.4vw,54px)] hidden h-0.5 bg-line group-[.is-pinned]/hs:block">
          <i className="block h-full origin-left bg-lime [transform:scaleX(0)]" />
        </div>
      </section>

      {/* ---------- stats ---------- */}
      <Section tone="lime">
        <div className="wrap">
          <div className={cx(headRow, "mb-[clamp(30px,5vw,80px)]")}>
            <h2 className="t-h2" data-split="">Numbers that<br />stay <em>spotless.</em></h2>
            <p className="lede max-w-[26em]" data-reveal="">We combine expertise, reliability and top-tier cleaning standards to deliver exceptional results every time.</p>
          </div>
          <Stats />
        </div>
      </Section>

      {/* ---------- process ---------- */}
      <Section tone="lime" className="pt-0">
        <div className="wrap grid grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)] gap-[clamp(30px,6vw,120px)] max-lg:grid-cols-1">
          <div className="sticky top-[120px] self-start max-lg:static">
            <p className="eyebrow">How we work</p>
            <h2 className="t-h2 mb-[.5em] mt-[.3em]" data-split="">Simple<br />4-step<br /><em>process.</em></h2>
            <Btn href="/contact#quote" variant="ink">Start step one</Btn>
          </div>
          <div className="proc__list relative pl-[clamp(34px,4vw,70px)]">
            <div className="proc__rail absolute bottom-[10px] left-2 top-[10px] w-0.5 bg-black/15"><i className="block size-full origin-top bg-ink [transform:scaleY(0)]" /></div>
            {STEPS.map((s) => (
              <div
                key={s.n}
                className="step relative border-b border-black/20 py-[clamp(22px,3vw,44px)] before:absolute before:left-[calc(-1*clamp(34px,4vw,70px)+1px)] before:top-[clamp(34px,4vw,60px)] before:size-4 before:rounded-full before:border-2 before:border-ink before:bg-lime before:transition-[background-color,scale] before:duration-500 before:ease-expo [&.is-on]:before:scale-130 [&.is-on]:before:bg-ink"
              >
                <span className="font-serif text-[clamp(20px,2vw,30px)] italic">{s.n}</span>
                <h3 className="t-h3 mb-3 mt-1.5 [--fs:clamp(28px,4vw,68px)]">{s.title}</h3>
                <p className="max-w-[32em] text-[clamp(15px,1.15vw,19px)]">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* ---------- project preview ---------- */}
      <Section>
        <div className="wrap">
          <div className={headRow}>
            <div>
              <p className="eyebrow">Recent handovers</p>
              <h2 className="t-h2 mt-[.3em]" data-split="">Finished looks<br />like <em className="text-lime">this.</em></h2>
            </div>
            <Btn href="/projects" variant="ghost">See all projects</Btn>
          </div>
          <div className="mt-[clamp(36px,5vw,80px)] grid grid-cols-3 gap-[clamp(10px,1.4vw,24px)] max-sm:grid-cols-2">
            {PREVIEW.map((c, i) => (
              <div key={i} data-parallax={c.p} className={cx("grid content-start gap-[clamp(10px,1.4vw,24px)]", i === 1 && "mt-[14vw] max-sm:mt-[60px]", i === 2 && "max-sm:hidden")}>
                {c.items.map(([img, alt, cap]) => (
                  <TransitionLink key={img} className={cx(shot, "block aspect-[3/4]")} href="/projects" data-clip="" data-cursor="Open">
                    <Img name={img} alt={alt} className={shotImg} />
                    <span className={photoCap}>{cap}</span>
                  </TransitionLink>
                ))}
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* ---------- coverage ---------- */}
      <Section tone="coal">
        <div className="wrap grid grid-cols-[minmax(0,.85fr)_minmax(0,1.15fr)] items-center gap-[clamp(24px,4vw,80px)] max-lg:grid-cols-1">
          <div>
            <p className="eyebrow">Coverage</p>
            <h2 className="t-h2 mb-[.5em] mt-[.3em]" data-split="">Based in Lahore.<br /><em className="text-lime">On site</em> anywhere in Pakistan.</h2>
            <p className="lede" data-reveal="">Our crews travel for projects nationwide — from a single villa to an entire tower. Pick a city to see the route from our Lahore base.</p>
            <div className="cities mt-[clamp(22px,2.6vw,40px)] flex flex-wrap gap-2" data-reveal="" />
            <p className="mt-[22px] text-[13px] text-mute">Don&apos;t see your city? We still come to you — <TransitionLink className="link-u" href="/contact#quote">ask us</TransitionLink>.</p>
          </div>
          <div className="cover-map relative overflow-hidden rounded-(--r) bg-coal bg-[radial-gradient(circle_at_70%_40%,rgba(222,255,18,.1),transparent_55%)] shadow-[inset_0_0_0_1px_var(--color-line)]" data-reveal="">
            <svg id="cover-svg" className="h-auto w-full" viewBox="0 0 640 560" role="img" aria-label="Network of Pakistani cities served from Lahore" />
          </div>
        </div>
      </Section>

      {/* ---------- testimonials ---------- */}
      <Section tone="bone">
        <div className="wrap grid grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)] items-center gap-[clamp(30px,6vw,110px)] max-lg:grid-cols-1">
          <div>
            <p className="eyebrow">Happy customers</p>
            <h2 className="t-h2 mb-[.4em] mt-[.3em]" data-split="">Rated<br />5 out of 5.</h2>
            <p className="lede" data-reveal="">Drag the cards, or use the arrows.</p>
            <div className="mt-7 flex items-center gap-[10px]">
              <button data-tprev="" aria-label="Previous review" className={roundBtn}><Prev /></button>
              <button data-tnext="" aria-label="Next review" className={roundBtn}><Next /></button>
              <span data-tcount="" className="ml-[10px] font-bold tracking-[.1em]">01 / 03</span>
            </div>
          </div>
          <div className="stack relative h-[clamp(400px,36vw,500px)] touch-pan-y max-lg:h-[clamp(380px,100vw,460px)]" data-cursor="Drag">
            {REVIEWS.map((r, i) => (
              <article key={r.name} className={cx("tcard absolute inset-0 flex cursor-grab flex-col justify-between rounded-(--r) p-[clamp(22px,2.8vw,44px)] will-change-transform", TCARD[i % 3])}>
                <div>
                  <div className="mb-[18px] text-[14px] tracking-[.2em]" aria-label="5 out of 5">★★★★★</div>
                  <blockquote className="text-[clamp(19px,2vw,32px)] font-semibold leading-[1.18] tracking-[-.02em] [font-stretch:106%]">“{r.quote}”</blockquote>
                </div>
                <footer className="flex items-end justify-between text-[13px] font-bold uppercase tracking-[.08em]">
                  {r.name}<span className="font-medium opacity-70">{r.city}</span>
                </footer>
              </article>
            ))}
          </div>
        </div>
      </Section>

      <Cta />
    </>
  );
}
