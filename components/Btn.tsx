import type { CSSProperties, MouseEventHandler, ReactNode } from "react";
import TransitionLink from "./TransitionLink";
import { Arrow } from "./Icons";
import { cx } from "@/lib/ui";

type Variant = "lime" | "ghost" | "ink" | "wa" | "outline-dark";

const VARIANT: Record<Variant, { box: string; icon: string }> = {
  lime: { box: "bg-lime text-ink", icon: "bg-ink text-lime" },
  ghost: { box: "bg-transparent text-bone shadow-[inset_0_0_0_1px_var(--color-line)]", icon: "bg-lime text-ink" },
  ink: { box: "bg-ink text-bone", icon: "bg-lime text-ink" },
  wa: { box: "bg-wa text-[#04130a]", icon: "bg-ink text-lime" },
  "outline-dark": { box: "bg-transparent text-ink shadow-[inset_0_0_0_1px_rgba(0,0,0,.4)]", icon: "bg-lime text-ink" },
};

type Props = {
  children: ReactNode;
  href?: string;
  onClick?: MouseEventHandler<HTMLButtonElement>;
  variant?: Variant;
  size?: "md" | "lg";
  icon?: ReactNode | null;
  className?: string;
  id?: string;
  style?: CSSProperties;
  type?: "button" | "submit";
  disabled?: boolean;
};

/* Pill button: bone fill slides up on hover, icon turns 45°.
   "btn" stays on the element as the hook for the magnetic hover in lib/fx.ts. */
export default function Btn({ children, href, onClick, variant = "lime", size = "md", icon = <Arrow />, className, id, style, type = "button", disabled }: Props) {
  const v = VARIANT[variant];
  const cls = cx(
    "btn group/btn relative isolate inline-flex items-center gap-[.8em] overflow-hidden whitespace-nowrap rounded-full font-bold uppercase tracking-[.04em] [font-stretch:110%] transition-colors duration-[450ms] ease-expo hover:text-ink",
    size === "lg" ? "py-[1.3em] pl-[2.1em] pr-[1.8em] text-[clamp(13px,1.1vw,16px)]" : "py-[1.05em] pl-[1.7em] pr-[1.5em] text-[13px]",
    v.box,
    className
  );
  const inner = (
    <>
      <span aria-hidden="true" className="absolute inset-0 -z-10 translate-y-[101%] rounded-full bg-bone transition-[translate] duration-[550ms] ease-expo group-hover/btn:translate-y-0" />
      <span>{children}</span>
      {icon && (
        <i className={cx("grid size-[26px] place-items-center rounded-full transition-[rotate] duration-500 ease-expo group-hover/btn:rotate-45 [&_svg]:size-3", v.icon)}>
          {icon}
        </i>
      )}
    </>
  );

  if (!href)
    return (
      <button type={type} disabled={disabled} className={cx(cls, "disabled:cursor-wait disabled:opacity-60")} onClick={onClick} id={id} style={style}>
        {inner}
      </button>
    );
  if (href.startsWith("/"))
    return (
      <TransitionLink href={href} className={cls} id={id} style={style}>
        {inner}
      </TransitionLink>
    );
  const external = href.startsWith("http");
  return (
    <a href={href} className={cls} id={id} style={style} {...(external ? { target: "_blank", rel: "noopener" } : {})}>
      {inner}
    </a>
  );
}
