"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

/** Longest the loader may hold the page back on a slow connection, in ms. */
const MAX_WAIT = 4000;
const LIFT = { duration: 1000, easing: "cubic-bezier(0.76, 0, 0.24, 1)" };

/**
 * Hands the name over to the homepage hero: the real heading starts exactly where the loader's name sits, then
 * glides to its own place. Both use `.hero-name` in boxes of the same proportions, so they line up at any size.
 */
function flyToHero(name: HTMLElement) {
  const heading = document.querySelector<HTMLElement>("main .hero-name");
  const from = name.getBoundingClientRect();
  const to = heading?.getBoundingClientRect();
  if (!heading || !to || !from.width || to.top < 0 || to.top > window.innerHeight) return false;

  const start = `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${from.width / to.width})`;
  heading.animate(
    [
      { transform: start, transformOrigin: "0 0", zIndex: 70 },
      { transform: "none", transformOrigin: "0 0", zIndex: 70 },
    ],
    LIFT,
  );
  heading
    .closest("section")
    ?.querySelector("img")
    ?.animate([{ transform: "scale(1.1)" }, { transform: "none" }], {
      duration: 2000,
      easing: "cubic-bezier(0.2, 0.7, 0.2, 1)",
    });
  return true;
}

/**
 * Opening screen, shown on a full page load. The name rises in, a needle sews a line under it, then the cloth
 * lifts once the fonts and the images in view are ready. Styles: `.loader` in globals.css, which also lifts it
 * on its own if JavaScript never runs, and skips it for visitors who prefer reduced motion.
 */
export function Loader() {
  const [phase, setPhase] = useState<"sewing" | "lifting" | "handover" | "gone">("sewing");
  const name = useRef<HTMLParagraphElement>(null);
  const stitches = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let active = true;
    const sewn = Promise.all((stitches.current?.getAnimations() ?? []).map((a) => a.finished));
    const images = [...document.querySelectorAll<HTMLImageElement>("main img")]
      .filter((img) => {
        const { top, bottom } = img.getBoundingClientRect();
        return top < window.innerHeight && bottom > 0;
      })
      .map((img) => img.decode());
    const ready = Promise.allSettled([document.fonts.ready, ...images]);
    const timeout = new Promise((resolve) => setTimeout(resolve, MAX_WAIT));

    Promise.race([Promise.allSettled([sewn, ready]), timeout]).then(() => {
      if (active && name.current) setPhase(flyToHero(name.current) ? "handover" : "lifting");
    });
    return () => {
      active = false;
    };
  }, []);

  if (phase === "gone") return null;

  return (
    <div aria-hidden className="loader" data-phase={phase}>
      <div className="loader-cloth" onTransitionEnd={() => setPhase("gone")} />
      <div className="loader-inner">
        <Image src="/images/logo-white.png" alt="" width={319} height={131} loading="eager" className="loader-logo" />
        <p ref={name} className="hero-name loader-name">
          {["Renuka", "Exports"].map((word, w) => (
            <span key={word}>
              {w > 0 && " "}
              <span className="loader-word">
                {[...word].map((letter, i) => (
                  <span key={i} style={{ animationDelay: `${150 + (w * 6 + i) * 30}ms` }}>
                    {letter}
                  </span>
                ))}
              </span>
            </span>
          ))}
        </p>
        <div className="loader-seam">
          <span ref={stitches} className="loader-stitches" />
          <span className="loader-travel">
            <svg viewBox="0 0 56 8" className="loader-needle">
              <path d="M1 4c0-1.7 2-2.5 6-2.5h32L56 4 39 6.5H7C3 6.5 1 5.7 1 4Z" fill="#fff" />
              <path d="M5.5 4h8" stroke="#4b2c14" strokeWidth="1.4" strokeLinecap="round" />
            </svg>
          </span>
        </div>
      </div>
    </div>
  );
}
