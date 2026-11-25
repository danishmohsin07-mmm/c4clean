/* Class recipes shared across components. Plain strings so Tailwind can see them. */

export const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(" ");

/* inset hairline used on dark cards */
export const hairline = "shadow-[inset_0_0_0_1px_var(--color-line)]";

/* small dark pill caption over photos */
export const photoCap =
  "absolute bottom-3 left-3 rounded-full bg-[rgba(10,10,10,.7)] px-3 py-[7px] text-[11px] font-semibold uppercase tracking-[.08em] text-bone backdrop-blur-[8px]";

/* photo tile that zooms on hover */
export const shot = "shot group/shot relative overflow-hidden rounded-(--r) bg-ash";
export const shotImg = "size-full object-cover transition-[scale] duration-[1200ms] ease-expo group-hover/shot:scale-106";

/* header row: title left, action right */
export const headRow = "flex flex-wrap items-end justify-between gap-6";
