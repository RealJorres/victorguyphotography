import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaBand, Faq, FeatureRow, JsonLd, SectionHeading, Steps } from "@/components/content-blocks";
import { Icon } from "@/components/icons";
import { PageHero } from "@/components/page-hero";
import { PhotoGallery } from "@/components/photo-gallery";
import { BeforeAfter } from "@/components/real-estate/before-after";
import { PackagePricing } from "@/components/real-estate/package-pricing";
import { QuoteBuilder } from "@/components/real-estate/quote-builder";
import { QuoteProvider } from "@/components/real-estate/quote-context";
import { comparisons, imagery, realEstateCategories, realEstatePhotos, skyReplacementExample } from "@/content/gallery";
import { addOns, packages, realEstateFaq, realEstateHighlights, realEstateSteps, services } from "@/content/real-estate";
import { site, smsHref } from "@/content/site";

export const metadata: Metadata = {
  title: "Real Estate Photography in Sarasota, Bradenton and Venice",
  description:
    "Next-day real estate photography, drone, Zillow 3D and Matterport tours, twilight and virtual staging for agents in Sarasota, Bradenton, Venice and Anna Maria Island. Packages from $175.",
  alternates: { canonical: "/real-estate" },
  openGraph: {
    title: "Real Estate Photography | Victor Guy Photography",
    images: [{ url: `${imagery.realEstateHero.src}?format=1500w`, alt: imagery.realEstateHero.alt }],
  },
};

const offerJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  serviceType: "Real estate photography",
  provider: { "@id": `${site.url}/#business` },
  areaServed: site.serviceAreas.map((name) => `${name}, FL`),
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Real estate media packages",
    itemListElement: [
      ...packages.map((p) => ({
        "@type": "Offer",
        name: `${p.name} package`,
        description: p.includes.join(". "),
        price: p.prices["under-1500"],
        priceCurrency: "USD",
      })),
      ...services.map((s) => ({ "@type": "Offer", name: s.name, price: s.price, priceCurrency: "USD" })),
      ...addOns.map((a) => ({ "@type": "Offer", name: a.name, price: a.price, priceCurrency: "USD" })),
    ],
  },
};

export default function RealEstatePage() {
  return (
    <QuoteProvider>
      <PageHero
        photo={imagery.realEstateHero}
        focus="50% 55%"
        title="Listing photos that get homes noticed"
        lede="Next-day delivery for agents in Sarasota, Bradenton, Venice and the islands. Packages from $175."
        actions={
          <>
            <Link href="#book" className="btn-primary">
              Book a shoot
            </Link>
            <Link href="#packages" className="btn-light">
              See packages
            </Link>
          </>
        }
      />

      <section className="bg-gulf-900 py-16 sm:py-20" aria-label="Why agents book with us">
        <div className="container-page">
          <FeatureRow items={realEstateHighlights} />
        </div>
      </section>

      <section id="work" className="section" aria-labelledby="work-title">
        <div className="container-page">
          <SectionHeading
            id="work-title"
            title="Recent listings"
            intro="Interiors, exteriors, twilights and aerials from homes across Sarasota and Manatee counties."
          />
          <PhotoGallery photos={realEstatePhotos} categories={realEstateCategories} label="listing photos" initialCount={9} />
        </div>
      </section>

      <section className="section bg-tide-50" aria-labelledby="sky-title">
        <div className="container-page grid items-center gap-10 md:grid-cols-2 md:gap-16">
          {comparisons.length > 0 ? (
            <div className="space-y-10">
              {comparisons.map((c) => (
                <BeforeAfter key={c.label} label={c.label} before={c.before} after={c.after} />
              ))}
            </div>
          ) : (
            <figure>
              <div className="relative aspect-square overflow-hidden rounded-md bg-tide-100">
                <Image
                  src={skyReplacementExample.src}
                  alt={skyReplacementExample.alt}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="print-label mt-2.5">{skyReplacementExample.caption}</figcaption>
            </figure>
          )}
          <div>
            <h2 id="sky-title" className="text-title text-gulf-900">
              Grey day? The sky is on us.
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-ink-muted">
              Florida weather doesn&rsquo;t wait for listing day. Every package includes sky replacement, TV-screen
              images, brightened rooms, object removal and greener grass, at no extra cost.
            </p>
            <ul className="mt-6 space-y-2.5">
              {["Blue skies on overcast days", "Clean images on blank TVs", "Clutter and cords removed", "MLS-ready sizing"].map(
                (item) => (
                  <li key={item} className="flex gap-3">
                    <Icon name="check" className="mt-1 size-5 shrink-0 text-gulf-700" />
                    {item}
                  </li>
                ),
              )}
            </ul>
          </div>
        </div>
      </section>

      <section id="packages" className="section" aria-labelledby="packages-title">
        <div className="container-page">
          <SectionHeading
            id="packages-title"
            title="Packages and prices"
            intro="Prices depend on the home's living area. Pick a size, then book the package that fits the listing."
          />
          <PackagePricing />
        </div>
      </section>

      <section className="section bg-tide-50" aria-labelledby="process-title">
        <div className="container-page">
          <SectionHeading id="process-title" title="How booking works" />
          <Steps steps={realEstateSteps} />
        </div>
      </section>

      <section id="book" className="section scroll-mt-16" aria-labelledby="book-title">
        <div className="container-page">
          <SectionHeading
            id="book-title"
            title="Book a listing shoot"
            intro="Build your quote, tell us about the property and pick a date. Victor confirms the time with you directly."
          />
          <QuoteBuilder />
        </div>
      </section>

      <section className="section border-t border-line" aria-labelledby="faq-title">
        <div className="container-page grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <h2 id="faq-title" className="text-title text-gulf-900">
            Questions agents ask
          </h2>
          <Faq items={realEstateFaq} />
        </div>
      </section>

      <CtaBand
        title="Listing going live this week?"
        body="Text a property address and a date. We'll take it from there."
        actions={
          <>
            <a href={smsHref} className="btn-primary">
              <Icon name="message" /> Text {site.phone.display}
            </a>
            <Link href="#book" className="btn-outline">
              Book online
            </Link>
          </>
        }
      />

      <JsonLd data={offerJsonLd} />
    </QuoteProvider>
  );
}
