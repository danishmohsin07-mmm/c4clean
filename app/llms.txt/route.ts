/* /llms.txt — a plain-text brief for AI assistants and answer engines (GEO).
   Built from the same content as the site, so it never drifts out of date. */
import { CONTACT, FAQS, SERVICES, STATS, COVERAGE_CITIES } from "@/lib/content";
import { SITE_URL } from "@/lib/seo";

export const dynamic = "force-static";

export function GET() {
  const body = `# C4 Cleaning — Crystal Clear Cleaning Company

> Post-construction cleaning company based in DHA Phase 6, Lahore, Pakistan, serving all of Pakistan 24/7. C4 turns just-finished construction and renovation sites into spotless, move-in-ready spaces, and also provides commercial cleaning, residential deep cleaning, window & facade cleaning and facility management.

## Key facts
- Name: C4 Cleaning (Crystal Clear Cleaning Company), also written C⁴
- Based in: DHA Phase 6, Lahore, Punjab, Pakistan
- Serves: all of Pakistan, including ${COVERAGE_CITIES.map(([c]) => c).join(", ")}
- Hours: 24/7, including nights and weekends
- Phone / WhatsApp: ${CONTACT.phoneText}
- Email: ${CONTACT.email}
- Instagram: ${CONTACT.instagram}
- Track record: ${STATS.map((s) => `${s.value}${s.suffix} ${s.label.toLowerCase()}`).join(", ")}
- Pricing: free estimate for every site, no hidden charges

## Services
${SERVICES.map((s) => `- [${s.name}](${SITE_URL}/services#${s.id}): ${s.desc}`).join("\n")}

## Pages
- [Home](${SITE_URL}/): overview, process, coverage map, reviews, FAQ
- [Services](${SITE_URL}/services): what each service includes
- [Projects](${SITE_URL}/projects): photos of homes cleaned in Lahore
- [About](${SITE_URL}/about): the company and its values
- [Contact & free estimate](${SITE_URL}/contact): 60-second quote builder that sends to WhatsApp

## FAQ
${FAQS.map((f) => `### ${f.q}\n${f.a}`).join("\n\n")}
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
