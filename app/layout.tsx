import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Shell from "@/components/Shell";
import { Footer } from "@/components/Blocks";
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
  metadataBase: new URL("https://c4cleanings.com"),
  title: {
    default: "C4 Cleaning — Post-Construction Cleaning in Lahore & across Pakistan",
    template: "%s — C4 Cleaning",
  },
  description:
    "Crystal Clear Cleaning Company (C4): post-construction, commercial, residential, facade cleaning and facility management. Based in Lahore, serving all of Pakistan, 24/7.",
  openGraph: { type: "website", siteName: "C4 — Crystal Clear Cleaning Company", images: ["/img/p-foyer.webp"] },
};

export const viewport: Viewport = { themeColor: "#DEFF12", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${archivo.variable} ${serif.variable}`} suppressHydrationWarning>
      <head>
        {/* mark JS early so the loader/curtain only show when scripts will remove them */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <Shell footer={<Footer />}>{children}</Shell>
      </body>
    </html>
  );
}
