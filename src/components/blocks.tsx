import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { capabilities, certifications, clients, site } from "@/lib/site";

export function PageIntro({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="wrap grid gap-6 py-14 sm:py-20 lg:grid-cols-2 lg:items-end lg:gap-16">
      <h1>{title}</h1>
      <p className="max-w-xl text-lg text-muted">{children}</p>
    </div>
  );
}

/** Two rows of client logos drifting in opposite directions. Styles: `.marquee` in globals.css. */
export function ClientLogos() {
  const half = Math.ceil(clients.length / 2);
  return (
    <div className="marquee grid gap-y-10 sm:gap-y-14">
      {[clients.slice(0, half), clients.slice(half)].map((row) => (
        <div key={row[0].file} className="marquee-row">
          {/* The second copy fills the gap as the first scrolls away, so the loop has no visible seam. */}
          {[false, true].map((copy) => (
            <ul key={String(copy)} aria-hidden={copy || undefined} className="marquee-track">
              {row.map(({ file, name, w, ht, h }) => (
                <li key={file} className="shrink-0">
                  <Image
                    src={`/images/clients/${file}.png`}
                    alt={copy ? "" : name}
                    width={w}
                    height={ht}
                    sizes="220px"
                    loading="eager"
                    fetchPriority="low"
                    style={{ "--h": `${h}px` } as React.CSSProperties}
                    className="h-[calc(var(--h)*1.15)] w-auto max-w-none transition-transform duration-300 hover:scale-110 sm:h-[calc(var(--h)*1.45)]"
                  />
                </li>
              ))}
            </ul>
          ))}
        </div>
      ))}
    </div>
  );
}

export function Capabilities() {
  return (
    <Reveal>
      <dl className="text-sienna/60">
        {capabilities.map(({ term, detail }, i) => (
          <div
            key={term}
            style={{ "--wait": `${i * 0.12}s` } as React.CSSProperties}
            className="sewn grid gap-1 py-6 sm:grid-cols-[8.5rem_1fr] sm:items-baseline sm:gap-6"
          >
            <dt className="fade-up font-serif text-[1.625rem] leading-tight text-sienna">{term}</dt>
            <dd className="fade-up text-ink">{detail}</dd>
          </div>
        ))}
      </dl>
    </Reveal>
  );
}

/** A stitched outline, like the edge of a patch. Fills its positioned parent unless placed otherwise. */
export function StitchedFrame({ className }: { className: string }) {
  return (
    <svg aria-hidden className={`absolute overflow-visible ${className}`}>
      <rect width="100%" height="100%" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="12 7" />
    </svg>
  );
}

/** Length of each tag's thread, as a share of the longest. */
const threads = [0.62, 1, 0.78];

/** Certification marks on garment hang tags, which drop in from the top edge and swing to rest. */
export function Certifications({ headingClass = "" }: { headingClass?: string }) {
  return (
    <section className="linen overflow-clip">
      <div className="wrap grid xl:grid-cols-[1fr_1.4fr] xl:gap-20">
        <Reveal className="pt-20 pb-14 sm:pt-28 xl:self-center xl:py-32">
          <h2 className={`rise ${headingClass}`}>
            <span>Compliance certifications</span>
          </h2>
          <p
            style={{ "--wait": "0.2s" } as React.CSSProperties}
            className="fade-up mt-6 max-w-md text-lg text-muted"
          >
            We ensure compliance with international standards, ethical practices and sustainable manufacturing.
          </p>
        </Reveal>
        <Reveal className="tags sewn pb-20 text-sienna/60 max-xl:max-w-3xl xl:pb-28">
          <ul className="grid grid-cols-3 gap-3 sm:gap-7">
            {certifications.map(({ file, name, w, ht }, i) => (
              <li
                key={file}
                style={{ "--thread": threads[i], "--wait": `${i * 0.18}s` } as React.CSSProperties}
                className="tag"
              >
                <div className="tag-sway">
                  <div aria-hidden className="tag-thread" />
                  <div className="tag-card">
                    <StitchedFrame className="inset-1.5 size-[calc(100%-0.75rem)] text-sienna/35 sm:inset-3 sm:size-[calc(100%-1.5rem)]" />
                    <div className="flex h-20 items-center justify-center sm:h-36">
                      <Image
                        src={`/images/certs/${file}.png`}
                        alt=""
                        width={w}
                        height={ht}
                        sizes="(min-width: 640px) 200px, 100px"
                        className="h-auto max-h-[84%] w-auto max-w-full object-contain"
                      />
                    </div>
                    <p className="mt-3 text-[0.8125rem] leading-snug text-ink sm:mt-5 sm:min-h-[2lh] sm:text-base">{name}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

/** Closing call to action: a linen patch sewn onto the same dark cloth as the footer, which follows it. */
export function EnquiryBand() {
  return (
    <section className="cloth-dark">
      <div className="wrap py-20 sm:py-28">
        <Reveal className="linen relative grid lg:grid-cols-[1.3fr_1fr]">
          <div className="px-9 pt-12 pb-14 sm:p-16 xl:p-20">
            <h2 className="rise text-[2.5rem] leading-[1.08] sm:text-6xl sm:leading-[1.05]">
              <span>Have a style or a range in mind?</span>
            </h2>
            <div className="fade-up" style={{ "--wait": "0.25s" } as React.CSSProperties}>
              <p className="mt-6 max-w-lg text-lg text-muted">
                Send us your tech pack, sketch or reference. We work as your design, sourcing, production and delivery
                partner.
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <Link href="/contact-us" className="btn">Send an enquiry</Link>
                <a href={site.profilePdf} download className="btn-outline">Company profile (PDF)</a>
              </div>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-clip max-lg:order-first lg:aspect-auto">
            <div className="drift absolute inset-0">
              <Image
                src="/images/factory/sketches.jpg"
                alt="Fashion sketches pinned to a board with lace and fabric swatches"
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="unroll object-cover object-[35%_50%]"
              />
            </div>
          </div>
          <StitchedFrame className="pointer-events-none inset-3 size-[calc(100%-1.5rem)] text-sienna/60 sm:inset-4 sm:size-[calc(100%-2rem)]" />
        </Reveal>
      </div>
    </section>
  );
}
