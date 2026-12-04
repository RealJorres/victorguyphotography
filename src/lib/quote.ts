import {
  addOns,
  MATTERPORT_UPGRADE,
  packages,
  services,
  type AddOnId,
  type PackageId,
  type ServiceId,
  type SizeTierId,
} from "@/content/real-estate";

/**
 * Pure quote calculator shared by the browser (live total) and the API
 * (authoritative total). The server never trusts a price sent by the client.
 */

export type TourOption = "zillow" | "matterport";

export interface QuoteSelection {
  sizeTier: SizeTierId;
  packageId: PackageId | "none";
  tour: TourOption;
  services: ServiceId[];
  addOns: Partial<Record<AddOnId, number>>;
}

export interface QuoteLine {
  label: string;
  amount: number | null;
  startingAt?: boolean;
}

export interface Quote {
  lines: QuoteLine[];
  total: number;
  /** True if any line is a "starting at" price: the total is a minimum. */
  isMinimum: boolean;
  /** True if a selected item has no published price for this size. */
  needsCustomQuote: boolean;
  isEmpty: boolean;
}

export const emptySelection: QuoteSelection = {
  sizeTier: "under-1500",
  packageId: "plus",
  tour: "zillow",
  services: [],
  addOns: {},
};

export function calculateQuote(sel: QuoteSelection): Quote {
  const lines: QuoteLine[] = [];

  const pkg = packages.find((p) => p.id === sel.packageId);
  if (pkg) {
    lines.push({ label: `${pkg.name} package`, amount: pkg.prices[sel.sizeTier] });
    if (pkg.hasTour && sel.tour === "matterport") {
      lines.push({ label: "Matterport tour upgrade", amount: MATTERPORT_UPGRADE });
    }
  }

  for (const id of sel.services) {
    const s = services.find((x) => x.id === id);
    if (s) lines.push({ label: s.name, amount: s.price, startingAt: s.startingAt });
  }

  for (const a of addOns) {
    const qty = sel.addOns[a.id] ?? 0;
    if (qty <= 0) continue;
    const label = a.unit && qty > 1 ? `${a.name} × ${qty}` : a.name;
    lines.push({ label, amount: a.price * qty, startingAt: a.startingAt });
  }

  return {
    lines,
    total: lines.reduce((sum, l) => sum + (l.amount ?? 0), 0),
    isMinimum: lines.some((l) => l.startingAt),
    needsCustomQuote: lines.some((l) => l.amount === null),
    isEmpty: lines.length === 0,
  };
}
