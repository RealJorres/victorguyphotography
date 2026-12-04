import type { Metadata } from "next";
import Link from "next/link";
import { InquiryForm } from "@/components/forms/inquiry-form";
import { Icon, type IconName } from "@/components/icons";
import { PageHero } from "@/components/page-hero";
import { imagery } from "@/content/gallery";
import { mailHref, site, smsHref, telHref } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Call or text ${site.phone.display} or email ${site.email} to book real estate photography or a family session on Florida's Gulf Coast.`,
  alternates: { canonical: "/contact" },
};

const channels: Array<{ icon: IconName; label: string; value: string; href: string; note: string }> = [
  { icon: "message", label: "Text", value: site.phone.display, href: smsHref, note: "Fastest for scheduling" },
  { icon: "phone", label: "Call", value: site.phone.display, href: telHref, note: "Leave a message if we're on a shoot" },
  { icon: "mail", label: "Email", value: site.email, href: mailHref, note: "Best for longer questions" },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        photo={imagery.contactHero}
        focus="50% 60%"
        title="Say hello"
        lede="Booking a listing, planning a family session, or just have a question? We'd love to hear from you."
      />

      <section className="section" aria-labelledby="contact-title">
        <div className="container-page grid gap-14 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <div>
            <h2 id="contact-title" className="text-title text-gulf-900">
              Get in touch
            </h2>
            <ul className="mt-8 space-y-3">
              {channels.map((c) => (
                <li key={c.label}>
                  <a
                    href={c.href}
                    className="group flex items-center gap-4 rounded-xl border border-line p-4 transition-colors hover:border-gulf-700 hover:bg-tide-50"
                  >
                    <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-gulf-900 text-white">
                      <Icon name={c.icon} />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[14px] text-ink-muted">
                        {c.label}: {c.note}
                      </span>
                      <span className="block truncate font-semibold text-ink group-hover:text-gulf-700">{c.value}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-10 rounded-xl bg-tide-50 p-5">
              <p className="font-semibold text-ink">Booking a listing?</p>
              <p className="mt-1 text-[15px] text-ink-muted">The booking form shows prices as you pick a package.</p>
              <Link
                href="/real-estate#book"
                className="mt-3 inline-flex items-center gap-1.5 font-semibold text-rose-700 underline-offset-4 hover:underline"
              >
                Go to real estate booking <Icon name="right" className="size-4" />
              </Link>
            </div>

            <div className="mt-10">
              <h3 className="font-sans text-[15px] font-semibold text-ink">Service area</h3>
              <p className="mt-2 text-ink-muted">{site.serviceAreas.join(", ")}.</p>
            </div>
          </div>

          <div>
            <h2 className="sr-only">Send a message</h2>
            <InquiryForm kind="general" />
          </div>
        </div>
      </section>
    </>
  );
}
