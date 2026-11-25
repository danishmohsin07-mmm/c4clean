import type Lenis from "lenis";

/* Shared handle on the smooth-scroll instance, so any component can lock scrolling. */
export const smooth: { lenis: Lenis | null } = { lenis: null };

export function lockScroll(on: boolean) {
  document.body.classList.toggle("is-locked", on);
  if (smooth.lenis) {
    if (on) smooth.lenis.stop();
    else smooth.lenis.start();
  }
}

export function scrollToEl(el: Element | null, immediate = false) {
  if (!el) return;
  if (smooth.lenis) smooth.lenis.scrollTo(el as HTMLElement, { offset: -90, immediate });
  else el.scrollIntoView({ behavior: immediate ? "auto" : "smooth" });
}

export function scrollTop() {
  if (smooth.lenis) smooth.lenis.scrollTo(0, { immediate: true, force: true });
  window.scrollTo(0, 0);
}

export const prefersReduced = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
export const finePointer = () =>
  typeof window !== "undefined" && window.matchMedia("(hover:hover) and (pointer:fine)").matches;
