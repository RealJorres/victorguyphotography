"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";

export type SubmitState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "success" }
  | { status: "error"; message: string };

/**
 * Shared submit logic for every inquiry form: posts JSON to /api/inquiry,
 * maps field errors back to inputs, and moves focus to the first problem.
 */
export function useInquiry() {
  const [state, setState] = useState<SubmitState>({ status: "idle" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const startedAt = useRef(0);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  async function submit(form: HTMLFormElement, payload: Record<string, unknown>) {
    setState({ status: "submitting" });
    setErrors({});

    const website = (form.elements.namedItem("website") as HTMLInputElement | null)?.value ?? "";

    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload, website, startedAt: startedAt.current || Date.now() }),
      });
      const data = (await res.json().catch(() => ({}))) as { errors?: Record<string, string>; message?: string };

      if (res.ok) {
        setState({ status: "success" });
        return true;
      }

      if (res.status === 400 && data.errors) {
        setErrors(data.errors);
        setState({ status: "error", message: "Please check the highlighted fields." });
        requestAnimationFrame(() => {
          const first = Object.keys(data.errors ?? {})[0];
          if (first) (form.elements.namedItem(first) as HTMLElement | null)?.focus();
        });
        return false;
      }

      setState({
        status: "error",
        message: data.message ?? `Something went wrong. Call or text ${site.phone.display} and we'll sort it out.`,
      });
      return false;
    } catch {
      setState({
        status: "error",
        message: `You seem to be offline. Try again, or call or text ${site.phone.display}.`,
      });
      return false;
    }
  }

  return { state, errors, submit, reset: () => setState({ status: "idle" }) };
}

/** Read a trimmed string from a form field by name. */
export function readField(form: HTMLFormElement, name: string) {
  const el = form.elements.namedItem(name) as HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement | null;
  return el?.value.trim() ?? "";
}
