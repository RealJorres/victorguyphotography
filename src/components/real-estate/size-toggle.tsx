"use client";

import { sizeTiers } from "@/content/real-estate";
import { cn } from "@/lib/utils";
import { useQuote } from "./quote-context";

/** Segmented control for home size. Native radios keep it keyboard- and screen-reader-friendly. */
export function SizeToggle({ name, legend = "Home size" }: { name: string; legend?: string }) {
  const { selection, setSizeTier } = useQuote();

  return (
    <fieldset>
      <legend className="mb-2.5 text-[15px] font-semibold text-ink">{legend}</legend>
      <div className="inline-grid w-full grid-cols-3 rounded-full border border-line bg-tide-50 p-1 sm:w-auto">
        {sizeTiers.map((tier) => {
          const checked = selection.sizeTier === tier.id;
          return (
            <label
              key={tier.id}
              className={cn(
                "relative flex min-h-11 cursor-pointer items-center justify-center rounded-full px-3 text-center text-[15px] font-medium whitespace-nowrap transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-rose-600 sm:px-5",
                checked ? "bg-gulf-900 text-white shadow-sm" : "text-ink-muted hover:text-ink",
              )}
            >
              <input
                type="radio"
                name={name}
                value={tier.id}
                checked={checked}
                onChange={() => setSizeTier(tier.id)}
                className="sr-only"
              />
              <span className="sm:hidden">{tier.short}</span>
              <span className="hidden sm:inline">{tier.label}</span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
