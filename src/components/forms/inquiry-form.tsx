"use client";

import type { FormEvent } from "react";
import { DateField, FormAlert, Honeypot, SelectField, TextAreaField, TextField } from "@/components/forms/fields";
import { readField, useInquiry } from "@/components/forms/use-inquiry";
import { Icon } from "@/components/icons";
import { sessions } from "@/content/portraits";
import { site, smsHref } from "@/content/site";
import { formatPrice } from "@/lib/utils";

type Kind = "portrait" | "general";

const topics = ["Real estate", "Family or portrait session", "Something else"] as const;

/** Portrait session request or general message. Real estate bookings use the quote builder. */
export function InquiryForm({ kind }: { kind: Kind }) {
  const { state, errors, submit, reset } = useInquiry();

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const common = {
      name: readField(form, "name"),
      email: readField(form, "email"),
      phone: readField(form, "phone"),
      message: readField(form, "message"),
    };
    const payload =
      kind === "portrait"
        ? {
            kind,
            ...common,
            sessionId: readField(form, "sessionId"),
            groupSize: Number(readField(form, "groupSize")),
            preferredDate: readField(form, "preferredDate"),
            location: readField(form, "location"),
          }
        : { kind, ...common, topic: readField(form, "topic") };

    if (await submit(form, payload)) form.reset();
  }

  if (state.status === "success") {
    return (
      <div className="rounded-2xl bg-tide-50 p-8 sm:p-10" role="status">
        <span className="inline-flex size-12 items-center justify-center rounded-full bg-gulf-900 text-white">
          <Icon name="check" className="size-6" />
        </span>
        <h3 className="mt-5 text-3xl text-gulf-900">Message sent</h3>
        <p className="mt-3 text-ink-muted">
          Thanks for reaching out. Victor will get back to you by email or text. In a hurry? Text{" "}
          <a href={smsHref} className="font-semibold text-gulf-700 underline underline-offset-4">
            {site.phone.display}
          </a>
          .
        </p>
        <button type="button" className="btn-outline mt-6" onClick={reset}>
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="relative grid gap-5 sm:grid-cols-2">
      <Honeypot />

      {kind === "portrait" ? (
        <>
          <SelectField id="sessionId" label="Session" defaultValue="premium" error={errors.sessionId}>
            {sessions.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name} ({s.duration.replace(" session", "")}), {formatPrice(s.price)}
              </option>
            ))}
          </SelectField>
          <TextField id="groupSize" label="People in the photos" type="number" inputMode="numeric" min={1} max={200} error={errors.groupSize} />
          <DateField id="preferredDate" label="Preferred date" error={errors.preferredDate} />
          <TextField id="location" label="Beach or location" optional placeholder="e.g. Bean Point, Holmes Beach" error={errors.location} />
        </>
      ) : (
        <SelectField id="topic" label="What's it about?" defaultValue="" error={errors.topic} className="sm:col-span-2">
          <option value="" disabled>
            Choose a topic
          </option>
          {topics.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </SelectField>
      )}

      <TextField id="name" label="Your name" autoComplete="name" error={errors.name} />
      <TextField id="email" label="Email" type="email" autoComplete="email" error={errors.email} />
      <TextField
        id="phone"
        label="Mobile"
        type="tel"
        autoComplete="tel"
        optional={kind === "general"}
        error={errors.phone}
        className="sm:col-span-2"
      />
      <TextAreaField
        id="message"
        label={kind === "portrait" ? "Anything we should know?" : "Message"}
        optional={kind === "portrait"}
        placeholder={kind === "portrait" ? "Ages of kids, outfits, sunrise or sunset…" : undefined}
        error={errors.message}
        className="sm:col-span-2"
      />

      {state.status === "error" && (
        <div className="sm:col-span-2">
          <FormAlert tone="error">{state.message}</FormAlert>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-x-6 gap-y-3 sm:col-span-2">
        <button type="submit" disabled={state.status === "submitting"} className="btn-primary disabled:opacity-60">
          {state.status === "submitting" ? "Sending…" : kind === "portrait" ? "Request a session" : "Send message"}
        </button>
        <p className="text-[15px] text-ink-muted">
          Or text{" "}
          <a href={smsHref} className="font-semibold text-gulf-700 underline underline-offset-4">
            {site.phone.display}
          </a>
        </p>
      </div>
    </form>
  );
}
