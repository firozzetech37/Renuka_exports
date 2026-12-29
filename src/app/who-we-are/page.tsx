import type { Metadata } from "next";
import Image from "next/image";
import { Certifications, EnquiryBand, StitchedFrame } from "@/components/blocks";
import { Facts } from "@/components/facts";
import { Reveal } from "@/components/reveal";
import { partners, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Who we are",
  description:
    "A professionally managed garment manufacturer in Gurugram, India, with 48+ years of in-house production and 500 skilled professionals.",
};

const wait = (seconds: number) => ({ "--wait": `${seconds}s` }) as React.CSSProperties;

export default function WhoWeAre() {
  return (
    <>
      <PageHead />
      <DirectorsNote />
      <section className="wrap py-20 sm:py-32">
        <Reveal className="mb-12 sm:mb-16">
          <h2 className="display rise">
            <span>Our partners</span>
          </h2>
        </Reveal>
        <PartnerList title="Overseas" names={partners.overseas} />
        <PartnerList title="Domestic" names={partners.domestic} />
      </section>
      <Certifications headingClass="display" />
      <EnquiryBand />
    </>
  );
}

/** The photo lies across the seam between the white page and the brown cloth that carries the key figures. */
function PageHead() {
  return (
    <div className="enter">
      <section className="wrap grid gap-12 pt-14 sm:pt-20 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
        <div className="lg:pt-6 lg:pb-24">
          <h1 className="display rise">
            <span>
              A garment manufacturer built on <span className="whitespace-nowrap">long-term</span> partnerships
            </span>
          </h1>
          <p className="fade-up mt-7 max-w-xl text-lg text-muted" style={wait(0.25)}>
            Renuka Exports is a professionally managed garment manufacturer and exporter of high-quality woven
            apparel. With a hi-tech, customer-centric and eco-responsible approach, we ensure compliance with
            international standards, ethical practices and sustainable manufacturing.
          </p>
        </div>
        <div className="relative z-10 -mb-20 sm:-mb-32">
          <StitchedFrame className="-top-3 -right-3 size-full text-thread sm:-top-5 sm:-right-5" />
          <div className="relative aspect-[4/3] overflow-clip lg:aspect-auto lg:h-full">
            <Image
              src="/images/factory/finishing.jpg"
              alt="Team checking and finishing garments at the Gurugram factory"
              fill
              preload
              sizes="(min-width: 1024px) 48rem, 100vw"
              className="unroll object-cover object-[45%_50%]"
              style={wait(0.15)}
            />
          </div>
        </div>
      </section>
      <section className="cloth text-white">
        <div className="wrap pt-36 pb-20 sm:pt-52 sm:pb-28">
          <Facts onCloth />
        </div>
      </section>
    </div>
  );
}

function DirectorsNote() {
  const { name, role } = site.director;
  return (
    <section className="linen overflow-clip">
      <div className="wrap grid gap-x-16 gap-y-16 py-20 sm:py-32 lg:grid-cols-[1fr_1.05fr] lg:items-center xl:gap-x-28">
        <Reveal className="max-lg:max-w-xl">
          <figure>
            <div className="relative">
              <StitchedFrame className="-top-3 -left-3 size-full text-sienna/60 sm:-top-5 sm:-left-5" />
              <div className="relative aspect-[3/4] overflow-clip">
                <Image
                  src="/images/factory/director.jpg"
                  alt={`Portrait of ${name}`}
                  fill
                  sizes="(min-width: 1024px) 38rem, 100vw"
                  className="unroll object-cover object-top"
                />
              </div>
            </div>
            {/* The name on a garment label, sewn over the corner of the photo. */}
            <figcaption
              style={wait(0.9)}
              className="fade-up relative -mt-16 ml-6 bg-white px-8 py-8 shadow-[0_2rem_3.5rem_-2rem_rgb(42_26_18/0.4)] sm:-mt-24 sm:ml-14 sm:px-11 sm:py-10 lg:-mr-8"
            >
              <StitchedFrame className="pointer-events-none inset-2.5 size-[calc(100%-1.25rem)] text-sienna/40 sm:inset-3.5 sm:size-[calc(100%-1.75rem)]" />
              <span className="block font-serif text-[2.125rem] leading-[1.08] text-balance sm:text-5xl sm:leading-[1.05]">{name}</span>
              <span className="mt-3 block text-lg text-sienna">{role}</span>
            </figcaption>
          </figure>
        </Reveal>
        <Reveal className="text-sienna/60">
          <h2 className="rise text-4xl text-ink sm:text-[3.5rem] sm:leading-[1.05]">
            <span>Director&rsquo;s note</span>
          </h2>
          <div className="stitches mt-8" style={wait(0.2)} />
          <p className="fade-up mt-9 font-serif text-[1.75rem] leading-[1.25] text-sienna sm:text-4xl sm:leading-[1.2]" style={wait(0.35)}>
            At Renuka, our vision goes beyond creating garments. We are committed to building a future where fashion
            and responsibility coexist.
          </p>
          <div className="fade-up mt-8 max-w-2xl space-y-5 text-lg text-ink" style={wait(0.5)}>
            <p>
              Every piece we manufacture is guided by a deep respect for people, the planet, and the craft of
              clothing. From responsibly sourced materials to ethical production practices, we strive to deliver not
              only quality and innovation but also transparency and sustainability at every stage.
            </p>
            <p>
              Our promise is simple: to create garments that reflect integrity, empower communities, and stand the
              test of time.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function PartnerList({ title, names }: { title: string; names: string[] }) {
  return (
    <Reveal className="sewn grid gap-x-16 gap-y-7 py-10 text-sienna/60 sm:py-14 lg:grid-cols-[1fr_3fr]">
      <h3 className="fade-up text-3xl text-sienna">{title}</h3>
      <ul className="grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-3 sm:gap-x-10 sm:gap-y-7">
        {names.map((name, i) => (
          <li key={name} style={wait(0.15 + i * 0.05)} className="fade-up font-serif text-[1.375rem] leading-tight text-ink sm:text-3xl sm:leading-tight">
            {name}
          </li>
        ))}
      </ul>
    </Reveal>
  );
}
