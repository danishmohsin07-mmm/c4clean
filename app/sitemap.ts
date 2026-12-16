import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";
import { SHOTS, SERVICES } from "@/lib/content";

const img = (name: string) => `${SITE_URL}/img/${name}.webp`;

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: SITE_URL, lastModified: now, changeFrequency: "monthly", priority: 1, images: [img("p-foyer"), `${SITE_URL}/og.jpg`] },
    { url: `${SITE_URL}/services`, lastModified: now, changeFrequency: "monthly", priority: 0.9, images: SERVICES.map((s) => img(s.img)) },
    { url: `${SITE_URL}/projects`, lastModified: now, changeFrequency: "monthly", priority: 0.8, images: SHOTS.map((s) => img(s.img)) },
    { url: `${SITE_URL}/contact`, lastModified: now, changeFrequency: "yearly", priority: 0.8 },
    { url: `${SITE_URL}/about`, lastModified: now, changeFrequency: "yearly", priority: 0.6, images: [img("p-lounge")] },
  ];
}
