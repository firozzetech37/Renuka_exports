"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav } from "@/lib/site";

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const close = () => setOpen(false);
  // White on transparent while sitting over the homepage photo.
  const overlay = pathname === "/" && !scrolled && !open;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-colors duration-300 ${overlay ? "border-transparent text-white" : "border-line bg-white"}`}
      onKeyDown={(e) => e.key === "Escape" && close()}
    >
      <div className="wrap flex h-18 items-center justify-between">
        <Link href="/" onClick={close} className="flex items-center gap-4" aria-label="Renuka Exports, home">
          <Image src={overlay ? "/images/logo-white.png" : "/images/logo.png"} alt="" width={319} height={131} className="h-9 w-auto" loading="eager" />
          <span className={`hidden border-l pl-4 text-[0.9375rem] leading-tight sm:block ${overlay ? "border-white/50" : "border-line text-muted"}`}>
            Renuka Exports
            <br />
            Pvt. Ltd.
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-9 md:flex">
          {nav.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              aria-current={pathname === href ? "page" : undefined}
              className="py-2 underline-offset-8 transition-colors duration-200 hover:underline aria-[current=page]:text-sienna aria-[current=page]:underline"
            >
              {label}
            </Link>
          ))}
          <Link href="/contact-us" className={`btn min-h-11 px-6 py-2 ${overlay ? "bg-white text-sienna hover:bg-studio" : ""}`}>
            Contact us
          </Link>
        </nav>

        <button
          type="button"
          className="-mr-3 flex size-12 cursor-pointer items-center justify-center md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
            <path d={open ? "M5 5l14 14M19 5L5 19" : "M3 8h18M3 16h18"} />
          </svg>
        </button>
      </div>

      <nav
        id="mobile-nav"
        aria-label="Mobile"
        hidden={!open}
        className="absolute inset-x-0 top-full border-b border-line bg-white md:hidden"
      >
        <ul className="wrap divide-y divide-line pb-4">
          {[...nav, { href: "/contact-us", label: "Contact us" }].map(({ href, label }) => (
            <li key={href}>
              <Link href={href} onClick={close} className="block py-4 font-serif text-2xl">
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
