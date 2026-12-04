"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import type { AddOnId, PackageId, ServiceId, SizeTierId } from "@/content/real-estate";
import { calculateQuote, emptySelection, type Quote, type QuoteSelection, type TourOption } from "@/lib/quote";

interface QuoteContextValue {
  selection: QuoteSelection;
  quote: Quote;
  setSizeTier: (tier: SizeTierId) => void;
  setPackage: (id: PackageId | "none") => void;
  setTour: (tour: TourOption) => void;
  toggleService: (id: ServiceId) => void;
  setAddOn: (id: AddOnId, qty: number) => void;
  reset: () => void;
}

const QuoteContext = createContext<QuoteContextValue | null>(null);

/**
 * Shares the quote between the pricing table ("Book this package") and the
 * booking form further down the page.
 */
export function QuoteProvider({ children }: { children: ReactNode }) {
  const [selection, setSelection] = useState<QuoteSelection>(emptySelection);

  const setSizeTier = useCallback((sizeTier: SizeTierId) => setSelection((s) => ({ ...s, sizeTier })), []);
  const setPackage = useCallback((packageId: PackageId | "none") => setSelection((s) => ({ ...s, packageId })), []);
  const setTour = useCallback((tour: TourOption) => setSelection((s) => ({ ...s, tour })), []);
  const toggleService = useCallback(
    (id: ServiceId) =>
      setSelection((s) => ({
        ...s,
        services: s.services.includes(id) ? s.services.filter((x) => x !== id) : [...s.services, id],
      })),
    [],
  );
  const setAddOn = useCallback(
    (id: AddOnId, qty: number) =>
      setSelection((s) => ({ ...s, addOns: { ...s.addOns, [id]: Math.max(0, Math.min(50, qty)) } })),
    [],
  );
  const reset = useCallback(() => setSelection(emptySelection), []);

  const value = useMemo(
    () => ({
      selection,
      quote: calculateQuote(selection),
      setSizeTier,
      setPackage,
      setTour,
      toggleService,
      setAddOn,
      reset,
    }),
    [selection, setSizeTier, setPackage, setTour, toggleService, setAddOn, reset],
  );

  return <QuoteContext.Provider value={value}>{children}</QuoteContext.Provider>;
}

export function useQuote() {
  const ctx = useContext(QuoteContext);
  if (!ctx) throw new Error("useQuote must be used inside <QuoteProvider>");
  return ctx;
}
