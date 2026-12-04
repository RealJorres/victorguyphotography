import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaBand, SectionHeading } from "@/components/content-blocks";
import { Icon } from "@/components/icons";
import { PageHero } from "@/components/page-hero";
import { imagery, portraitPhotos, realEstatePhotos, type Photo } from "@/content/gallery";
import { sessions } from "@/content/portraits";
import { packages } from "@/content/real-estate";
import { site, smsHref } from "@/content/site";
import { formatPrice } from "@/lib/utils";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const fromListing = Math.min(...packages.flatMap((p) => Object.values(p.prices).filter((v): v is number => v !== null)));
const fromSession = Math.min(...sessions.map((s) => s.price));

const paths = [
  {
    href: "/real-estate",
    photo: imagery.agentsPanel,
    title: "For agents and builders",
    body: "Photos, drone, 3D tours and twilight shots that make a listing stop the scroll. Delivered the next day.",
    price: `Listing packages from ${formatPrice(fromListing)}`,
    cta: "See real estate packages",
  },
  {
    href: "/portraits",
    photo: imagery.familiesPanel,
    title: "For families and couples",
    body: "Relaxed sessions on the beaches of Anna Maria Island, with retouched images and full printing rights.",
    price: `Sessions from ${formatPrice(fromSession)}`,
    cta: "See portrait sessions",
  },
];

const featured: Photo[] = [
  realEstatePhotos[0],
  portraitPhotos[2],
  realEstatePhotos[4],
  realEstatePhotos[5],
  portraitPhotos[1],
];

export default function HomePage() {
  return (
    <>
      <PageHero
        size="full"
        photo={imagery.homeHero}
        focus="50% 60%"
        title="Real estate and portrait photography on Florida’s Gulf Coast"
        lede="Next-day listing photos for agents across Sarasota and Manatee counties, and relaxed beach sessions for families on Anna Maria Island."
        actions={
          <>
            <Link href="/real-estate#book" className="btn-primary">
              Book a listing shoot
            </Link>
            <Link href="/portraits" className="btn-light">
              Plan a family session
            </Link>
          </>
        }
      />

      <section className="section" aria-labelledby="paths-title">
        <div className="container-page">
          <SectionHeading id="paths-title" title="Two ways we work" />
          <div className="grid gap-8 md:grid-cols-2">
            {paths.map((p) => (
              <Link key={p.href} href={p.href} className="group block">
                <div className="relative aspect-[4/3] overflow-hidden rounded-md bg-tide-100">
                  <Image
                    src={p.photo.src}
                    alt={p.photo.alt}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out-soft group-hover:scale-[1.03]"
                  />
                </div>
                <p className="print-label mt-2.5">{p.photo.caption}</p>
                <h3 className="mt-6 text-3xl text-gulf-900">{p.title}</h3>
                <p className="mt-2 max-w-md text-ink-muted">{p.body}</p>
                <p className="mt-4 font-semibold text-ink">{p.price}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 font-semibold text-rose-700 underline-offset-4 group-hover:underline">
                  {p.cta}
                  <Icon name="right" className="size-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-tide-50" aria-labelledby="work-title">
        <div className="container-page">
          <SectionHeading
            id="work-title"
            title="Recent work"
            intro="Twilight exteriors, bright interiors and sunset sessions from around the islands."
          />
          <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:grid-rows-2">
            {featured.map((p, i) => (
              <li
                key={p.src}
                className={i === 0 ? "col-span-2 lg:row-span-2" : undefined}
              >
                <figure className="h-full">
                  <div className={`relative overflow-hidden rounded-md bg-tide-100 ${i === 0 ? "aspect-[4/3] lg:aspect-auto lg:h-[calc(100%-2rem)]" : "aspect-[4/3]"}`}>
                    <Image
                      src={p.src}
                      alt={p.alt}
                      fill
                      sizes={i === 0 ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 25vw, 50vw"}
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="print-label mt-2.5">{p.caption}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="about-title">
        <div className="relative h-[42vw] max-h-[30rem] min-h-56 bg-gulf-900">
          <Image src={imagery.aboutPanorama.src} alt={imagery.aboutPanorama.alt} fill sizes="100vw" className="object-cover" />
        </div>
        <div className="container-page grid gap-10 py-16 sm:py-20 md:grid-cols-[1fr_1.2fr] md:gap-16">
          <div>
            <p className="print-label">{imagery.aboutPanorama.caption}, from the air</p>
            <h2 id="about-title" className="mt-4 text-title text-gulf-900">
              Local to the island since 1995
            </h2>
          </div>
          <div className="space-y-5 text-lg leading-relaxed text-ink-muted">
            <p>
              Victor Guy moved from England to Anna Maria Island at eight years old, studied photography at the Savannah
              College of Art and Design, and has photographed homes across Sarasota and Manatee counties since{" "}
              {site.foundedYear}.
            </p>
            <p>
              That local knowledge shows up in the work: when the light is best on a west-facing lanai, which beach suits a
              family of twenty, and how to get a canal-front home looking its best from the air.
            </p>
            <Link href="/about" className="inline-flex items-center gap-1.5 font-semibold text-rose-700 underline-offset-4 hover:underline">
              More about Victor <Icon name="right" className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      <CtaBand
        title="Have a listing going live?"
        body="Book online, or send a text and we'll find a time."
        actions={
          <>
            <Link href="/real-estate#book" className="btn-primary">
              Book a shoot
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
