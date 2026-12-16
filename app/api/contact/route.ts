/* POST /api/contact — validates a contact-form lead and emails it to C4 through Resend.
   Needs RESEND_API_KEY on the server (Hostinger → Node.js app → Environment variables). */
import { Resend } from "resend";
import { CONTACT } from "@/lib/content";
import { normalize, validate } from "@/lib/contact-form";

export const dynamic = "force-dynamic";

const TO = (process.env.CONTACT_TO_EMAILS || CONTACT.leadEmails.join(",")).split(",").map((s) => s.trim()).filter(Boolean);
const FROM = process.env.CONTACT_FROM_EMAIL || "C4 Website <website@c4cleanings.com>";

/* light abuse protection: 5 submissions per IP every 10 minutes (per server instance) */
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now(), win = 10 * 60 * 1000;
  const list = (hits.get(ip) || []).filter((t) => now - t < win);
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 5000) hits.clear();
  return list.length > 5;
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
const json = (body: object, status = 200) => Response.json(body, { status });

export async function POST(req: Request) {
  let raw: Record<string, unknown>;
  try { raw = await req.json(); } catch { return json({ ok: false, error: "Invalid request." }, 400); }

  /* bots: hidden field filled in, or form sent faster than a person can type */
  const started = Number(raw.t);
  if ((typeof raw.company === "string" && raw.company) || !started || Date.now() - started < 2500) return json({ ok: true });

  const ip = (req.headers.get("x-forwarded-for") || "").split(",")[0].trim() || req.headers.get("x-real-ip") || "unknown";
  if (limited(ip)) return json({ ok: false, error: "Too many messages. Please call or WhatsApp us instead." }, 429);

  const v = normalize(raw);
  const errors = validate(v);
  if (Object.keys(errors).length) return json({ ok: false, errors }, 422);

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.error("[contact] RESEND_API_KEY is not set");
    return json({ ok: false, error: "Email isn't set up yet. Please call or WhatsApp us." }, 503);
  }

  const waDigits = v.phone.replace(/\D/g, "").replace(/^0/, "92");
  const rows: [string, string][] = [["Name", v.name], ["Phone", v.phone], ["Area to clean", v.area], ["Property", v.type], ["Message", v.message || "—"]];
  const html = `<div style="font-family:Arial,sans-serif;font-size:15px;color:#111">
<h2 style="margin:0 0 12px">New cleaning enquiry</h2>
<table cellpadding="8" style="border-collapse:collapse">${rows.map(([k, val]) => `<tr><td style="border-bottom:1px solid #eee;color:#666;vertical-align:top"><b>${k}</b></td><td style="border-bottom:1px solid #eee;white-space:pre-wrap">${esc(val)}</td></tr>`).join("")}</table>
<p style="margin-top:18px"><a href="https://wa.me/${waDigits}" style="background:#25d366;color:#fff;padding:10px 16px;border-radius:20px;text-decoration:none">Reply on WhatsApp</a>
&nbsp; <a href="tel:${esc(v.phone.replace(/[^\d+]/g, ""))}">Call ${esc(v.phone)}</a></p>
<p style="color:#999;font-size:12px">Sent from the contact form on the C4 Cleaning website.</p></div>`;
  const text = rows.map(([k, val]) => `${k}: ${val}`).join("\n");

  try {
    const { error } = await new Resend(key).emails.send({
      from: FROM,
      to: TO,
      subject: `New enquiry: ${v.type} cleaning, ${v.area} (${v.name})`,
      html,
      text,
    });
    if (error) {
      console.error("[contact] Resend error", error);
      return json({ ok: false, error: "We couldn't send your message. Please call or WhatsApp us." }, 502);
    }
    return json({ ok: true });
  } catch (err) {
    console.error("[contact] send failed", err);
    return json({ ok: false, error: "We couldn't send your message. Please call or WhatsApp us." }, 502);
  }
}
