import { FAQS } from "@/lib/content";
import { Section } from "./Blocks";

/* Plain <details> accordion: readable with no JavaScript, so search engines and AI crawlers see every answer. */
export default function Faq() {
  return (
    <Section id="faq" aria-labelledby="faq-title">
      <div className="wrap grid grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)] gap-[clamp(30px,6vw,110px)] max-lg:grid-cols-1">
        <div className="sticky top-[120px] self-start max-lg:static">
          <p className="eyebrow">FAQ</p>
          <h2 id="faq-title" className="t-h2 mt-[.3em] [--fs:clamp(36px,4.4vw,76px)]" data-split="">
            Questions,<br /><em className="text-lime">answered.</em>
          </h2>
        </div>
        <div className="border-t border-line">
          {FAQS.map((f) => (
            <details key={f.q} className="faq group border-b border-line" data-reveal="">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-[clamp(18px,2vw,28px)] text-[clamp(18px,1.6vw,26px)] font-semibold leading-[1.25] tracking-[-.01em] [font-stretch:106%] transition-colors duration-300 hover:text-lime [&::-webkit-details-marker]:hidden">
                <h3>{f.q}</h3>
                <span aria-hidden="true" className="relative mt-[.3em] size-[18px] flex-none before:absolute before:inset-x-0 before:top-1/2 before:h-0.5 before:-translate-y-1/2 before:bg-current after:absolute after:inset-y-0 after:left-1/2 after:w-0.5 after:-translate-x-1/2 after:bg-current after:transition-[rotate] after:duration-500 after:ease-expo group-open:after:rotate-90" />
              </summary>
              <p className="max-w-[44em] pb-[clamp(18px,2vw,28px)] pr-10 text-[clamp(15px,1.15vw,18px)] leading-[1.6] text-soft">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </Section>
  );
}
