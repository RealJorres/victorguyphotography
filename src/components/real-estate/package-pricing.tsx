"use client";

import Link from "next/link";
import { Icon } from "@/components/icons";
import { addOns, packages, services, type PackageId } from "@/content/real-estate";
import { cn, formatPrice } from "@/lib/utils";
import { useQuote } from "./quote-context";
import { SizeToggle } from "./size-toggle";

function scrollToBooking() {
  document.getElementById("book")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function PackagePricing() {
  const { selection, setPackage, toggleService } = useQuote();

  const book = (id: PackageId) => {
    setPackage(id);
    scrollToBooking();
  };

  return (
    <div>
      <SizeToggle name="pricing-size" legend="Pick the home size to see prices" />

      <ul className="mt-10 grid gap-5 lg:grid-cols-3">
        {packages.map((pkg) => {
          const price = pkg.prices[selection.sizeTier];
          return (
            <li
              key={pkg.id}
              className={cn(
                "relative flex flex-col rounded-2xl border p-7 sm:p-8",
                pkg.popular ? "border-gulf-900 bg-gulf-900 text-white" : "border-line bg-white",
              )}
            >
              {pkg.popular && (
                <p className="absolute -top-3.5 left-7 rounded-full bg-rose-600 px-3 py-1 text-[13px] font-semibold text-white">
                  Recommended
                </p>
              )}
              <h3 className={cn("text-[1.75rem]", pkg.popular ? "text-white" : "text-gulf-900")}>{pkg.name}</h3>
              <p className={cn("mt-1.5", pkg.popular ? "text-tide-200" : "text-ink-muted")}>{pkg.summary}</p>

              <p className="mt-6 flex items-baseline gap-2" aria-live="polite">
                {price === null ? (
                  <span className="font-display text-3xl">Custom quote</span>
                ) : (
                  <>
                    <span className="font-display text-5xl tabular-nums">{formatPrice(price)}</span>
                    <span className={cn("text-[15px]", pkg.popular ? "text-tide-200" : "text-ink-muted")}>per listing</span>
                  </>
                )}
              </p>

              <ul className={cn("mt-6 space-y-3 border-t pt-6", pkg.popular ? "border-white/15" : "border-line")}>
                {pkg.includes.map((item) => (
                  <li key={item} className="flex gap-3 text-[16px]">
                    <Icon
                      name="check"
                      className={cn("mt-0.5 size-5 shrink-0", pkg.popular ? "text-rose-50" : "text-gulf-700")}
                    />
                    {item}
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() => book(pkg.id)}
                className={cn("mt-8 w-full", pkg.popular ? "btn-primary" : "btn-dark")}
              >
                {price === null ? `Request a ${pkg.name} quote` : `Book ${pkg.name}`}
              </button>
            </li>
          );
        })}
      </ul>

      <div className="mt-16 grid gap-12 lg:grid-cols-2">
        <div>
          <h3 className="text-2xl text-gulf-900">On their own</h3>
          <p className="mt-2 text-ink-muted">Book with any package or by themselves.</p>
          <ul className="mt-6 divide-y divide-line border-y border-line">
            {services.map((s) => {
              const added = selection.services.includes(s.id);
              return (
                <li key={s.id} className="flex items-center justify-between gap-4 py-4">
                  <div>
                    <p className="font-semibold text-ink">{s.name}</p>
                    <p className="text-[15px] text-ink-muted">{s.description}</p>
                  </div>
                  <div className="flex shrink-0 items-center gap-4">
                    <p className="text-right font-semibold whitespace-nowrap tabular-nums">
                      {s.startingAt && <span className="text-[13px] font-normal text-ink-muted">from </span>}
                      {formatPrice(s.price)}
                    </p>
                    <button
                      type="button"
                      onClick={() => toggleService(s.id)}
                      aria-pressed={added}
                      aria-label={`${added ? "Remove" : "Add"} ${s.name} ${added ? "from" : "to"} your quote`}
                      className={cn(
                        "inline-flex size-11 items-center justify-center rounded-full border transition-colors",
                        added ? "border-gulf-900 bg-gulf-900 text-white" : "border-line text-gulf-900 hover:border-gulf-900",
                      )}
                    >
                      <Icon name={added ? "check" : "plus"} />
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        <div>
          <h3 className="text-2xl text-gulf-900">Add-ons</h3>
          <p className="mt-2 text-ink-muted">Pick these in the booking form below.</p>
          <table className="mt-6 w-full border-y border-line text-left">
            <caption className="sr-only">Add-on prices</caption>
            <thead className="sr-only">
              <tr>
                <th scope="col">Add-on</th>
                <th scope="col">Price</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {addOns.map((a) => (
                <tr key={a.id}>
                  <th scope="row" className="py-3.5 font-normal text-ink">
                    {a.name}
                  </th>
                  <td className="py-3.5 text-right font-semibold whitespace-nowrap tabular-nums">
                    {a.startingAt && <span className="text-[13px] font-normal text-ink-muted">from </span>}
                    {formatPrice(a.price)}
                    {a.unit && <span className="text-[13px] font-normal text-ink-muted"> / {a.unit}</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-4 text-[15px] text-ink-muted">
            Every booking is covered by our{" "}
            <Link href="/real-estate/terms" className="font-medium text-gulf-700 underline underline-offset-4">
              licensing terms
            </Link>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
