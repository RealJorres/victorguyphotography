import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaBand } from "@/components/content-blocks";
import { Icon } from "@/components/icons";
import { PageHero } from "@/components/page-hero";
import { imagery, portraitPhotos, realEstatePhotos } from "@/content/gallery";
import { site, smsHref } from "@/content/site";

export const metadata: Metadata = {
  title: "About Victor Guy",
  description: `Locally owned photography studio near Anna Maria Island, serving Sarasota and Manatee counties since ${site.foundedYear}. Real estate, drone, video, 3D tours, floor plans and portraits.`,
  alternates: { canonical: "/about" },
};

const services = [
  "Real estate photography",
  "Aerial drone photos and video",
  "Real estate videography and reels",
  "Zillow 3D and Matterport tours",
  "Floor plans and virtual staging",
  "Family, engagement and portrait sessions",
];

const clients = ["Realtors and listing agents", "Property managers", "Builders", "Other property professionals"];

export default function AboutPage() {
  return (
    <>
      <PageHero
        photo={imagery.aboutPanorama}
        focus="50% 50%"
        title="Island-raised, Gulf Coast–focused"
        lede={`A locally owned studio photographing homes and families across Sarasota and Manatee counties since ${site.foundedYear}.`}
      />

      <section className="section" aria-labelledby="story-title">
        <div className="container-page grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <div>
            <h2 id="story-title" className="text-title text-gulf-900">
              The story
            </h2>
            <div className="mt-6 max-w-[38rem] space-y-5 text-lg leading-relaxed text-ink-muted">
              <p>
                Victor and his family moved from England to Anna Maria Island in 1995, when he was eight. He took one of
                the first photography classes offered at Manatee High School and carried it on to the Savannah College of
                Art and Design, where he trained across a broad range of photography.
              </p>
              <p>
                Back in Florida, curiosity took over: a long, unconventional road trip through almost all fifty states.
                Today he&rsquo;s home again near Anna Maria Island, and that appreciation for the land, the water and the
                people who live here runs through his work.
              </p>
              <p>
                Since {site.foundedYear}, Victor Guy Photography has helped agents, builders and property managers make a
                strong first impression with every listing, and given island families photos they&rsquo;ll keep for good.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 self-start">
            {[realEstatePhotos[9], portraitPhotos[16], portraitPhotos[13], realEstatePhotos[16]].map((p) => (
              <figure key={p.src}>
                <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-tide-100">
                  <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1024px) 22vw, 50vw" className="object-cover" />
                </div>
                <figcaption className="print-label mt-2">{p.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-gulf-900 text-white" aria-labelledby="services-title">
        <div className="container-page grid gap-12 md:grid-cols-3">
          <div>
            <h2 id="services-title" className="text-title text-white">
              What we do
            </h2>
            <p className="mt-4 text-tide-200">Everything a listing or a family needs, from one local photographer.</p>
          </div>
          <ul className="space-y-3">
            {services.map((s) => (
              <li key={s} className="flex gap-3">
                <Icon name="check" className="mt-1 size-5 shrink-0 text-rose-50" />
                {s}
              </li>
            ))}
          </ul>
          <div>
            <h3 className="font-sans text-[15px] font-semibold text-white">Who we work with</h3>
            <ul className="mt-3 space-y-2 text-tide-200">
              {clients.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
            <h3 className="mt-8 font-sans text-[15px] font-semibold text-white">Where</h3>
            <p className="mt-3 text-tide-200">{site.serviceAreas.join(", ")}.</p>
          </div>
        </div>
      </section>

      <CtaBand
        title="Let’s work together"
        body="Book a listing shoot online, or say hello about a family session."
        actions={
          <>
            <Link href="/real-estate#book" className="btn-primary">
              Book a listing shoot
            </Link>
            <a href={smsHref} className="btn-outline">
              <Icon name="message" /> Text {site.phone.display}
            </a>
          </>
        }
      />
    </>
  );
}
