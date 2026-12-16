import JsonLd from "@/components/JsonLd";
import { breadcrumbLd, pageMeta, servicesLd } from "@/lib/seo";
import Btn from "@/components/Btn";
import { Cta, Grid3, Img, Marquee, PageHero, Section, Spot } from "@/components/Blocks";
import { Swap, Tick } from "@/components/Icons";
import { PROMISES, SERVICES } from "@/lib/content";
import { cx, headRow } from "@/lib/ui";

export const metadata = pageMeta({
  title: "Post-Construction, Office & Deep Cleaning Services",
  description: "Post-construction cleaning, commercial and office cleaning, residential deep cleaning, window & facade cleaning and facility management in Lahore and across Pakistan.",
  path: "/services",
  keywords: ["post construction cleaning services", "office cleaning services Lahore", "deep cleaning services Lahore", "facade cleaning", "facility management services Pakistan"],
});

/* card colours run lime → ash → bone → ash → bone */
const svcTone = (i: number) => (i === 0 ? "bg-lime text-ink" : i % 2 ? "bg-bone text-ink" : "bg-ash");
const label = "pointer-events-none absolute top-[14px] rounded-full px-3 py-[7px] text-[11px] font-bold uppercase tracking-[.12em]";

export default function Services() {
  return (
    <>
      <PageHero
        crumb="Services"
        title="Cleaning services in Lahore & across Pakistan"
        row={
          <>
            <p className="lede" data-reveal="">Five services, one standard. Post-construction is where we made our name — and the same crew discipline runs through everything else.</p>
            <Btn href="/contact#quote" size="lg">Get a quote</Btn>
          </>
        }
      >
        What we <em className="text-lime">do.</em>
      </PageHero>

      <Marquee items={SERVICES.map((s) => s.short)} dir="r" />

      {/* ---------- service cards: stack on scroll on large screens ---------- */}
      <Section className="pb-10">
        <div className="wrap stackable">
          {SERVICES.map((s, i) => (
            <article
              key={s.id}
              id={s.id}
              className={cx(
                "svc relative mb-[clamp(16px,2vw,30px)] grid origin-top scroll-mt-[90px] grid-cols-2 gap-[clamp(20px,3.4vw,64px)] rounded-(--r) p-[clamp(20px,3vw,56px)] shadow-[inset_0_0_0_1px_var(--color-line)] will-change-transform stack-desk:sticky stack-desk:top-[92px] max-lg:grid-cols-1",
                svcTone(i)
              )}
            >
              <div>
                <div className="mb-[clamp(14px,2vw,30px)] flex justify-between text-[12px] font-bold uppercase tracking-[.14em]">
                  <span>{s.n} / 05</span><span>{s.tag || "C4 service"}</span>
                </div>
                <h2 className="t-h2 [--fs:clamp(30px,4.2vw,76px)]">{s.name}</h2>
                <p className="mb-[22px] mt-4 max-w-[34em] text-[clamp(15px,1.2vw,19px)] opacity-86">{s.desc}</p>
                <ul className="ticks">
                  {s.ticks.map((t) => (
                    <li
                      key={t}
                      className="flex items-start gap-3 border-t border-current/18 py-[10px] text-[15px] [&_path]:[stroke-dasharray:24] [&_path]:[stroke-dashoffset:24] [&_svg]:mt-0.5 [&_svg]:size-[18px] [&_svg]:flex-none [&.is-in_path]:[stroke-dashoffset:0] [&.is-in_path]:[transition:stroke-dashoffset_.6s_var(--ease-expo)_.1s]"
                    >
                      <Tick /><span>{t}</span>
                    </li>
                  ))}
                </ul>
                <Btn href={`/contact#${s.id}`} variant="ink" className="mt-6">Get a quote</Btn>
              </div>
              <div className="relative min-h-[300px] overflow-hidden rounded-[calc(var(--r)-6px)] bg-black max-lg:aspect-[4/3] max-lg:min-h-0">
                <Img name={s.img} alt={`${s.name} by C4 Cleaning: ${s.alt}`} sizes="(max-width: 900px) 100vw, 45vw" className="absolute inset-0 size-full object-cover" />
              </div>
            </article>
          ))}
        </div>
      </Section>

      {/* ---------- before / after slider ---------- */}
      <Section>
        <div className="wrap">
          <div className={cx(headRow, "mb-[clamp(24px,3vw,50px)]")}>
            <div>
              <p className="eyebrow">Try it</p>
              <h2 className="t-h2 mt-[.3em]" data-split="">Drag from dust<br />to <em className="text-lime">done.</em></h2>
            </div>
            <p className="lede max-w-[26em]" data-reveal="">Fine construction dust dulls every surface it lands on. Slide the handle to feel the difference a proper final clean makes.</p>
          </div>
          <div className="cmp relative aspect-video overflow-hidden rounded-(--r) bg-black [--pos:50%] max-md:aspect-[4/5]" data-reveal="" data-cursor="Drag">
            <Img name="p-pantry" alt="Pantry with spotless cabinets and counters after a final post-construction clean" sizes="(max-width: 1440px) 100vw, 1300px" className="absolute inset-0 size-full object-cover" />
            <div className="dust-noise absolute inset-0 [clip-path:inset(0_calc(100%-var(--pos))_0_0)]">
              <Img name="p-pantry" alt="" aria-hidden="true" sizes="(max-width: 1440px) 100vw, 1300px" className="absolute inset-0 size-full object-cover blur-[1.2px] brightness-72 contrast-72 saturate-45 sepia-55" />
            </div>
            <div className="pointer-events-none absolute inset-y-0 left-(--pos) w-0.5 -translate-x-px bg-lime">
              <i className="absolute left-1/2 top-1/2 -m-[29px] grid size-[58px] place-items-center rounded-full bg-lime text-ink [&_svg]:w-[22px]"><Swap /></i>
            </div>
            <span className={cx(label, "left-[14px] bg-[rgba(10,10,10,.72)]")}>Site dust</span>
            <span className={cx(label, "right-[14px] bg-lime text-ink")}>C4 clean</span>
            <input type="range" min={0} max={100} defaultValue={50} aria-label="Compare dusty and clean" className="absolute inset-0 m-0 size-full cursor-ew-resize touch-pan-y opacity-0" />
          </div>
          <p className="mt-3 text-[12px] text-mute">Interactive illustration: the dusty side is a simulated effect applied to a photo of a finished C4 job.</p>
        </div>
      </Section>

      <Section tone="coal">
        <div className="wrap">
          <p className="eyebrow">When you trust your space to us</p>
          <h2 className="t-h2 mb-[clamp(28px,4vw,60px)] mt-[.3em]" data-split="">You can <em className="text-lime">count on</em></h2>
          <Grid3>
            {PROMISES.map((p, i) => <Spot key={p.title} n={i + 1} title={p.title} text={p.text} />)}
          </Grid3>
        </div>
      </Section>

      <Cta>Got a site that needs <em>finishing?</em></Cta>
      <JsonLd data={[breadcrumbLd("Services", "/services"), ...servicesLd()]} />
    </>
  );
}
