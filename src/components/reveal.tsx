"use client";

import { useReveal } from "@/lib/use-reveal";

type Props = { as?: "div" | "li"; className?: string; style?: React.CSSProperties; children: React.ReactNode };

/** Sets `data-state` as it scrolls into view. What moves, and how, is decided in globals.css. */
export function Reveal({ as = "div", ...props }: Props) {
  const [ref, state] = useReveal<HTMLElement>(0.15);
  const Tag = as as "div";
  return <Tag ref={ref as React.RefObject<HTMLDivElement | null>} data-state={state} {...props} />;
}
