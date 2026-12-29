import type { Metadata } from "next";
import Image from "next/image";
import { StitchedFrame } from "@/components/blocks";
import { Reveal } from "@/components/reveal";
import { site, tel } from "@/lib/site";
import { EnquiryForm } from "./enquiry-form";

export const metadata: Metadata = {
  title: "Contact us",
  description: "Contact Renuka Exports in Gurugram, India for garment manufacturing and export enquiries.",
};

const wait = (seconds: number) => ({ "--wait": `${seconds}s` }) as React.CSSProperties;

/**
 * The form is a sheet of paper lying across the seam between the brown cloth and the linen below it. On wide
 * screens the cloth covers rows 1 and 2, and the form covers rows 2 and 3, so row 2 is the overlap.
 */
export default function Contact() {
  const { business, director } = site;
  return (
    <div className="enter linen overflow-clip">
      <div className="wrap grid pb-20 sm:pb-28 lg:grid-cols-[1.45fr_1fr] lg:grid-rows-[auto_10rem_auto] lg:gap-x-16 xl:gap-x-24">
        <div aria-hidden className="cloth col-start-1 row-start-1 row-end-3 mx-[calc(50%-50vw)] lg:col-end-3" />

        <div className="relative col-start-1 row-start-1 pt-16 pb-12 text-white sm:pt-24 lg:pb-14">
          <h1 className="rise display">
            <span>Contact us</span>
          </h1>
          <p className="fade-up mt-6 max-w-xl text-lg text-cream" style={wait(0.2)}>
            Tell us what you would like made. For business queries, you can also reach our Business Development Manager
            directly.
          </p>
        </div>

        <div className="relative col-start-1 row-start-2 aspect-[16/11] overflow-clip sm:aspect-[16/7] max-lg:-mx-5 sm:max-lg:-mx-8 lg:col-start-2 lg:row-start-1 lg:row-end-3 lg:mr-[calc(-3rem-max(0px,(100vw-84rem)/2))] lg:aspect-auto">
          <div className="drift absolute inset-0">
            <Image
              src="/images/factory/sketches.jpg"
              alt="Fashion sketches pinned to a board with lace and fabric swatches"
              fill
              loading="eager"
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="unroll object-cover object-[20%_0%]"
              style={wait(0.15)}
            />
          </div>
        </div>

        <div
          style={wait(0.35)}
          className="fade-up relative z-10 col-start-1 bg-white px-8 py-12 shadow-[0_2.5rem_4rem_-2.5rem_rgb(42_26_18/0.35)] max-lg:-mt-14 sm:p-16 lg:row-start-2 lg:row-end-4"
        >
          <EnquiryForm />
          <StitchedFrame className="pointer-events-none inset-3 size-[calc(100%-1.5rem)] text-sienna/35 sm:inset-4 sm:size-[calc(100%-2rem)]" />
        </div>

        <Reveal className="col-start-1 pt-16 text-sienna/60 lg:col-start-2 lg:row-start-3">
          <section className="sewn pt-7 pb-10" style={wait(0.4)}>
            <div className="fade-up text-ink" style={wait(0.5)}>
              <h2 className="text-3xl sm:text-[2.125rem]">{business.name}</h2>
              <p className="mt-1 text-muted">{business.role}</p>
              <p className="mt-4">
                <a className="contact-link sew-link font-serif text-3xl" href={tel(business.phone)}>{business.phone}</a>
              </p>
              <p className="mt-1"><a className="contact-link sew-link" href={`mailto:${business.email}`}>{business.email}</a></p>
            </div>
          </section>
          <section className="sewn pt-7 pb-10" style={wait(0.55)}>
            <div className="fade-up text-ink" style={wait(0.65)}>
              <h2 className="text-2xl sm:text-2xl">{director.name}</h2>
              <p className="mt-1 text-muted">{director.role}</p>
              <p className="mt-2"><a className="contact-link sew-link" href={`mailto:${director.email}`}>{director.email}</a></p>
            </div>
          </section>
          <section className="sewn pt-7" style={wait(0.7)}>
            <div className="fade-up text-ink" style={wait(0.8)}>
              <h2 className="text-2xl sm:text-2xl">Head office</h2>
              <div className="mt-3 grid gap-x-8 gap-y-4 sm:grid-cols-2">
                <address className="text-muted not-italic">
                  {site.address.map((l) => <span key={l} className="block py-1">{l}</span>)}
                </address>
                <ul>
                  {site.phones.map((p) => <li key={p}><a className="contact-link sew-link" href={tel(p)}>{p}</a></li>)}
                </ul>
              </div>
              <a
                className="btn-outline mt-7"
                href="https://www.google.com/maps/search/?api=1&query=Renuka+Exports+723+Udyog+Vihar+Phase+V+Gurugram"
                target="_blank"
                rel="noreferrer"
              >
                Open in Google Maps
              </a>
            </div>
          </section>
        </Reveal>
      </div>
    </div>
  );
}
