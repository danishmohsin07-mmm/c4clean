import type { Metadata } from "next";
import Btn from "@/components/Btn";
import { Glow } from "@/components/Blocks";

export const metadata: Metadata = { title: "Page not found", robots: { index: false, follow: true } };

export default function NotFound() {
  return (
    <section className="relative min-h-[80svh] overflow-hidden pb-[clamp(50px,7vw,110px)] pt-[clamp(140px,17vw,260px)]">
      <Glow />
      <div className="wrap">
        <p className="text-[12px] uppercase tracking-[.14em] text-mute">Error 404</p>
        <h1 className="t-display [--fs:clamp(48px,11.4vw,230px)]" data-split="" data-now="">
          This page got <em className="text-lime">swept away.</em>
        </h1>
        <div className="mt-[clamp(24px,3vw,48px)] flex flex-wrap items-end justify-between gap-[30px]">
          <p className="lede">The page you are looking for does not exist — but everything else is spotless.</p>
          <Btn href="/" size="lg">Back to home</Btn>
        </div>
      </div>
    </section>
  );
}
