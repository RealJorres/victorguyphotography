import Image from "next/image";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

/**
 * Brand logo (grey PNG from the current site). `inverted` renders it white for
 * use over photography. Replace with an SVG export of the logo when available —
 * it will be sharper and lighter.
 */
export function Logo({ inverted = false, className }: { inverted?: boolean; className?: string }) {
  return (
    <Image
      src={site.logo}
      alt={site.name}
      width={1500}
      height={423}
      priority
      sizes="200px"
      className={cn("h-9 w-auto sm:h-10", inverted && "brightness-0 invert", "transition-[filter] duration-300", className)}
    />
  );
}
