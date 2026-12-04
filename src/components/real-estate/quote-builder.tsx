"use client";

import Link from "next/link";
import type { FormEvent } from "react";
import { DateField, FormAlert, Honeypot, SelectField, TextAreaField, TextField } from "@/components/forms/fields";
import { readField, useInquiry } from "@/components/forms/use-inquiry";
import { Icon } from "@/components/icons";
import { addOns, MATTERPORT_UPGRADE, packages, services, type PackageId } from "@/content/real-estate";
import { site, smsHref } from "@/content/site";
import { cn, formatPrice } from "@/lib/utils";
import { useQuote } from "./quote-context";
import { SizeToggle } from "./size-toggle";

const choiceCard =
  "relative flex cursor-pointer items-start gap-3 rounded-xl border bg-white p-4 transition-colors has-[:checked]:border-gulf-900 has-[:checked]:bg-tide-50 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-rose-600 border-line hover:border-gulf-600";

const radioDot =
  "mt-0.5 size-5 shrink-0 appearance-none rounded-full border-2 border-ink-muted/50 checked:border-[6px] checked:border-gulf-900 focus:outline-none";
const checkBox =
  "mt-0.5 size-5 shrink-0 appearance-none rounded-[5px] border-2 border-ink-muted/50 bg-white checked:border-gulf-900 checked:bg-gulf-900 checked:bg-[url('/check.svg')] checked:bg-center checked:bg-no-repeat focus:outline-none";

function Step({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <fieldset className="border-t border-line pt-8">
      <legend className="float-left mb-5 flex w-full items-center gap-3 font-display text-2xl text-gulf-900">
        <span className="inline-flex size-8 items-center justify-center rounded-full bg-gulf-900 font-sans text-[15px] font-semibold text-white">
          {n}
        </span>
        {title}
      </legend>
      <div className="clear-left">{children}</div>
    </fieldset>
  );
}

