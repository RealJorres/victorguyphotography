import type { Metadata, Viewport } from "next";
import "@fontsource/tenor-sans/400.css";
import "@fontsource-variable/figtree/index.css";
import "./globals.css";
import { JsonLd } from "@/components/content-blocks";
import { MobileCtaBar } from "@/components/mobile-cta-bar";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { imagery } from "@/content/gallery";
import { site } from "@/content/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Real Estate & Portrait Photography, Sarasota and Anna Maria Island | Victor Guy Photography",
    template: "%s | Victor Guy Photography",
  },
  description: site.description,
  applicationName: site.name,
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_US",
    images: [{ url: `${imagery.homeHero.src}?format=1500w`, width: 1500, height: 1037, alt: imagery.homeHero.alt }],
  },
  twitter: { card: "summary_large_image" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#0b3139",
  width: "device-width",
  initialScale: 1,
};

const businessJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${site.url}/#business`,
  name: site.name,
  url: site.url,
  logo: site.logo,
  image: `${imagery.homeHero.src}?format=1500w`,
  description: site.description,
  telephone: site.phone.e164,
  email: site.email,
  foundingDate: String(site.foundedYear),
  priceRange: "$$",
  // TODO(victor): add streetAddress/addressLocality/postalCode (or keep service-area only).
  address: {
    "@type": "PostalAddress",
    addressRegion: "FL",
    addressCountry: "US",
  },
  areaServed: site.serviceAreas.map((name) => ({ "@type": "City", name: `${name}, FL` })),
  sameAs: [site.instagram],
  knowsAbout: ["Real estate photography", "Drone photography", "3D home tours", "Family portrait photography"],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body className="flex min-h-svh flex-col">
        <a
          href="#main"
          className="sr-only z-[60] rounded-full bg-gulf-900 px-4 py-2 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <MobileCtaBar />
        <JsonLd data={businessJsonLd} />
      </body>
    </html>
  );
}
