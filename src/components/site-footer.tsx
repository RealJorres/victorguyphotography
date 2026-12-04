import Link from "next/link";
import { Icon } from "@/components/icons";
import { Logo } from "@/components/logo";
import { mailHref, nav, site, smsHref, telHref } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="bg-gulf-950 pb-28 text-tide-200 md:pb-0">
      <div className="container-page grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_0.9fr_1.5fr]">
        <div>
          <Logo inverted className="h-10" />
          <p className="mt-5 max-w-xs text-[15px] leading-relaxed text-tide-200/80">
            Real estate and portrait photography for Florida&rsquo;s Gulf Coast, based near Anna Maria Island since{" "}
            {site.foundedYear}.
          </p>
        </div>

        <nav aria-label="Footer">
          <h2 className="font-sans text-[13px] font-semibold text-white">Explore</h2>
          <ul className="mt-4 space-y-2.5 text-[15px]">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/real-estate/terms" className="hover:text-white">
                Licensing terms
              </Link>
            </li>
          </ul>
        </nav>

        <div>
          <h2 className="font-sans text-[13px] font-semibold text-white">Service area</h2>
          <ul className="mt-4 space-y-1.5 text-[15px]">
            {site.serviceAreas.map((area) => (
              <li key={area}>{area}</li>
            ))}
          </ul>
        </div>

        <address className="not-italic">
          <h2 className="font-sans text-[13px] font-semibold text-white">Get in touch</h2>
          <ul className="mt-4 space-y-3 text-[15px]">
            <li>
              <a href={telHref} className="inline-flex items-center gap-2.5 hover:text-white">
                <Icon name="phone" className="size-4" /> {site.phone.display}
              </a>
            </li>
            <li>
              <a href={smsHref} className="inline-flex items-center gap-2.5 hover:text-white">
                <Icon name="message" className="size-4" /> Text us
              </a>
            </li>
            <li>
              <a href={mailHref} className="inline-flex items-center gap-2.5 [overflow-wrap:anywhere] hover:text-white lg:whitespace-nowrap">
                <Icon name="mail" className="size-4 shrink-0" /> {site.email}
              </a>
            </li>
            <li>
              <a
                href={site.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 hover:text-white"
              >
                <Icon name="instagram" className="size-4" /> @victorguyphotography
              </a>
            </li>
          </ul>
        </address>
      </div>
      <div className="border-t border-white/10">
        <p className="container-page py-6 text-[13px] text-tide-200/60">
          © {site.name}. All photographs are protected by copyright.
        </p>
      </div>
    </footer>
  );
}
