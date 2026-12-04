import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Real Estate Photography Terms and Licensing",
  description: "How listing photos may be used: copyright, license scope, restrictions and duration.",
  alternates: { canonical: "/real-estate/terms" },
};

/** Terms as published on the current site, restructured for readability. */
const terms = [
  {
    title: "Copyright ownership",
    body: "All images remain the exclusive property of the Photographer and are protected by U.S. copyright law.",
  },
  {
    title: "License grant",
    body: "The client is granted a limited, non-exclusive, non-transferable license to use the images solely for marketing the specific property while it is actively listed for sale or lease.",
  },
  {
    title: "Restrictions on use",
    body: "Images may not be sold, transferred, or given to third parties (including other agents, homeowners, builders, or stagers) without written permission from the Photographer.",
  },
  {
    title: "License duration",
    body: "The license automatically expires when the property is sold, rented, or the listing agreement is terminated.",
  },
  {
    title: "Reuse and re-licensing",
    body: "The Photographer reserves the right to reuse, license, or sell the images to other parties, including future listings, property owners, or for promotional purposes.",
  },
];

export default function TermsPage() {
  return (
    <article className="container-page max-w-3xl pt-32 pb-24 sm:pt-40">
      <p className="text-[15px] text-ink-muted">
        <Link href="/real-estate" className="underline underline-offset-4 hover:text-ink">
          Real estate
        </Link>{" "}
        / Terms
      </p>
      <h1 className="mt-4 text-title text-gulf-900">Real estate photography terms and licensing</h1>
      <p className="mt-5 text-lg text-ink-muted">By booking or using our services, the client agrees to the following.</p>

      <ol className="mt-12 space-y-10">
        {terms.map((t, i) => (
          <li key={t.title} className="grid gap-2 border-t border-line pt-6 sm:grid-cols-[3rem_1fr]">
            <span className="font-display text-2xl text-rose-600">{i + 1}</span>
            <div>
              <h2 className="text-2xl text-gulf-900">{t.title}</h2>
              <p className="mt-2 leading-relaxed text-ink-muted">{t.body}</p>
            </div>
          </li>
        ))}
      </ol>

      <p className="mt-14 rounded-xl bg-tide-50 p-5 text-[15px] text-ink-muted">
        Need to use photos beyond these terms, such as for a builder&rsquo;s portfolio or a stager&rsquo;s website? Email{" "}
        <a href={`mailto:${site.email}`} className="font-semibold text-gulf-700 underline underline-offset-4">
          {site.email}
        </a>{" "}
        to arrange a license.
      </p>
    </article>
  );
}
