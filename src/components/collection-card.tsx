import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import type { collections } from "@/lib/site";

const sizes = "(min-width: 768px) 33vw, 100vw";

/** The cover unrolls on scroll; hovering (or scrolling past, on touch screens) brings up a second style. */
export function CollectionCard({ collection, index }: { collection: (typeof collections)[number]; index: number }) {
  const { id, title, text, cover, looks, second } = collection;
  const next = looks[second];
  return (
    <Reveal as="li" style={{ "--i": index } as React.CSSProperties} className={index % 2 ? "look md:mt-24" : "look"}>
      <Link href={`/collections#${id}`} className="look-link block">
        <div className="look-frame relative aspect-[3/4] overflow-clip">
          <Image src={cover} alt="" fill sizes={sizes} className="unroll object-cover object-top" />
          <div aria-hidden className="absolute inset-0">
            <Image src={next.src} alt="" fill sizes={sizes} className="look-next object-cover object-top" />
            <span className="look-label absolute bottom-4 left-4 bg-white px-4 py-2 text-[0.9375rem] leading-snug">{next.name}</span>
          </div>
        </div>
        <div className="fade-up">
          <div className="mt-7 flex items-baseline justify-between gap-4">
            <h3 className="text-3xl lg:text-4xl">{title}</h3>
            <span className="shrink-0 text-muted">{looks.length} styles</span>
          </div>
          <div className="stitches mt-4 mb-5 text-sienna/60" />
          <p className="max-w-sm text-muted">{text}</p>
        </div>
      </Link>
    </Reveal>
  );
}
