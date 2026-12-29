import Image from "next/image";
import Link from "next/link";
import { Capabilities, Certifications, ClientLogos, EnquiryBand, StitchedFrame } from "@/components/blocks";
import { CollectionCard } from "@/components/collection-card";
import { Facts } from "@/components/facts";
import { Reveal } from "@/components/reveal";
import { collections } from "@/lib/site";

export default function Home() {
  return (
    <>
      {/* Pulled up under the header, which is transparent until the page scrolls. */}
      <section className="relative -mt-18 flex min-h-[max(100svh,38rem)] flex-col items-center justify-end overflow-hidden bg-[#8a5a2c] text-center text-white">
        <Image
          src="/images/hero-wide.jpg"
          alt="Model in a denim halter waistcoat and flared skirt manufactured by Renuka Exports"
          fill
          preload
          sizes="(max-aspect-ratio: 9/5) 180vh, 100vw"
          className="object-cover object-[52%_top]"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(to_bottom,rgb(42_20_8/0.5)_0%,rgb(42_20_8/0.08)_20%,rgb(42_20_8/0.3)_42%,rgb(42_20_8/0.72)_75%,rgb(42_20_8/0.85)_100%)]"
        />
        <div className="relative w-full px-5 pb-[max(3rem,9svh)]">
          <h1 className="hero-name">
            Renuka Exports
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg sm:mt-8 sm:text-xl">
            48 years of excellence in woven garments manufacturing and export
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link href="/contact-us" className="btn bg-white text-sienna hover:bg-studio">Send an enquiry</Link>
            <Link href="/collections" className="btn-outline border-white text-white hover:bg-white hover:text-sienna">
              View collections
            </Link>
          </div>
        </div>
      </section>

      <section>
        <div className="py-16 sm:py-24">
          <h2 className="wrap mb-12 text-center sm:mb-16">We currently manufacture for</h2>
          <ClientLogos />
        </div>
      </section>

      <section className="cloth text-white">
        {/* The photo runs to the edge of the screen; the text stays on the page grid. */}
        <div className="relative lg:flex lg:min-h-[42rem] lg:items-center">
          <div className="relative aspect-[4/3] overflow-clip lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-[42%]">
            <Image
              src="/images/factory/patterns.jpg"
              alt="Brown paper garment patterns hanging on a rail"
              fill
              sizes="(min-width: 1024px) 42vw, 100vw"
              className="drift object-cover"
            />
            <div aria-hidden className="absolute inset-0 bg-[#8a5a2c]/35 mix-blend-multiply" />
          </div>
          <div className="wrap">
            <div className="py-16 sm:py-20 lg:w-[54%] lg:py-28 lg:pr-12">
              <h2 className="display">
                Growth built on consistency, reliability and <span className="whitespace-nowrap">long-term</span>{" "}
                partnerships
              </h2>
              <p className="mt-8 max-w-xl text-lg text-cream">
                Renuka Exports is a professionally managed garment manufacturer and exporter of high-quality woven
                apparel. We cater to global clients with trend-focused designs, sustainable quality and competitive
                pricing.
              </p>
              <Link
                href="/who-we-are"
                className="btn-outline mt-10 border-thread text-white hover:bg-white hover:text-sienna"
              >
                Who we are
              </Link>
            </div>
          </div>
        </div>
        <div className="wrap pb-20 sm:pb-28 lg:pt-20">
          <Facts onCloth />
        </div>
      </section>

      <section className="linen">
        <div className="wrap py-20 sm:py-32">
          <Reveal className="mb-12 flex flex-wrap items-end justify-between gap-6 sm:mb-16">
            <h2 className="display rise">
              <span>Collections</span>
            </h2>
            <Link href="/collections" className="btn-outline">View all styles</Link>
          </Reveal>
          <ul className="grid gap-x-8 gap-y-16 md:grid-cols-3 lg:gap-x-10">
            {collections.map((collection, i) => (
              <CollectionCard key={collection.id} collection={collection} index={i} />
            ))}
          </ul>
        </div>
      </section>

      <section className="wrap py-20 sm:py-32">
        <Reveal className="mb-14 sm:mb-20">
          <h2 className="display">
            <span className="rise block">
              <span>Everything under one roof,</span>
            </span>{" "}
            <span className="rise block" style={{ "--wait": "0.12s" } as React.CSSProperties}>
              <span>from cutting to packing</span>
            </span>
          </h2>
        </Reveal>
        <div className="grid items-center gap-16 lg:grid-cols-[1.35fr_1fr] lg:gap-20">
          {/* Two photos, layered: the second overlaps the first and floats slightly as the page scrolls. */}
          <div className="relative pb-[26%] sm:pb-[18%]">
            <div className="relative w-[74%] sm:w-[67%]">
              <StitchedFrame className="-top-3 -left-3 size-full text-sienna/60 sm:-top-5 sm:-left-5" />
              <Reveal className="relative aspect-[3/4] overflow-clip">
                <Image
                  src="/images/factory/stitching.jpg"
                  alt="Machine operator stitching a garment on the factory floor"
                  fill
                  sizes="(min-width: 1024px) 36vw, 74vw"
                  className="unroll object-cover"
                />
                <PhotoLabel className="top-3 left-3 sm:top-6 sm:left-6">Stitching</PhotoLabel>
              </Reveal>
            </div>
            <div className="float absolute right-0 bottom-0 w-[68%] sm:w-[62%]">
              <Reveal
                className="relative aspect-[4/3] overflow-clip"
                style={{ "--wait": "0.25s" } as React.CSSProperties}
              >
                <Image
                  src="/images/factory/finishing.jpg"
                  alt="Team checking and packing finished garments at long tables"
                  fill
                  sizes="(min-width: 1024px) 34vw, 68vw"
                  className="unroll border-6 border-white object-cover sm:border-[12px]"
                />
                <PhotoLabel className="bottom-3 left-3 sm:bottom-6 sm:left-6">Checking and packing</PhotoLabel>
              </Reveal>
            </div>
          </div>
          <div>
            <Capabilities />
            <Link href="/what-we-do" className="btn-outline mt-6">See our factory and machinery</Link>
          </div>
        </div>
      </section>

      <Certifications headingClass="display" />
      <EnquiryBand />
    </>
  );
}

function PhotoLabel({ className, children }: { className: string; children: React.ReactNode }) {
  return (
    <span
      style={{ "--wait": "1s" } as React.CSSProperties}
      className={`fade-up absolute bg-white px-3 py-1.5 text-sm leading-snug sm:px-4 sm:py-2 sm:text-[0.9375rem] ${className}`}
    >
      {children}
    </span>
  );
}
