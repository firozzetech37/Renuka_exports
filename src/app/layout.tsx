import type { Metadata } from "next";
import { Hanken_Grotesk, Libre_Caslon_Display } from "next/font/google";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { Loader } from "@/components/loader";
import { site } from "@/lib/site";
import "./globals.css";

const hanken = Hanken_Grotesk({ variable: "--font-hanken", subsets: ["latin"] });
const caslon = Libre_Caslon_Display({ variable: "--font-caslon", subsets: ["latin"], weight: "400" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Renuka Exports | Garment manufacturer and exporter, India",
    template: "%s | Renuka Exports",
  },
  description: site.description,
  openGraph: {
    siteName: "Renuka Exports",
    type: "website",
    locale: "en_IN",
    images: ["/images/denim/02.jpg"],
  },
};

const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: site.url,
  logo: `${site.url}/images/logo.png`,
  description: site.description,
  email: site.business.email,
  telephone: site.phones[0],
  address: {
    "@type": "PostalAddress",
    streetAddress: "723, Udyog Vihar Phase V, Sector 19",
    addressLocality: "Gurugram",
    addressRegion: "Haryana",
    postalCode: "122016",
    addressCountry: "IN",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${hanken.variable} ${caslon.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col">
        <Loader />
        <a
          href="#main"
          className="sr-only z-50 bg-white px-4 py-3 text-sienna focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }}
        />
      </body>
    </html>
  );
}
