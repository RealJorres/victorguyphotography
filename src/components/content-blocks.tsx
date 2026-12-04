import type { ReactNode } from "react";
import { Icon, type IconName } from "@/components/icons";
import { cn, toJsonLd } from "@/lib/utils";

/** Section title + optional intro. Left-aligned; the action (if any) sits on the right on desktop. */
export function SectionHeading({
  id,
  title,
  intro,
  action,
  tone = "light",
}: {
  id?: string;
  title: string;
  intro?: ReactNode;
  action?: ReactNode;
  tone?: "light" | "dark";
}) {
  return (
    <div className="mb-10 flex flex-col gap-6 sm:mb-14 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        <h2 id={id} className={cn("text-title", tone === "dark" ? "text-white" : "text-gulf-900")}>
          {title}
        </h2>
        {intro && (
          <p className={cn("mt-4 text-lg leading-relaxed", tone === "dark" ? "text-tide-200" : "text-ink-muted")}>
            {intro}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

/** A real sequence, so numbers carry meaning here. */
export function Steps({ steps }: { steps: ReadonlyArray<{ title: string; body: string }> }) {
  return (
    <ol className="grid gap-10 md:grid-cols-3 md:gap-8">
      {steps.map((step, i) => (
        <li key={step.title} className="relative border-t border-gulf-900/15 pt-6">
          <span className="font-display text-5xl leading-none text-rose-600" aria-hidden="true">
            {i + 1}
          </span>
          <h3 className="mt-4 text-2xl text-gulf-900">{step.title}</h3>
          <p className="mt-2 text-ink-muted">{step.body}</p>
        </li>
      ))}
    </ol>
  );
}

export function FeatureRow({
  items,
}: {
  items: ReadonlyArray<{ title: string; body: string; icon: IconName }>;
}) {
  return (
    <ul className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((f) => (
        <li key={f.title}>
          <span className="inline-flex size-11 items-center justify-center rounded-full bg-white/10 text-white">
            <Icon name={f.icon} className="size-5" />
          </span>
          <h3 className="mt-4 font-sans text-lg font-semibold text-white">{f.title}</h3>
          <p className="mt-1.5 text-[16px] leading-relaxed text-tide-200">{f.body}</p>
        </li>
      ))}
    </ul>
  );
}

/** Accessible FAQ using native <details>, plus FAQPage structured data. */
export function Faq({ items }: { items: ReadonlyArray<{ q: string; a: string }> }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((item) => (
        <details key={item.q} className="group py-1">
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 py-4 text-lg font-semibold text-gulf-900 [&::-webkit-details-marker]:hidden">
            {item.q}
            <Icon
              name="chevron"
              className="size-5 shrink-0 text-ink-muted transition-transform duration-200 group-open:rotate-180"
            />
          </summary>
          <p className="max-w-3xl pb-6 text-ink-muted">{item.a}</p>
        </details>
      ))}
      <JsonLd data={jsonLd} />
    </div>
  );
}

export function JsonLd({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(data) }} />;
}

/** Closing call-to-action band used at the bottom of pages. */
export function CtaBand({ title, body, actions }: { title: string; body: string; actions: ReactNode }) {
  return (
    <section className="bg-tide-100">
      <div className="container-page flex flex-col gap-8 py-16 sm:py-20 md:flex-row md:items-center md:justify-between">
        <div className="max-w-xl">
          <h2 className="text-title text-gulf-900">{title}</h2>
          <p className="mt-3 text-lg text-ink-muted">{body}</p>
        </div>
        <div className="flex flex-wrap gap-3">{actions}</div>
      </div>
    </section>
  );
}