export function QuoteBuilder() {
  const { selection, quote, setPackage, setTour, toggleService, setAddOn, reset } = useQuote();
  const { state, errors, submit, reset: resetForm } = useInquiry();
  const selectedPkg = packages.find((p) => p.id === selection.packageId);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const ok = await submit(form, {
      kind: "real-estate",
      name: readField(form, "name"),
      email: readField(form, "email"),
      phone: readField(form, "phone"),
      brokerage: readField(form, "brokerage"),
      address: readField(form, "address"),
      city: readField(form, "city"),
      preferredDate: readField(form, "preferredDate"),
      message: readField(form, "message"),
      selection,
    });
    if (ok) {
      form.reset();
      document.getElementById("book")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  if (state.status === "success") {
    return (
      <div className="mx-auto max-w-xl rounded-2xl bg-tide-50 p-8 text-center sm:p-12" role="status">
        <span className="mx-auto inline-flex size-14 items-center justify-center rounded-full bg-gulf-900 text-white">
          <Icon name="check" className="size-7" />
        </span>
        <h3 className="mt-6 text-3xl text-gulf-900">Request sent</h3>
        <p className="mt-3 text-ink-muted">
          Thanks! Victor will confirm your shoot time by text or email. Need it sooner? Text{" "}
          <a href={smsHref} className="font-semibold text-gulf-700 underline underline-offset-4">
            {site.phone.display}
          </a>
          .
        </p>
        <button
          type="button"
          className="btn-outline mt-8"
          onClick={() => {
            reset();
            resetForm();
          }}
        >
          Book another listing
        </button>
      </div>
    );
  }

  const totalLabel = quote.needsCustomQuote
    ? "Custom quote"
    : quote.isEmpty
      ? formatPrice(0)
      : `${quote.isMinimum ? "From " : ""}${formatPrice(quote.total)}`;

  return (
    <form onSubmit={onSubmit} noValidate className="relative grid gap-10 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-14">
      <Honeypot />

      <div className="space-y-10">
        <Step n={1} title="The property">
          <SizeToggle name="booking-size" legend="Home size (living area)" />
        </Step>

        <Step n={2} title="Package">
          <div className="grid gap-3 sm:grid-cols-2">
            {[...packages.map((p) => ({ id: p.id as PackageId | "none", name: p.name, price: p.prices[selection.sizeTier], summary: p.summary })),
              { id: "none" as const, name: "No package", price: 0, summary: "Just the stand-alone services or add-ons." }].map((opt) => (
              <label key={opt.id} className={choiceCard}>
                <input
                  type="radio"
                  name="packageId"
                  value={opt.id}
                  checked={selection.packageId === opt.id}
                  onChange={() => setPackage(opt.id)}
                  className={radioDot}
                />
                <span className="min-w-0 flex-1">
                  <span className="flex items-baseline justify-between gap-3">
                    <span className="font-semibold text-ink">{opt.name}</span>
                    {opt.id !== "none" && (
                      <span className="font-semibold whitespace-nowrap tabular-nums">
                        {opt.price === null ? "Quote" : formatPrice(opt.price)}
                      </span>
                    )}
                  </span>
                  <span className="mt-0.5 block text-[15px] text-ink-muted">{opt.summary}</span>
                </span>
              </label>
            ))}
          </div>

          {selectedPkg?.hasTour && (
            <div className="mt-6">
              <p className="mb-2.5 text-[15px] font-semibold text-ink">Walkthrough tour</p>
              <div className="grid gap-3 sm:grid-cols-2">
                <label className={choiceCard}>
                  <input type="radio" name="tour" value="zillow" checked={selection.tour === "zillow"} onChange={() => setTour("zillow")} className={radioDot} />
                  <span className="flex-1">
                    <span className="flex justify-between gap-3 font-semibold">
                      Zillow 3D Home Tour <span className="font-normal text-ink-muted">Included</span>
                    </span>
                  </span>
                </label>
                <label className={choiceCard}>
                  <input type="radio" name="tour" value="matterport" checked={selection.tour === "matterport"} onChange={() => setTour("matterport")} className={radioDot} />
                  <span className="flex-1">
                    <span className="flex justify-between gap-3 font-semibold">
                      Matterport <span className="tabular-nums">+{formatPrice(MATTERPORT_UPGRADE)}</span>
                    </span>
                    <span className="mt-0.5 block text-[15px] text-ink-muted">Includes 6 months hosting</span>
                  </span>
                </label>
              </div>
            </div>
          )}
        </Step>

        <Step n={3} title="Extras">
          <div className="grid gap-3 sm:grid-cols-2">
            {services.map((s) => (
              <label key={s.id} className={choiceCard}>
                <input type="checkbox" checked={selection.services.includes(s.id)} onChange={() => toggleService(s.id)} className={checkBox} />
                <span className="min-w-0 flex-1">
                  <span className="flex items-baseline justify-between gap-3">
                    <span className="font-semibold">{s.name}</span>
                    <span className="font-semibold whitespace-nowrap tabular-nums">
                      {s.startingAt && <span className="text-[13px] font-normal text-ink-muted">from </span>}
                      {formatPrice(s.price)}
                    </span>
                  </span>
                  <span className="mt-0.5 block text-[15px] text-ink-muted">{s.description}</span>
                </span>
              </label>
            ))}

            {addOns.map((a) => {
              const qty = selection.addOns[a.id] ?? 0;
              if (!a.unit) {
                return (
                  <label key={a.id} className={choiceCard}>
                    <input type="checkbox" checked={qty > 0} onChange={() => setAddOn(a.id, qty > 0 ? 0 : 1)} className={checkBox} />
                    <span className="flex flex-1 items-baseline justify-between gap-3">
                      <span className="font-semibold">{a.name}</span>
                      <span className="font-semibold whitespace-nowrap tabular-nums">
                        {a.startingAt && <span className="text-[13px] font-normal text-ink-muted">from </span>}
                        {formatPrice(a.price)}
                      </span>
                    </span>
                  </label>
                );
              }
              return (
                <div key={a.id} className={cn(choiceCard, "cursor-default items-center", qty > 0 && "border-gulf-900 bg-tide-50")}>
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold">{a.name}</span>
                    <span className="text-[15px] text-ink-muted tabular-nums">
                      {formatPrice(a.price)} per {a.unit}
                    </span>
                  </span>
                  <div className="flex items-center gap-1" role="group" aria-label={`${a.name} quantity`}>
                    <button type="button" onClick={() => setAddOn(a.id, qty - 1)} disabled={qty === 0} className="inline-flex size-11 items-center justify-center rounded-full text-gulf-900 hover:bg-tide-100 disabled:opacity-30" aria-label={`Fewer ${a.name} ${a.unit}s`}>
                      <Icon name="minus" />
                    </button>
                    <output className="w-6 text-center font-semibold tabular-nums" aria-live="polite">{qty}</output>
                    <button type="button" onClick={() => setAddOn(a.id, qty + 1)} className="inline-flex size-11 items-center justify-center rounded-full text-gulf-900 hover:bg-tide-100" aria-label={`More ${a.name} ${a.unit}s`}>
                      <Icon name="plus" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </Step>

        <Step n={4} title="Where, when and who">
          <div className="grid gap-5 sm:grid-cols-2">
            <TextField id="address" label="Property address" autoComplete="street-address" error={errors.address} className="sm:col-span-2" />
            <SelectField id="city" label="City or area" defaultValue="" error={errors.city}>
              <option value="" disabled>
                Choose an area
              </option>
              {site.serviceAreas.map((a) => (
                <option key={a}>{a}</option>
              ))}
              <option>Somewhere else</option>
            </SelectField>
            <DateField id="preferredDate" label="Preferred shoot date" error={errors.preferredDate} />
            <TextField id="name" label="Your name" autoComplete="name" error={errors.name} />
            <TextField id="brokerage" label="Brokerage" autoComplete="organization" optional error={errors.brokerage} />
            <TextField id="email" label="Email" type="email" autoComplete="email" error={errors.email} />
            <TextField id="phone" label="Mobile" type="tel" autoComplete="tel" hint="We confirm times by text." error={errors.phone} />
            <TextAreaField
              id="message"
              label="Access notes or requests"
              optional
              placeholder="Lockbox code, occupied or vacant, best time of day…"
              error={errors.message}
              className="sm:col-span-2"
            />
          </div>
        </Step>
      </div>

      {/* Summary: sticky beside the form on desktop, at the end on mobile. */}
      <aside aria-labelledby="quote-summary" className="lg:pt-8">
        <div className="rounded-2xl bg-gulf-900 p-6 text-white sm:p-7 lg:sticky lg:top-24">
          <h3 id="quote-summary" className="text-2xl">
            Your quote
          </h3>
          {quote.isEmpty ? (
            <p className="mt-4 text-tide-200">Pick a package or extras to see your total.</p>
          ) : (
            <ul className="mt-5 space-y-2.5 text-[15px]">
              {quote.lines.map((l) => (
                <li key={l.label} className="flex justify-between gap-4">
                  <span className="text-tide-200">{l.label}</span>
                  <span className="font-semibold whitespace-nowrap tabular-nums">
                    {l.amount === null ? "Quote" : `${l.startingAt ? "from " : ""}${formatPrice(l.amount)}`}
                  </span>
                </li>
              ))}
            </ul>
          )}
          <div className="mt-5 flex items-baseline justify-between gap-4 border-t border-white/15 pt-5" aria-live="polite">
            <span className="text-tide-200">Estimated total</span>
            <span className="font-display text-4xl tabular-nums">{totalLabel}</span>
          </div>
          {quote.needsCustomQuote && (
            <p className="mt-3 text-[14px] text-tide-200">
              This size has no set price yet. Send the request and Victor will reply with a quote.
            </p>
          )}

          {state.status === "error" && (
            <div className="mt-5">
              <FormAlert tone="error">{state.message}</FormAlert>
            </div>
          )}

          <button
            type="submit"
            disabled={state.status === "submitting" || quote.isEmpty}
            className="btn-primary mt-6 w-full disabled:cursor-not-allowed disabled:opacity-60"
          >
            {state.status === "submitting" ? "Sending…" : "Request this shoot"}
          </button>
          <p className="mt-4 text-[14px] leading-relaxed text-tide-200">
            Nothing is charged now. See the{" "}
            <Link href="/real-estate/terms" className="underline underline-offset-4 hover:text-white">
              licensing terms
            </Link>
            .
          </p>
          <p className="mt-4 border-t border-white/15 pt-4 text-[15px]">
            Prefer to text?{" "}
            <a href={smsHref} className="font-semibold underline underline-offset-4">
              {site.phone.display}
            </a>
          </p>
        </div>
      </aside>
    </form>
  );
}
