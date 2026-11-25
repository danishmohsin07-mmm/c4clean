"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { gsap } from "gsap";
import Btn from "./Btn";
import { Next, PropIcon } from "./Icons";
import { CONTACT, PROPERTY_TYPES, QUOTE_CITIES, SERVICES, SITE_STAGES, WA_URL } from "@/lib/content";
import { prefersReduced } from "@/lib/smooth";
import { cx } from "@/lib/ui";

const MIN = 250, MAX = 50000;
const fmt = (n: number) => n.toLocaleString("en-US");

const fieldLabel = "mb-2 block text-[11px] font-bold uppercase tracking-[.14em] text-mute";
const fieldInput = "w-full rounded-none border-b border-line bg-transparent py-[10px] text-[18px] text-bone transition-colors duration-300 focus:border-lime focus:outline-0";

/* A ticket value that flicks in whenever it changes. */
function TVal({ children }: { children: string }) {
  const ref = useRef<HTMLElement>(null);
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    if (ref.current && !prefersReduced()) gsap.fromTo(ref.current, { y: 8, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, ease: "expo.out" });
  }, [children]);
  return <dd ref={ref} className="text-right font-bold">{children || "—"}</dd>;
}

function Row({ k, children }: { k: string; children: string }) {
  return (
    <div className="flex justify-between gap-4 border-b border-black/14 py-[11px]">
      <dt className="flex-none text-[11px] font-bold uppercase tracking-[.12em] opacity-70">{k}</dt>
      <TVal>{children}</TVal>
    </div>
  );
}

function Step({ on, n, title, children, setRef }: { on: boolean; n: number; title: ReactNode; children: ReactNode; setRef: (el: HTMLFieldSetElement | null) => void }) {
  return (
    <fieldset className={cx("min-w-0", on ? "block" : "hidden")} ref={setRef}>
      <legend className="mb-[clamp(18px,2.4vw,34px)]">
        <small className="mb-1.5 block font-serif text-[20px] italic text-lime">Step {n} of 4</small>
        <span className="text-[clamp(24px,3vw,48px)] font-extrabold uppercase leading-none tracking-[-.03em] [font-stretch:115%]">{title}</span>
      </legend>
      {children}
    </fieldset>
  );
}

/* big selectable tile backed by a hidden radio / checkbox */
function Opt({ type, checked, onChange, icon, children }: { type: "radio" | "checkbox"; checked: boolean; onChange: () => void; icon: string; children: ReactNode }) {
  return (
    <label className="group/opt relative block cursor-pointer">
      <input type={type} checked={checked} onChange={onChange} className="peer absolute inset-0 m-0 size-full cursor-pointer opacity-0" />
      <span className="flex min-h-[112px] flex-col justify-between gap-5 rounded-2xl p-4 text-[15px] font-bold shadow-[inset_0_0_0_1px_var(--color-line)] transition-[background-color,color,translate] duration-[350ms] ease-expo group-hover/opt:-translate-y-[3px] peer-checked:bg-lime peer-checked:text-ink peer-focus-visible:outline-2 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-lime max-sm:min-h-[96px] max-sm:text-[14px] [&_svg]:size-[26px]">
        <PropIcon name={icon} />
        {children}
      </span>
    </label>
  );
}

