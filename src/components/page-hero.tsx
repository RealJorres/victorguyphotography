import Image from "next/image";
import type { ReactNode } from "react";
import type { Photo } from "@/content/gallery";
import { cn } from "@/lib/utils";

interface PageHeroProps {
  photo: Photo;
  title: string;
  lede?: string;
  actions?: ReactNode;
  /** Full viewport (home) or shorter (inner pages). */
  size?: "full" | "medium";
  /** Focal point for object-position, e.g. "50% 70%". */
  focus?: string;
}

/**
 * Full-bleed photo hero. Text sits bottom-left over a soft gradient; the photo's
 * print label sits bottom-right, like a credit line in a magazine.
 */
export function PageHero({ photo, title, lede, actions, size = "medium", focus = "50% 50%" }: PageHeroProps) {
  return (
    <section
      className={cn(
        "relative isolate flex items-end overflow-hidden bg-gulf-950 text-white",
        size === "full" ? "min-h-[100svh]" : "min-h-[78svh] sm:min-h-[70svh]",
      )}
    >
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        priority
        sizes="100vw"
        className="-z-10 object-cover"
        style={{ objectPosition: focus }}
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-gulf-950/85 via-gulf-950/30 to-gulf-950/10" />

      <div className="container-page grid w-full gap-8 pt-32 pb-12 sm:pb-16 lg:grid-cols-[1fr_auto] lg:items-end">
        <div className="max-w-3xl">
          <h1 className="text-display text-white">{title}</h1>
          {lede && <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/85 sm:text-xl">{lede}</p>}
          {actions && <div className="mt-8 flex flex-wrap gap-3">{actions}</div>}
        </div>
        <p className="print-label text-white/75 lg:mb-2">{photo.caption}</p>
      </div>
    </section>
  );
}
