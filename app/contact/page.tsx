import JsonLd from "@/components/JsonLd";
import { breadcrumbLd, pageMeta } from "@/lib/seo";
import Estimator from "@/components/Estimator";
import ContactForm from "@/components/ContactForm";
import { Marquee, PageHero, Section } from "@/components/Blocks";
import { CONTACT, WA_URL } from "@/lib/content";
import { cx } from "@/lib/ui";

export const metadata = pageMeta({
  title: "Get a Free Cleaning Estimate | Contact C4",
  description: "Get a free cleaning estimate in 60 seconds and send it on WhatsApp. Call +92 329 6017412 or email info@c4cleanings.com. DHA Phase 6, Lahore. Open 24/7.",
  path: "/contact",
  keywords: ["cleaning quote Lahore", "cleaning company contact Lahore", "cleaning estimate Pakistan"],
});

const card = "flex flex-col justify-between break-words rounded-(--r) p-[clamp(18px,2vw,30px)] shadow-[inset_0_0_0_1px_var(--color-line)] transition-[background-color,color,translate] duration-500 ease-expo";
const linkCard = cx(card, "min-h-[190px] max-xs:min-h-[130px] hover:-translate-y-1.5 hover:bg-lime hover:text-ink");
const small = "text-[11px] font-bold uppercase tracking-[.14em] opacity-70";
const big = "text-[clamp(17px,1.5vw,24px)] font-bold leading-[1.15] [font-stretch:108%]";

export default function Contact() {
  return (
    <>
      <PageHero crumb="Contact" title="Contact C4 Cleaning in Lahore for a free estimate" className="pb-[clamp(30px,4vw,60px)]">
        Let&apos;s get it <em className="text-lime">clean.</em>
      </PageHero>

      <Section className="pt-0" id="message">
        <div className="wrap grid grid-cols-[minmax(0,.75fr)_minmax(0,1.25fr)] gap-[clamp(30px,6vw,110px)] max-lg:grid-cols-1">
          <div>
            <p className="eyebrow">Send us a message</p>
            <h2 className="t-h2 mt-[.3em] [--fs:clamp(36px,4.4vw,76px)]" data-split="">Tell us about<br />the <em className="text-lime">space.</em></h2>
            <p className="lede mt-[.8em]" data-reveal="">Leave your number and we&apos;ll call you back with a free, no-obligation estimate.</p>
          </div>
          <ContactForm />
        </div>
      </Section>

      <Section tone="coal" id="quote">
        <div className="wrap mb-[clamp(24px,3vw,44px)]">
          <p className="eyebrow">Prefer a detailed quote?</p>
          <h2 className="t-h2 mt-[.3em] [--fs:clamp(32px,3.8vw,64px)]" data-split="">Build it in <em className="text-lime">60 seconds.</em></h2>
        </div>
        <Estimator />
      </Section>

      <Section>
        <div className="wrap">
          <p className="eyebrow">Or reach us directly</p>
          <h2 className="t-h2 mb-[clamp(28px,4vw,60px)] mt-[.3em]" data-split="">We work for you <em className="text-lime">24/7.</em></h2>
          <div className="grid grid-cols-4 gap-[clamp(10px,1.2vw,20px)] max-xl:grid-cols-2 max-xs:grid-cols-1">
            <a className={linkCard} href={`tel:${CONTACT.phone}`} data-reveal=""><small className={small}>Call for estimate</small><b className={big}>{CONTACT.phoneText}</b></a>
            <a className={linkCard} href={WA_URL} target="_blank" rel="noopener" data-reveal=""><small className={small}>WhatsApp</small><b className={big}>Chat with the team ↗</b></a>
            <a className={linkCard} href={`mailto:${CONTACT.email}`} data-reveal=""><small className={small}>Email</small><b className={big}>{CONTACT.email}</b></a>
            <a className={linkCard} href={CONTACT.instagram} target="_blank" rel="noopener" data-reveal=""><small className={small}>Instagram</small><b className={big}>{CONTACT.instagramHandle} ↗</b></a>
          </div>
          <div className={cx(card, "mt-[clamp(10px,1.2vw,20px)] min-h-[150px]")} data-reveal="">
            <small className={small}>Head office</small><b className={big}>{CONTACT.address} — crews dispatched nationwide</b>
          </div>
        </div>
      </Section>

      <Marquee items={["Shining standards", <em key="a">Spotless results</em>]} />
      <JsonLd data={breadcrumbLd("Contact", "/contact")} />
    </>
  );
}
