"use client";

import { useEffect, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from "react";
import { Icon } from "@/components/icons";
import { cn } from "@/lib/utils";

interface FieldShellProps {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  optional?: boolean;
  className?: string;
  children: ReactNode;
}

function FieldShell({ id, label, error, hint, optional, className, children }: FieldShellProps) {
  return (
    <div className={className}>
      <label htmlFor={id} className="field-label">
        {label}
        {optional && <span className="ml-1.5 font-normal text-ink-muted">(optional)</span>}
      </label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="mt-1.5 text-[14px] text-ink-muted">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="field-error">
          {error}
        </p>
      )}
    </div>
  );
}

function describedBy(id: string, error?: string, hint?: string) {
  return error ? `${id}-error` : hint ? `${id}-hint` : undefined;
}

type Common = { id: string; label: string; error?: string; hint?: string; optional?: boolean; className?: string };

export function TextField({ id, label, error, hint, optional, className, ...props }: Common & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <FieldShell {...{ id, label, error, hint, optional, className }}>
      <input
        id={id}
        name={id}
        required={!optional}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, error, hint)}
        className="field-input"
        {...props}
      />
    </FieldShell>
  );
}

export function SelectField({
  id,
  label,
  error,
  hint,
  optional,
  className,
  children,
  ...props
}: Common & SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <FieldShell {...{ id, label, error, hint, optional, className }}>
      <div className="relative">
        <select
          id={id}
          name={id}
          required={!optional}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy(id, error, hint)}
          className="field-input appearance-none pr-10"
          {...props}
        >
          {children}
        </select>
        <Icon name="chevron" className="pointer-events-none absolute top-1/2 right-3.5 size-4.5 -translate-y-1/2 text-ink-muted" />
      </div>
    </FieldShell>
  );
}

export function TextAreaField({ id, label, error, hint, optional, className, ...props }: Common & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <FieldShell {...{ id, label, error, hint, optional, className }}>
      <textarea
        id={id}
        name={id}
        required={!optional}
        rows={4}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, error, hint)}
        className="field-input py-3"
        {...props}
      />
    </FieldShell>
  );
}

/** Date input whose minimum is tomorrow, set after mount in the visitor's time zone (avoids SSR/hydration drift). */
export function DateField(props: Common & InputHTMLAttributes<HTMLInputElement>) {
  const { id } = props;
  useEffect(() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    const pad = (n: number) => String(n).padStart(2, "0");
    document.getElementById(id)?.setAttribute("min", `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`);
  }, [id]);
  return <TextField type="date" {...props} />;
}

/** Hidden from people and assistive tech; bots tend to fill it in. */
export function Honeypot() {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <label htmlFor="website">Leave this field empty</label>
      <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
    </div>
  );
}

export function FormAlert({ tone, children }: { tone: "error" | "success"; children: ReactNode }) {
  return (
    <div
      role={tone === "error" ? "alert" : "status"}
      className={cn(
        "rounded-xl border px-4 py-3 text-[15px]",
        tone === "error" ? "border-rose-600/30 bg-rose-50 text-rose-700" : "border-gulf-700/30 bg-tide-50 text-gulf-900",
      )}
    >
      {children}
    </div>
  );
}
