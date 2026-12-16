import JsonLd from "@/components/JsonLd";
import { breadcrumbLd, pageMeta } from "@/lib/seo";
import Gallery from "@/components/Gallery";
import { Cta, PageHero, Section, Stats } from "@/components/Blocks";

export const metadata = pageMeta({
  title: "Post-Construction Cleaning Projects in Lahore",
  description: "Before-handover photos of homes cleaned by C4 in Lahore: marble floors, kitchens, bedrooms, lounges and staircases left spotless after construction.",
  path: "/projects",
  keywords: ["post construction cleaning before after", "cleaning projects Lahore", "marble floor cleaning Lahore"],
});

export default function Projects() {
  return (
    <>
      <PageHero crumb="Projects" title="Post-construction cleaning projects in Lahore" row={<p className="lede" data-reveal="">Real spaces cleaned by our crews — residential projects across Lahore, photographed at handover.</p>}>
        Proof, not <em className="text-lime">promises.</em>
      </PageHero>
      <Section className="pt-0">
        <div className="wrap">
          <Gallery />
        </div>
      </Section>
      <Section tone="lime"><div className="wrap"><Stats /></div></Section>
      <Cta>Your project <em>next?</em></Cta>
      <JsonLd data={breadcrumbLd("Projects", "/projects")} />
    </>
  );
}
