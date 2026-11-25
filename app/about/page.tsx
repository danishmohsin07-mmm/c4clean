import type { Metadata } from "next";
import Btn from "@/components/Btn";
import { Cta, Grid3, Img, Marquee, PageHero, Section, Spot, Stats } from "@/components/Blocks";
import { VALUES } from "@/lib/content";
import { cx, headRow } from "@/lib/ui";

export const metadata: Metadata = {
  title: "About",
  description: "C4 Cleaning is a professional cleaning company in Lahore built on trust, professionalism and attention to detail.",
};

export default function About() {
  return (
    <>
      <PageHero crumb="About">Setting new <em className="text-lime">standards.</em></PageHero>

      <Section className="pt-0">
        <div className="wrap grid grid-cols-2 items-start gap-[clamp(24px,5vw,100px)] max-lg:grid-cols-1">
          <div className="relative aspect-[4/5] overflow-hidden rounded-(--r)" data-clip="">
            <Img name="p-lounge" alt="Formal lounge cleaned by C4" data-parallax="0.14" className="absolute inset-x-0 -inset-y-[10%] h-[120%] w-full object-cover" />
          </div>
          <div>
            <p className="eyebrow">Who we are</p>
            <h2 className="t-h3 mb-[1em] mt-[.6em] [--fs:clamp(26px,3.2vw,56px)]" data-split="">
              Built on trust, professionalism and <em className="text-lime">attention to detail.</em>
            </h2>
            <div className="text-[clamp(16px,1.3vw,21px)] text-soft [&_p+p]:mt-[1.1em]" data-reveal="">
              <p>C4 Cleaning is a professional cleaning company dedicated to delivering high-quality, reliable and affordable cleaning solutions for residential, commercial and specialized spaces. We take pride in setting new standards in cleanliness and hygiene.</p>
              <p>Our experienced team uses modern equipment, safe cleaning products and proven techniques to ensure consistent, spotless results. Whether it is routine maintenance, deep cleaning or post-construction cleanup, we are committed to a stress-free experience and service that exceeds expectations.</p>
            </div>
            <div className="mt-8" data-reveal=""><Btn href="/contact#quote">Work with us</Btn></div>
          </div>
        </div>
      </Section>

      <Marquee variant="tilt" items={["Trust", <em key="a">Professionalism</em>, "Attention to detail", <em key="b">Peace of mind</em>]} />

      <Section>
        <div className="wrap">
          <div className={cx(headRow, "mb-[clamp(30px,5vw,80px)]")}>
            <h2 className="t-h2" data-split="">Five years,<br /><em className="text-lime">in numbers.</em></h2>
          </div>
          <Stats dark />
        </div>
      </Section>

      <Section tone="coal">
        <div className="wrap">
          <p className="eyebrow">What we stand for</p>
          <h2 className="t-h2 mb-[clamp(28px,4vw,60px)] mt-[.3em]" data-split="">Six things we<br /><em className="text-lime">never</em> compromise.</h2>
          <Grid3>
            {VALUES.map((v, i) => <Spot key={v.title} n={i + 1} title={v.title} text={v.text} />)}
          </Grid3>
        </div>
      </Section>

      <Cta>Let&apos;s make it <em>spotless.</em></Cta>
    </>
  );
}
