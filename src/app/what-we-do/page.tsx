import type { Metadata } from "next";
import Image from "next/image";
import { Capabilities, Certifications, EnquiryBand } from "@/components/blocks";
import { Reveal } from "@/components/reveal";
import { machinery } from "@/lib/site";

export const metadata: Metadata = {
  title: "What we do",
  description:
    "Design, sourcing, production and delivery of woven, denim and knit apparel. 75,000–90,000 pieces a month from one integrated unit in Gurugram.",
};

const steps = [
  {
    title: "Design",
    text: "Fashion-forward concepts translated into market-ready collections, with modern silhouettes and global trends in view.",
    src: "/images/factory/sketches.jpg",
    alt: "Fashion sketches pinned to a board with lace and fabric swatches",
    position: "20% 0%",
  },
  {
    title: "Sourcing",
    text: "Expertise in premium fabrics: rayon, viscose, polyester, cotton, denim, yarn dyed and linen, with a focus on responsibly sourced materials.",
    src: "/images/factory/patterns.jpg",
    alt: "Paper garment patterns hanging on a rail",
    position: "50% 25%",
  },
  {
    title: "Production",
    text: "Impeccable tailoring and ethical production in our own unit, with no outward processing.",
    src: "/images/factory/stitching.jpg",
    alt: "Machine operator at work on the factory floor",
    position: "50% 58%",
  },
  {
    title: "Delivery",
    text: "Consistent quality and timely delivery, to international standards and each client's requirements.",
    src: "/images/factory/finishing.jpg",
    alt: "Team checking and packing finished garments",
    position: "50% 60%",
  },
];

const wait = (seconds: number) => ({ "--wait": `${seconds}s` }) as React.CSSProperties;

export default function WhatWeDo() {
  return (
    <>
      <section className="enter cloth text-white">
        <div className="wrap grid gap-x-16 gap-y-7 pt-16 pb-36 sm:pt-24 sm:pb-56 lg:grid-cols-[1.45fr_1fr] lg:items-end">
          <h1 className="display rise">
            <span>Your design, sourcing, production and delivery partner</span>
          </h1>
          <p className="fade-up max-w-xl text-lg text-cream lg:pb-2" style={wait(0.25)}>
            We manufacture ready-to-wear menswear and womenswear. Each piece shows our expertise in premium fabrics,
            impeccable tailoring and ethical production.
          </p>
        </div>
      </section>

      {/* The first photo lies across the edge of the cloth. A thread then runs from each photo to the next. */}
      <section className="wrap pb-20 sm:pb-32">
        <ol className="-mt-20 sm:-mt-32">
          {steps.map((step, i) => (
            <li key={step.title}>
              {i > 0 && <Thread toRight={i % 2 === 1} />}
              <Step {...step} index={i} />
            </li>
          ))}
        </ol>
      </section>

      <section className="linen">
        <div className="wrap grid gap-x-20 gap-y-12 py-20 sm:py-32 lg:grid-cols-[1fr_1.4fr]">
          <Reveal>
            <h2 className="display rise">
              <span>Capability at a glance</span>
            </h2>
          </Reveal>
          <Capabilities />
        </div>
      </section>

      <Machinery />
      <Certifications headingClass="display" />
      <EnquiryBand />
    </>
  );
}

function Step({ title, text, src, alt, position, index }: (typeof steps)[number] & { index: number }) {
  const first = index === 0;
  const right = index % 2 === 1;
  const className = `grid gap-x-24 gap-y-8 lg:items-center ${right ? "lg:grid-cols-[1fr_1.2fr]" : "lg:grid-cols-[1.2fr_1fr]"}`;
  const content = (
    <>
      <div className={`relative aspect-[5/4] overflow-clip ${right ? "lg:order-last" : ""}`}>
        <div className="drift absolute inset-0">
          <Image
            src={src}
            alt={alt}
            fill
            loading={first ? "eager" : "lazy"}
            sizes="(min-width: 1024px) 42rem, 100vw"
            className="unroll object-cover"
            style={{ objectPosition: position, ...wait(first ? 0.2 : 0) }}
          />
        </div>
      </div>
      <div className={first ? "lg:pt-32" : ""}>
        <h2 className="display rise" style={wait(first ? 0.4 : 0.3)}>
          <span>{title}</span>
        </h2>
        <p className="fade-up mt-5 max-w-md text-lg text-muted sm:text-xl sm:leading-relaxed" style={wait(first ? 0.6 : 0.5)}>
          {text}
        </p>
      </div>
    </>
  );
  // The first step is on screen when the page opens, so it plays with the heading instead of on scrolling.
  return first ? <div className={`enter ${className}`}>{content}</div> : <Reveal className={className}>{content}</Reveal>;
}

/**
 * Stitches from the middle of one photo to the middle of the next. A photo takes 1.2 of 2.2 parts of the row, less
 * the gap, so its middle is 27.3% - 1.64rem from the edge. On narrow screens the box has no width: a straight line.
 */
function Thread({ toRight }: { toRight: boolean }) {
  return (
    <Reveal className="mx-auto my-6 h-16 w-[0.1px] text-sienna/60 lg:mx-[calc(27.3%-1.64rem)] lg:my-0 lg:h-44 lg:w-auto">
      <svg
        aria-hidden
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className={`sew-down block size-full overflow-visible ${toRight ? "" : "-scale-x-100"}`}
      >
        <path
          d="M0 0C0 75 100 25 100 100"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeDasharray="12 7"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </Reveal>
  );
}

function Machinery() {
  return (
    <section className="cloth text-white">
      {/* The photo runs to the edge of the screen; the table stays on the page grid. */}
      <div className="relative">
        <div className="relative aspect-[4/3] overflow-clip lg:absolute lg:inset-y-0 lg:left-0 lg:aspect-auto lg:w-[42%]">
          <Image
            src="/images/factory/floor.jpg"
            alt="Rows of industrial sewing machines"
            fill
            sizes="(min-width: 1024px) 42vw, 100vw"
            className="drift object-cover object-[30%_75%]"
          />
          <div aria-hidden className="absolute inset-0 bg-[#a9713a]/55 mix-blend-multiply" />
        </div>
        <div className="wrap">
          <div className="py-16 sm:py-20 lg:ml-auto lg:w-[54%] lg:py-28 lg:pl-12">
            <Reveal>
              <h2 className="display rise">
                <span>Machinery</span>
              </h2>
              <p className="fade-up mt-6 max-w-xl text-lg text-cream" style={wait(0.2)}>
                All machines are branded: Juki, Brother, Tukatech and Pegasus.
              </p>
            </Reveal>
            <Reveal className="mt-12 text-thread">
              <table className="w-full text-left">
                <thead>
                  <tr>
                    <th scope="col" className="pb-4 font-normal text-cream">Machine</th>
                    <th scope="col" className="pb-4 text-right font-normal text-cream">Quantity or capacity</th>
                  </tr>
                </thead>
                <tbody>
                  {machinery.map(([name, qty], i) => (
                    <tr key={name} style={wait(i * 0.05)} className="fade-up border-t border-thread/25">
                      <th scope="row" className="py-3 pr-6 text-lg font-normal text-white">{name}</th>
                      <td className="py-3 text-right font-serif text-[1.75rem] leading-none whitespace-nowrap lining-nums">{qty}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
