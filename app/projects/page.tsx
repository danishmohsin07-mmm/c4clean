import type { Metadata } from "next";
import Gallery from "@/components/Gallery";
import { Cta, PageHero, Section, Stats } from "@/components/Blocks";

export const metadata: Metadata = {
  title: "Projects",
  description: "A gallery of homes and spaces handed over spotless by C4 Cleaning, Lahore.",
};

export default function Projects() {
  return (
    <>
      <PageHero crumb="Projects" row={<p className="lede" data-reveal="">Real spaces cleaned by our crews — residential projects across Lahore, photographed at handover.</p>}>
        Proof, not <em className="text-lime">promises.</em>
      </PageHero>
      <Section className="pt-0">
        <div className="wrap">
          <Gallery />
        </div>
      </Section>
      <Section tone="lime"><div className="wrap"><Stats /></div></Section>
      <Cta>Your project <em>next?</em></Cta>
    </>
  );
}
