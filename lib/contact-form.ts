/* Contact form fields and validation, shared by the form (instant feedback) and the API route (the real check). */
export const PROPERTY_KINDS = ["Residential", "Commercial"] as const;
export type PropertyKind = (typeof PROPERTY_KINDS)[number];

export type ContactInput = { name: string; phone: string; area: string; type: string; message: string };
export type ContactErrors = Partial<Record<keyof ContactInput, string>>;

export const LIMITS = { name: 80, phone: 20, area: 120, message: 2000 };

const clean = (v: unknown, max: number) => (typeof v === "string" ? v.replace(/\s+/g, " ").trim().slice(0, max) : "");

export function normalize(raw: Record<string, unknown>): ContactInput {
  return {
    name: clean(raw.name, LIMITS.name),
    phone: clean(raw.phone, LIMITS.phone),
    area: clean(raw.area, LIMITS.area),
    type: clean(raw.type, 20),
    message: typeof raw.message === "string" ? raw.message.trim().slice(0, LIMITS.message) : "",
  };
}

export function validate(v: ContactInput): ContactErrors {
  const e: ContactErrors = {};
  if (v.name.length < 2) e.name = "Please enter your name.";
  const digits = v.phone.replace(/\D/g, "");
  if (!/^[+\d][\d\s()-]*$/.test(v.phone) || digits.length < 10 || digits.length > 15) e.phone = "Please enter a valid phone number, e.g. 0300 1234567.";
  if (v.area.length < 2) e.area = "Tell us where the cleaning is, e.g. DHA Phase 6, Lahore.";
  if (!PROPERTY_KINDS.includes(v.type as PropertyKind)) e.type = "Choose residential or commercial.";
  return e;
}
