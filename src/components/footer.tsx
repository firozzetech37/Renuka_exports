import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { nav, site, tel } from "@/lib/site";

const link = "sew-link inline-block py-1.5";

export function Footer() {
  return (
    <footer className="cloth-dark overflow-clip text-white">
      <div className="wrap grid gap-x-10 gap-y-14 pt-20 pb-16 sm:grid-cols-2 sm:pt-24 lg:grid-cols-[1.9fr_1fr_1.2fr_1.2fr]">
        <div>
          <Image src="/images/logo-white.png" alt="Renuka Exports" width={319} height={131} className="h-14 w-auto" />
          <p className="mt-8 max-w-xs font-serif text-2xl leading-snug text-cream">
            Making a mark in sustainable sourcing and production.
          </p>
        </div>
        <nav aria-label="Footer">
          <FooterHeading>Explore</FooterHeading>
          <ul>
            {[...nav, { href: "/contact-us", label: "Contact us" }].map(({ href, label }) => (
              <li key={href}>
                <Link href={href} className={link}>{label}</Link>
              </li>
            ))}
            <li>
              <a href={site.profilePdf} download className={link}>Company profile (PDF)</a>
            </li>
          </ul>
        </nav>
        <div>
          <FooterHeading>Visit</FooterHeading>
          <address className="not-italic">
            {site.address.map((line) => (
              <span key={line} className="block py-1.5">{line}</span>
            ))}
          </address>
        </div>
        <div>
          <FooterHeading>Contact</FooterHeading>
          <ul>
            <li><a href={`mailto:${site.business.email}`} className={link}>{site.business.email}</a></li>
            {site.phones.map((p) => (
              <li key={p}><a href={tel(p)} className={link}>{p}</a></li>
            ))}
          </ul>
        </div>
      </div>
      {/* Sized from its container, so the name always spans the page grid exactly. */}
      <Reveal className="wrap">
        <div aria-hidden className="@container">
          <p className="rise -ml-[0.035em] font-serif text-[17.75cqw] leading-[0.95] tracking-[-0.02em] whitespace-nowrap text-thread">
            <span>Renuka Exports</span>
          </p>
        </div>
      </Reveal>
      <div className="wrap pt-12 pb-8">
        <div className="sewn pt-7 text-thread/60">
          <p className="text-[0.9375rem] text-cream">© {site.name}</p>
        </div>
      </div>
    </footer>
  );
}

function FooterHeading({ children }: { children: React.ReactNode }) {
  return <h2 className="mb-4 text-2xl text-thread sm:text-2xl">{children}</h2>;
}
