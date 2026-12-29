import type { Metadata } from "next";
import { EnquiryBand, PageIntro } from "@/components/blocks";
import { Reveal } from "@/components/reveal";
import { collections } from "@/lib/site";
import { Gallery } from "./gallery";

export const metadata: Metadata = {
  title: "Collections",
  description: "Womenswear, menswear and denim styles manufactured by Renuka Exports in Gurugram, India.",
};

export default function Collections() {
  return (
    <>
      <PageIntro title="Collections">
        Modern silhouettes, sustainable quality and global trends, made for international clients.
      </PageIntro>
      <nav aria-label="Collections" className="wrap pb-16 sm:pb-24">
        <ul className="grid grid-cols-3 gap-3 text-sienna/60 sm:gap-8">
          {collections.map(({ id, title, looks }) => (
            <li key={id} className="sewn">
              <a href={`#${id}`} className="block pt-5 text-ink transition-colors duration-200 hover:text-sienna">
                <span className="block font-serif text-xl leading-tight sm:text-3xl">{title}</span>
                <span className="mt-1 block text-muted">{looks.length} styles</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
      {collections.map((collection, c) => (
        <section key={collection.id} id={collection.id} className={c % 2 ? "" : "linen"}>
          <div className="wrap py-16 sm:py-28">
            <Reveal className="mb-10 text-sienna/60 sm:mb-14">
              <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-4 pb-7">
                <h2 className="rise text-4xl text-ink sm:text-[3.5rem] sm:leading-[1.05]">
                  <span>{collection.title}</span>
                </h2>
                <p className="fade-up max-w-md text-lg text-muted" style={{ "--wait": "0.2s" } as React.CSSProperties}>
                  {collection.text}
                </p>
              </div>
              <div className="stitches" style={{ "--wait": "0.3s" } as React.CSSProperties} />
            </Reveal>
            <Gallery collection={collection} eager={c === 0} />
          </div>
        </section>
      ))}
      <EnquiryBand />
    </>
  );
}
