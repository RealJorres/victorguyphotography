"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon } from "@/components/icons";
import { smsHref } from "@/content/site";

/** Thumb-reach booking bar on phones. Hidden on md+ where the header button is visible. */
export function MobileCtaBar() {
  const pathname = usePathname();
  const portraits = pathname.startsWith("/portraits");
  const bookHref = portraits ? "/portraits#inquire" : "/real-estate#book";

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-md md:hidden">
      <div className="grid grid-cols-[auto_1fr] gap-3">
        <a href={smsHref} className="btn-outline px-5" aria-label="Text Victor">
          <Icon name="message" /> Text
        </a>
        <Link href={bookHref} className="btn-primary">
          {portraits ? "Check a date" : "Book a shoot"}
        </Link>
      </div>
    </div>
  );
}
