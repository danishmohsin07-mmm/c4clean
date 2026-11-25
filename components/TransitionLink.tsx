"use client";

import Link from "next/link";
import { createContext, useContext, type AnchorHTMLAttributes, type MouseEvent, type ReactNode } from "react";

/* Shell provides navigate(); links call it so the curtain can close before the route changes. */
export const NavContext = createContext<(href: string) => void>(() => {});

type Props = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & { href: string; children: ReactNode };

export default function TransitionLink({ href, children, onClick, ...rest }: Props) {
  const navigate = useContext(NavContext);
  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigate(href);
  };
  return (
    <Link href={href} onClick={handle} scroll={false} {...rest}>
      {children}
    </Link>
  );
}
