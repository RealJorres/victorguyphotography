import type { Metadata } from "next";
import Link from "next/link";
import { Faq, SectionHeading, Steps } from "@/components/content-blocks";
import { InquiryForm } from "@/components/forms/inquiry-form";
import { Icon } from "@/components/icons";
import { PageHero } from "@/components/page-hero";
import { PhotoGallery } from "@/components/photo-gallery";
import { imagery, portraitCategories, portraitPhotos } from "@/content/gallery";
import { portraitFaq, portraitSteps, sessions } from "@/content/portraits";
import { formatPrice } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Family and Portrait Photography on Anna Maria Island",
  description:
    "Beach family sessions, engagements and portraits on Anna Maria Island, Holmes Beach and Longboat Key. 30-minute and 1-hour sessions from $295 with full printing rights.",
  alternates: { canonical: "/portraits" },
  openGraph: {
    title: "Family and Portrait Photography | Victor Guy Photography",
    images: [{ url: `${imagery.portraitsHero.src}?format=1500w`, alt: imagery.portraitsHero.alt }],
  },
};

export default function PortraitsPage() {
  return (
    <>
      <PageHero
        photo={imagery.portraitsHero}
        focus="50% 40%"
        title="Family and portrait sessions on Anna Maria Island"
        lede="Barefoot, unhurried sessions on the beach at golden hour. You bring the people, we'll find the light."
        actions={
          <>
            <Link href="#inquire" className="btn-primary">
              Check a date
            </Link>
            <Link href="#sessions" className="btn-light">
              See sessions
            </Link>
          </>
        }
      />

      <section className="section" aria-labelledby="gallery-title">
        <div className="container-page">
          <SectionHeading
            id="gallery-title"
            title="Families, weddings and island life"
            intro="A few favorites from sessions around Anna Maria Island and the Gulf Coast."
          />
          <PhotoGallery photos={portraitPhotos} categories={portraitCategories} label="portrait photos" initialCount={9} />
        </div>
      </section>

      <section id="sessions" className="section bg-tide-50" aria-labelledby="sessions-title">
        <div className="container-page">
          <SectionHeading id="sessions-title" title="Sessions" intro="Both sessions include retouched digital images and all printing rights." />
          <ul className="grid gap-5 md:grid-cols-2">
            {sessions.map((s) => (
              <li key={s.id} className="flex flex-col rounded-2xl border border-line bg-white p-7 sm:p-9">
                <div className="flex flex-wrap items-baseline justify-between gap-4">
                  <h3 className="text-[1.75rem] text-gulf-900">{s.name}</h3>
                  <p className="font-display text-5xl tabular-nums text-ink">{formatPrice(s.price)}</p>
                </div>
                <p className="mt-2 text-ink-muted">
                  {s.duration}. {s.groupSize}.
                </p>
                <ul className="mt-6 space-y-3 border-t border-line pt-6">
                  {s.includes.map((item) => (
                    <li key={item} className="flex gap-3">
                      <Icon name="check" className="mt-0.5 size-5 shrink-0 text-gulf-700" />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link href="#inquire" className="btn-dark mt-8 self-start">
                  Request {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="steps-title">
        <div className="container-page">
          <SectionHeading id="steps-title" title="How a session works" />
          <Steps steps={portraitSteps} />
        </div>
      </section>

      <section id="inquire" className="section bg-tide-50 scroll-mt-16" aria-labelledby="inquire-title">
        <div className="container-page grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <div>
            <h2 id="inquire-title" className="text-title text-gulf-900">
              Check a date
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-ink-muted">
              Tell us who&rsquo;s coming and when you&rsquo;re on the island. Victor will reply to confirm availability.
            </p>
            <div className="mt-10">
              <Faq items={portraitFaq} />
            </div>
          </div>
          <div className="rounded-2xl bg-white p-6 sm:p-9">
            <InquiryForm kind="portrait" />
          </div>
        </div>
      </section>
    </>
  );
}