export default function Estimator() {
  const [step, setStep] = useState(0);
  const [err, setErr] = useState("");
  const [type, setType] = useState("");
  const [services, setServices] = useState<string[]>([]);
  const [sqft, setSqft] = useState(2500);
  const [stage, setStage] = useState(SITE_STAGES[0]);
  const [city, setCity] = useState(QUOTE_CITIES[0]);
  const [date, setDate] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const sets = useRef<(HTMLFieldSetElement | null)[]>([]);
  const mounted = useRef(false);

  /* /contact#post-construction (etc.) preselects that service */
  useEffect(() => {
    const pick = () => {
      const s = SERVICES.find((x) => x.id === window.location.hash.slice(1));
      if (s) setServices((cur) => (cur.includes(s.short) ? cur : [...cur, s.short]));
    };
    pick();
    window.addEventListener("hashchange", pick);
    return () => window.removeEventListener("hashchange", pick);
  }, []);

  useEffect(() => {
    if (!mounted.current) { mounted.current = true; return; }
    const el = sets.current[step];
    if (el && !prefersReduced()) gsap.fromTo(el.children, { opacity: 0, y: 24 }, { opacity: 1, y: 0, stagger: 0.06, duration: 0.7, ease: "expo.out" });
  }, [step]);

  const check = (i: number) => (i === 0 && !type ? "Pick the kind of property first." : i === 1 && !services.length ? "Choose at least one service." : "");
  const go = (i: number) => { setErr(""); setStep(Math.max(0, Math.min(3, i))); };
  const toggleService = (s: string) => setServices((cur) => (cur.includes(s) ? cur.filter((x) => x !== s) : [...cur, s]));

  const { waHref, mailHref } = useMemo(() => {
    const msg =
      "Hello C4 Cleaning, I would like an estimate.\n" +
      `\nProperty: ${type || "-"}\nServices: ${services.join(", ") || "-"}\nApprox. area: ${fmt(sqft)} sq ft` +
      `\nSite status: ${stage || "-"}\nCity: ${city || "-"}\nPreferred date: ${date || "Flexible"}` +
      `\nName: ${name.trim() || "-"}\nPhone: ${phone.trim() || "-"}${notes.trim() ? "\nNotes: " + notes.trim() : ""}`;
    return {
      waHref: `https://wa.me/${CONTACT.wa}?text=${encodeURIComponent(msg)}`,
      mailHref: `mailto:${CONTACT.email}?subject=${encodeURIComponent("Cleaning estimate request" + (city ? " — " + city : ""))}&body=${encodeURIComponent(msg)}`,
    };
  }, [type, services, sqft, stage, city, date, name, phone, notes]);

  const pct = ((sqft - MIN) / (MAX - MIN)) * 100;
  const setRef = (i: number) => (el: HTMLFieldSetElement | null) => { sets.current[i] = el; };
  const optGrid = "grid grid-cols-[repeat(auto-fill,minmax(170px,1fr))] gap-[10px] max-sm:grid-cols-2";

  return (
    <div className="wrap grid grid-cols-[minmax(0,1.25fr)_minmax(0,.75fr)] items-start gap-[clamp(18px,3vw,54px)] max-xl:grid-cols-1">
      <form className="rounded-(--r) bg-coal p-[clamp(20px,3vw,50px)] shadow-[inset_0_0_0_1px_var(--color-line)]" id="estimator" noValidate onSubmit={(e) => e.preventDefault()}>
        <div className="mb-[clamp(22px,3vw,40px)] flex gap-1.5" aria-hidden="true">
          {[0, 1, 2, 3].map((i) => (
            <i key={i} className={cx("relative h-1 flex-1 overflow-hidden rounded bg-line after:absolute after:inset-0 after:origin-left after:bg-lime after:transition-[scale] after:duration-700 after:ease-expo", i <= step ? "after:scale-x-100" : "after:scale-x-0")} />
          ))}
        </div>

        <Step on={step === 0} n={1} title="What are we cleaning?" setRef={setRef(0)}>
          <div className={optGrid}>
            {PROPERTY_TYPES.map((t) => (
              <Opt key={t.label} type="radio" icon={t.icon} checked={type === t.label} onChange={() => setType(t.label)}>{t.label}</Opt>
            ))}
          </div>
        </Step>

        <Step on={step === 1} n={2} title="Which services?" setRef={setRef(1)}>
          <div className={optGrid}>
            {SERVICES.map((s) => (
              <Opt key={s.id} type="checkbox" icon="spark" checked={services.includes(s.short)} onChange={() => toggleService(s.short)}>{s.short}</Opt>
            ))}
          </div>
        </Step>

        <Step on={step === 2} n={3} title="How big is the space?" setRef={setRef(2)}>
          <div className="flex flex-wrap items-baseline gap-[14px]">
            <output className="text-[clamp(46px,7vw,110px)] font-black leading-[.9] tracking-[-.05em] text-lime tabular-nums [font-stretch:120%]">{fmt(sqft)}{sqft >= MAX ? "+" : ""}</output>
            <small className="text-[14px] text-mute">sq ft<br /><span>≈ {(sqft / 225).toFixed(1).replace(".0", "")} marla · {(sqft / 4500).toFixed(2)} kanal</span></small>
          </div>
          <input
            className="rng mb-1.5 mt-[18px] h-9 w-full" type="range" min={MIN} max={MAX} step={250} value={sqft}
            onChange={(e) => setSqft(Number(e.target.value))}
            aria-label="Approximate covered area in square feet"
            style={{ ["--p" as string]: pct + "%" }}
          />
          <label className="mt-[22px] block"><span className={fieldLabel}>Site status</span>
            <select className={fieldInput} value={stage} onChange={(e) => setStage(e.target.value)}>{SITE_STAGES.map((s) => <option key={s}>{s}</option>)}</select>
          </label>
        </Step>

        <Step on={step === 3} n={4} title={<>Where &amp; when?</>} setRef={setRef(3)}>
          <div className="grid grid-cols-2 gap-[14px] max-sm:grid-cols-1">
            <label className="block"><span className={fieldLabel}>City</span>
              <select className={fieldInput} value={city} onChange={(e) => setCity(e.target.value)}>{QUOTE_CITIES.map((c) => <option key={c}>{c}</option>)}</select>
            </label>
            <label className="block"><span className={fieldLabel}>Preferred date</span><input className={fieldInput} type="date" value={date} onChange={(e) => setDate(e.target.value)} /></label>
            <label className="block"><span className={fieldLabel}>Your name</span><input className={fieldInput} type="text" autoComplete="name" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} /></label>
            <label className="block"><span className={fieldLabel}>Phone</span><input className={fieldInput} type="tel" autoComplete="tel" placeholder="03xx xxxxxxx" value={phone} onChange={(e) => setPhone(e.target.value)} /></label>
            <label className="col-span-full block"><span className={fieldLabel}>Anything else?</span><input className={fieldInput} type="text" placeholder="Floors, access, deadline…" value={notes} onChange={(e) => setNotes(e.target.value)} /></label>
          </div>
        </Step>

        <p className="mt-[14px] min-h-[1.4em] text-[13px] text-[#ff8a7a]" role="alert">{err}</p>
        <div className="mt-[clamp(24px,3vw,44px)] flex flex-wrap justify-between gap-[10px]">
          <Btn variant="ghost" icon={null} onClick={() => go(step - 1)} style={{ visibility: step ? "visible" : "hidden" }}>Back</Btn>
          {step < 3 && (
            <Btn icon={<Next />} onClick={() => { const m = check(step); if (m) setErr(m); else go(step + 1); }}>Next</Btn>
          )}
        </div>
      </form>

      <aside className="ticket-notch sticky top-[100px] rounded-(--r) bg-lime p-[clamp(20px,2.2vw,34px)] text-[14px] text-ink max-xl:static" aria-live="polite">
        <div className="flex items-start justify-between border-b-2 border-dashed border-black/35 pb-4 font-extrabold uppercase tracking-[.04em] [font-stretch:115%]">
          <span>Job ticket<br /><small className="text-[11px] font-medium tracking-[.1em]">Crystal Clear Cleaning Co.</small></span>
          <b className="text-[34px] leading-[.8] tracking-[-.05em]">C⁴.</b>
        </div>
        <dl>
          <Row k="Property">{type}</Row>
          <Row k="Services">{services.join(", ")}</Row>
          <Row k="Area">{`${fmt(sqft)} sq ft`}</Row>
          <Row k="Status">{stage}</Row>
          <Row k="City">{city}</Row>
          <Row k="Date">{date}</Row>
          <Row k="Name">{name.trim()}</Row>
        </dl>
        <div className="mt-[10px] grid gap-[10px] border-t-2 border-dashed border-black/35 pt-[22px]">
          <Btn href={waHref || WA_URL} variant="ink" className="w-full justify-between" id="wa-send">Send on WhatsApp</Btn>
          <Btn href={mailHref} variant="outline-dark" className="w-full justify-between" id="mail-send">Email it instead</Btn>
          <p className="text-[12px] opacity-75">Opens WhatsApp or your mail app with this ticket filled in — you press send. We reply with a clear estimate, no hidden charges.</p>
          <div className="barcode mt-[14px] h-[34px] opacity-85" aria-hidden="true" />
        </div>
      </aside>
    </div>
  );
}
