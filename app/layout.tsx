import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Shell from "@/components/Shell";
import { Footer } from "@/components/Blocks";
import JsonLd from "@/components/JsonLd";
import { BRAND, KEYWORDS, LEGAL_NAME, OG_IMAGE, SITE_URL, businessLd, websiteLd } from "@/lib/seo";
import "./globals.css";

const archivo = localFont({
  src: "./fonts/archivo-latin-wdth-normal.woff2",
  variable: "--font-archivo",
  weight: "100 900",
  display: "swap",
  declarations: [{ prop: "font-stretch", value: "62% 125%" }],
});
const serif = localFont({
  src: "./fonts/instrument-serif-latin-400-italic.woff2",
  variable: "--font-instrument",
  style: "italic",
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Post-Construction Cleaning Company in Lahore, Pakistan | C4 Cleaning",
    template: "%s | C4 Cleaning Lahore",
  },
  description:
    "C4 makes new builds and renovations move-in ready: post-construction, office, deep, window & facade cleaning and facility management. Lahore and all of Pakistan, 24/7.",
  applicationName: BRAND,
  keywords: KEYWORDS,
  authors: [{ name: LEGAL_NAME, url: SITE_URL }],
  creator: LEGAL_NAME,
  publisher: LEGAL_NAME,
  category: "Cleaning services",
  alternates: { canonical: "/" },
  formatDetection: { telephone: true, email: true, address: true },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  openGraph: {
    type: "website",
    siteName: `${BRAND} — ${LEGAL_NAME}`,
    locale: "en_PK",
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "C4 Cleaning: post-construction cleaning in Lahore, Pakistan" }],
  },
  twitter: { card: "summary_large_image", images: [OG_IMAGE] },
  /* Search Console / Bing ownership: set these env vars on Vercel to the codes they give you. */
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
    other: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION } : undefined,
  },
  /* local SEO: where the business is */
  other: {
    "geo.region": "PK-PB",
    "geo.placename": "Lahore",
    "geo.position": "31.4697;74.4547",
    ICBM: "31.4697, 74.4547",
  },
};

export const viewport: Viewport = { themeColor: "#0a0a0a", width: "device-width", initialScale: 1, colorScheme: "dark" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-PK" className={`${archivo.variable} ${serif.variable}`} suppressHydrationWarning>
      <head>
        {/* mark JS early so the loader/curtain only show when scripts will remove them */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <Shell footer={<Footer />}>{children}</Shell>
        <JsonLd data={[businessLd(), websiteLd()]} />
      </body>
    </html>
  );
}
