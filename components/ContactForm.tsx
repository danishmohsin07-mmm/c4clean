"use client";

/* Simple contact form: name, phone, area, residential/commercial, optional message.
   Posts to /api/contact, which emails the lead through Resend. */
import { useRef, useState, type FormEvent } from "react";
import Btn from "./Btn";
import { WhatsApp } from "./Icons";
import { CONTACT, WA_URL } from "@/lib/content";
import { LIMITS, PROPERTY_KINDS, normalize, validate, type ContactErrors, type ContactInput } from "@/lib/contact-form";
import { cx } from "@/lib/ui";

const label = "mb-2 block text-[11px] font-bold uppercase tracking-[.14em] text-mute";
const input =
  "w-full rounded-none border-b border-line bg-transparent py-[10px] text-[18px] text-bone placeholder:text-[#6f6f68] transition-colors duration-300 focus:border-lime focus:outline-0 aria-invalid:border-[#ff6b5b]";
const errText = "mt-2 block text-[13px] text-[#ff8a7d]";

const EMPTY: ContactInput = { name: "", phone: "", area: "", type: "", message: "" };

export default function ContactForm() {
  const [v, setV] = useState<ContactInput>(EMPTY);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const [failMsg, setFailMsg] = useState("");
  const started = useRef(Date.now());
  const trap = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const set = (k: keyof ContactInput) => (e: { target: { value: string } }) => {
    setV((o) => ({ ...o, [k]: e.target.value }));
    if (errors[k]) setErrors((o) => ({ ...o, [k]: undefined }));
  };

  async function submit(e: FormEvent) {
    e.preventDefault();
    const clean = normalize(v);
    const errs = validate(clean);
    setErrors(errs);
    if (Object.keys(errs).length) {
      formRef.current?.querySelector<HTMLElement>(`[name="${Object.keys(errs)[0]}"]`)?.focus();
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...clean, company: trap.current?.value || "", t: started.current }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) { setStatus("sent"); return; }
      if (data.errors) setErrors(data.errors);
      setFailMsg(data.error || "Something went wrong. Please call or WhatsApp us.");
      setStatus("failed");
    } catch {
      setFailMsg("No connection. Please check your internet, or call or WhatsApp us.");
      setStatus("failed");
    }
  }

  if (status === "sent")
    return (
      <div role="status" className="rounded-(--r) bg-lime p-[clamp(24px,3vw,48px)] text-ink">
        <p className="font-serif text-[22px] italic">Message received</p>
        <p className="mt-2 text-[clamp(26px,3vw,46px)] font-extrabold uppercase leading-[.95] tracking-[-.03em] [font-stretch:115%]">
          Thanks, {v.name.split(" ")[0]}. We&apos;ll call you shortly.
        </p>
        <p className="mt-4 max-w-[34em] text-[16px]">Need us sooner? We work 24/7 — message us on WhatsApp or call {CONTACT.phoneText}.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Btn href={WA_URL} variant="ink" icon={<WhatsApp />}>WhatsApp us</Btn>
          <Btn variant="outline-dark" onClick={() => { setV(EMPTY); setStatus("idle"); started.current = Date.now(); }}>Send another</Btn>
        </div>
      </div>
    );

  return (
    <form ref={formRef} onSubmit={submit} noValidate className="grid grid-cols-2 gap-x-[clamp(18px,2.4vw,40px)] gap-y-[clamp(22px,2.6vw,36px)] max-sm:grid-cols-1" aria-describedby="cf-note">
      <div>
        <label htmlFor="cf-name" className={label}>Name</label>
        <input id="cf-name" name="name" autoComplete="name" required maxLength={LIMITS.name} value={v.name} onChange={set("name")} placeholder="Your full name"
          aria-invalid={!!errors.name} aria-describedby={errors.name ? "cf-name-err" : undefined} className={input} />
        {errors.name && <span id="cf-name-err" className={errText}>{errors.name}</span>}
      </div>
      <div>
        <label htmlFor="cf-phone" className={label}>Phone number</label>
        <input id="cf-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" required maxLength={LIMITS.phone} value={v.phone} onChange={set("phone")} placeholder="0300 1234567"
          aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "cf-phone-err" : undefined} className={input} />
        {errors.phone && <span id="cf-phone-err" className={errText}>{errors.phone}</span>}
      </div>
      <div>
        <label htmlFor="cf-area" className={label}>Area to clean</label>
        <input id="cf-area" name="area" autoComplete="address-level2" required maxLength={LIMITS.area} value={v.area} onChange={set("area")} placeholder="e.g. DHA Phase 6, Lahore"
          aria-invalid={!!errors.area} aria-describedby={errors.area ? "cf-area-err" : undefined} className={input} />
        {errors.area && <span id="cf-area-err" className={errText}>{errors.area}</span>}
      </div>
      <div>
        <label htmlFor="cf-type" className={label}>Property type</label>
        <div className="relative">
          <select id="cf-type" name="type" required value={v.type} onChange={set("type")}
            aria-invalid={!!errors.type} aria-describedby={errors.type ? "cf-type-err" : undefined}
            className={cx(input, "cursor-pointer appearance-none pr-8 [&>option]:bg-coal", !v.type && "text-[#6f6f68]")}>
            <option value="" disabled>Choose one</option>
            {PROPERTY_KINDS.map((k) => <option key={k} value={k} className="text-bone">{k}</option>)}
          </select>
          <svg aria-hidden="true" viewBox="0 0 12 8" className="pointer-events-none absolute right-1 top-1/2 w-3 -translate-y-1/2 text-lime"><path d="M1 1.5 6 6.5l5-5" fill="none" stroke="currentColor" strokeWidth="2" /></svg>
        </div>
        {errors.type && <span id="cf-type-err" className={errText}>{errors.type}</span>}
      </div>
      <div className="col-span-full">
        <label htmlFor="cf-message" className={label}>Message <span className="normal-case tracking-normal opacity-70">(optional)</span></label>
        <textarea id="cf-message" name="message" rows={3} maxLength={LIMITS.message} value={v.message} onChange={set("message")} placeholder="Size of the space, when the work finishes, anything we should know"
          className={cx(input, "resize-y")} />
      </div>

      {/* hidden from people; bots tend to fill it */}
      <div aria-hidden="true" className="absolute -left-[9999px] size-px overflow-hidden">
        <label>Company <input ref={trap} name="company" tabIndex={-1} autoComplete="off" /></label>
      </div>

      <div className="col-span-full flex flex-wrap items-center gap-x-6 gap-y-3">
        <Btn type="submit" size="lg" disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Send message"}</Btn>
        <p id="cf-note" className="text-[13px] text-mute">We&apos;ll call you back on this number. Your details are only used to reply to you.</p>
      </div>
      <p role="alert" aria-live="assertive" className={cx("col-span-full text-[15px] text-[#ff8a7d]", status !== "failed" && "hidden")}>
        {failMsg}{" "}
        <a className="link-u text-bone" href={WA_URL} target="_blank" rel="noopener">WhatsApp {CONTACT.phoneText}</a>
      </p>
    </form>
  );
}
