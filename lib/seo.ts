/* SEO, AEO and GEO in one place: site URL, page metadata and schema.org structured data.
   Search engines read the metadata; AI answer engines (ChatGPT, Perplexity, Google AI Overviews,
   Claude) lean on the structured data, the FAQ and /llms.txt to describe and cite the business. */
import type { Metadata } from "next";
import { CONTACT, FAQS, SERVICES, COVERAGE_CITIES } from "./content";

/* The live address. Set NEXT_PUBLIC_SITE_URL once c4cleanings.com points at Vercel;
   until then Vercel's own production domain is used automatically. */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "https://c4clean.vercel.app")
).replace(/\/$/, "");

export const BRAND = "C4 Cleaning";
export const LEGAL_NAME = "Crystal Clear Cleaning Company";
export const OG_IMAGE = "/og.jpg";

export const KEYWORDS = [
  "post construction cleaning Lahore",
  "post-construction cleaning Pakistan",
  "after construction cleaning",
  "renovation cleaning Lahore",
  "commercial cleaning Lahore",
  "office cleaning Lahore",
  "deep cleaning Lahore",
  "home deep cleaning DHA Lahore",
  "window cleaning Lahore",
  "facade cleaning Pakistan",
  "facility management Lahore",
  "cleaning company Lahore",
  "cleaning services Pakistan",
  "move-in cleaning",
  "C4 Cleaning",
  "Crystal Clear Cleaning Company",
];

/* Per-page metadata with canonical URL, Open Graph and Twitter cards. */
export function pageMeta({ title, description, path, keywords = [], absoluteTitle = false }: { title: string; description: string; path: string; keywords?: string[]; absoluteTitle?: boolean }): Metadata {
  const url = path;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    keywords: [...keywords, ...KEYWORDS],
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      title,
      description,
      siteName: `${BRAND} — ${LEGAL_NAME}`,
      locale: "en_PK",
      images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: `${BRAND}: post-construction cleaning in Lahore, Pakistan` }],
    },
    twitter: { card: "summary_large_image", title, description, images: [OG_IMAGE] },
  };
}

/* ---------- structured data (JSON-LD) ---------- */
const ORG_ID = `${SITE_URL}/#business`;

export function businessLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "ProfessionalService"],
    "@id": ORG_ID,
    name: `${BRAND} — ${LEGAL_NAME}`,
    alternateName: ["C4", "C4 Cleanings", LEGAL_NAME, "Crystal Clear Cleaning"],
    description:
      "Post-construction cleaning company based in Lahore, serving all of Pakistan. C4 also provides commercial cleaning, residential deep cleaning, window and facade cleaning, and facility management, 24/7.",
    url: SITE_URL,
    logo: `${SITE_URL}/icon.png`,
    image: [`${SITE_URL}${OG_IMAGE}`, `${SITE_URL}/img/p-foyer.webp`],
    telephone: CONTACT.phone,
    email: CONTACT.email,
    priceRange: "Free estimate",
    slogan: "Shining standards, spotless results.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "DHA Phase 6",
      addressLocality: "Lahore",
      addressRegion: "Punjab",
      addressCountry: "PK",
    },
    geo: { "@type": "GeoCoordinates", latitude: 31.4697, longitude: 74.4547 },
    hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("C4 Cleaning DHA Phase 6 Lahore")}`,
    openingHoursSpecification: [{
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "00:00",
      closes: "23:59",
    }],
    areaServed: [
      { "@type": "Country", name: "Pakistan" },
      ...COVERAGE_CITIES.map(([name]) => ({ "@type": "City", name })),
    ],
    sameAs: [CONTACT.instagram],
    contactPoint: [{
      "@type": "ContactPoint",
      telephone: CONTACT.phone,
      email: CONTACT.email,
      contactType: "customer service",
      areaServed: "PK",
      availableLanguage: ["English", "Urdu"],
      hoursAvailable: "Mo-Su 00:00-23:59",
    }],
    knowsAbout: SERVICES.map((s) => s.name),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Cleaning services",
      itemListElement: SERVICES.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", "@id": `${SITE_URL}/services#${s.id}`, name: s.name },
      })),
    },
  };
}

export function websiteLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: BRAND,
    alternateName: LEGAL_NAME,
    inLanguage: "en-PK",
    publisher: { "@id": ORG_ID },
  };
}

export function servicesLd() {
  return SERVICES.map((s) => ({
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE_URL}/services#${s.id}`,
    name: s.name,
    serviceType: s.name,
    description: s.desc,
    url: `${SITE_URL}/services#${s.id}`,
    image: `${SITE_URL}/img/${s.img}.webp`,
    provider: { "@id": ORG_ID },
    areaServed: { "@type": "Country", name: "Pakistan" },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `${s.name}: what's included`,
      itemListElement: s.ticks.map((t) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: t } })),
    },
  }));
}

export function faqLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

export function breadcrumbLd(name: string, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name, item: `${SITE_URL}${path}` },
    ],
  };
}
