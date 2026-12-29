"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { Reveal } from "@/components/reveal";
import type { collections } from "@/lib/site";

const place = { left: "lg:col-start-1", right: "lg:col-start-3" };

/** Every style in a collection, a few of them large. Choosing one opens it full screen. */
export function Gallery({ collection, eager }: { collection: (typeof collections)[number]; eager: boolean }) {
  const { title, looks, large } = collection;
  const viewer = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<number | null>(null);
  const look = open === null ? null : looks[open];
  const step = (by: number) => setOpen((i) => (i === null ? i : (i + by + looks.length) % looks.length));

  return (
    <>
      <ul className="grid grid-flow-dense grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-6 sm:gap-y-10 lg:grid-cols-4">
        {looks.map(({ src, name }, i) => {
          const side = large[i];
          return (
            <Reveal
              as="li"
              key={src}
              style={{ "--wait": `${(i % 4) * 0.09}s` } as React.CSSProperties}
              className={`flex ${side ? `col-span-2 lg:row-span-2 ${place[side]}` : ""}`}
            >
              <button
                type="button"
                aria-label={`${name}, view larger`}
                onClick={() => {
                  setOpen(i);
                  viewer.current?.showModal();
                }}
                className="look-open flex w-full cursor-pointer flex-col text-left"
              >
                <span className={`relative block aspect-[3/4] w-full overflow-clip ${side ? "lg:grow" : ""}`}>
                  <span className="look-zoom absolute inset-0">
                    <Image
                      src={src}
                      alt=""
                      fill
                      loading={eager && i < 3 ? "eager" : "lazy"}
                      sizes={side ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 25vw, 50vw"}
                      className="unroll object-cover object-top"
                    />
                  </span>
                </span>
                <span className={`fade-up mt-3 block leading-snug ${side ? "font-serif text-2xl" : "text-base"}`}>
                  <span className="sew-link inline-block pb-1.5">{name}</span>
                </span>
              </button>
            </Reveal>
          );
        })}
      </ul>

      <dialog
        ref={viewer}
        aria-label={`${title}, large view`}
        onClose={() => setOpen(null)}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        className="viewer linen m-0 h-dvh max-h-none w-full max-w-none text-ink"
      >
        {look && open !== null && (
          <div className="flex h-full flex-col lg:flex-row">
            <div className="relative min-h-0 flex-1 lg:h-full lg:w-[min(75dvh,58%)] lg:flex-none">
              <Image
                key={look.src}
                src={look.src}
                alt={look.name}
                fill
                loading="eager"
                sizes="(min-width: 1024px) 58vw, 100vw"
                className="viewer-photo object-contain lg:object-left"
              />
            </div>
            <div className="flex flex-col justify-center gap-5 px-5 pt-5 pb-7 sm:px-10 lg:flex-1 lg:gap-9 lg:px-[max(3rem,6vw)]">
              <div aria-live="polite">
                <p className="text-muted">{title}, {open + 1} of {looks.length}</p>
                <h2 className="mt-2 text-3xl sm:text-5xl lg:mt-4 lg:text-6xl lg:leading-[1.05]">{look.name}</h2>
              </div>
              <div className="stitches max-lg:hidden text-sienna/60" />
              <div className="flex flex-wrap items-center gap-3">
                <button type="button" onClick={() => step(-1)} aria-label="Previous style" className="btn-outline w-14 px-0">
                  <Arrow className="rotate-180" />
                </button>
                <button type="button" onClick={() => step(1)} aria-label="Next style" className="btn-outline w-14 px-0">
                  <Arrow />
                </button>
                <Link href="/contact-us" className="btn">Send an enquiry</Link>
              </div>
            </div>
            <button
              type="button"
              onClick={() => viewer.current?.close()}
              aria-label="Close"
              className="absolute top-4 right-4 flex size-12 cursor-pointer items-center justify-center bg-white text-sienna transition-colors duration-200 hover:bg-sienna hover:text-white"
            >
              <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
                <path d="M5 5l14 14M19 5L5 19" />
              </svg>
            </button>
          </div>
        )}
      </dialog>
    </>
  );
}

function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`size-6 ${className}`} fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
      <path d="M4 12h16M14 6l6 6-6 6" />
    </svg>
  );
}
