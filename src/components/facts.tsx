"use client";

import { useEffect, useState } from "react";
import { facts } from "@/lib/site";
import { useReveal } from "@/lib/use-reveal";

const COUNT_MS = 1800;

/** "75,000–90,000" at 0.5 gives "37,500–45,000". Anything that is not a number stays as it is. */
const scaled = (value: string, by: number) =>
  value.replace(/[\d,]+/g, (n) => Math.round(Number(n.replaceAll(",", "")) * by).toLocaleString("en-US"));

/**
 * Key figures. On scrolling into view, a line of stitches is sewn above each one while it counts up.
 * The server renders the final figures, so they are correct without JavaScript or with reduced motion.
 */
export function Facts({ onCloth = false }: { onCloth?: boolean }) {
  const [list, state] = useReveal<HTMLDListElement>(0.3);
  const [share, setShare] = useState(1);

  useEffect(() => {
    if (state !== "shown") return;
    const start = performance.now();
    let frame = requestAnimationFrame(function tick(now) {
      const t = Math.min(Math.max((now - start) / COUNT_MS, 0), 1);
      // Starts at 40% so the figures keep roughly the same width while they climb.
      setShare(t < 1 ? 0.4 + 0.6 * (1 - (1 - t) ** 4) : 1);
      if (t < 1) frame = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(frame);
  }, [state]);

  return (
    <dl
      ref={list}
      data-state={state}
      className={`grid grid-cols-2 gap-x-8 gap-y-12 lg:grid-cols-[1fr_1fr_1.7fr_1fr] ${onCloth ? "text-thread" : "text-sienna"}`}
    >
      {facts.map(({ value, label }, i) => (
        <div
          key={label}
          style={{ "--wait": `${i * 0.14}s` } as React.CSSProperties}
          className="sewn flex flex-col-reverse justify-end pt-7 max-lg:[&:nth-child(n+3)]:col-span-2"
        >
          <dt className={`fade-up mt-3 ${onCloth ? "text-cream" : "text-muted"}`}>{label}</dt>
          <dd className="fade-up font-serif text-[clamp(2.75rem,4.2vw,3.75rem)] leading-none whitespace-nowrap lining-nums">
            {share === 1 ? (
              value
            ) : (
              <>
                <span className="sr-only">{value}</span>
                <span aria-hidden>{scaled(value, share)}</span>
              </>
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}
