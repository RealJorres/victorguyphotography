/**
 * Real estate packages, services and copy.
 *
 * Prices come from the current site. `null` means "no published price for this
 * size": the UI shows "Custom quote" and the quote builder flags it.
 * TODO(victor): fill in Standard for 1,500–2,000 sq ft and all 2,000+ prices.
 */

export const sizeTiers = [
  { id: "under-1500", label: "Under 1,500 sq ft", short: "< 1,500" },
  { id: "1500-2000", label: "1,500–2,000 sq ft", short: "1,500–2,000" },
  { id: "over-2000", label: "Over 2,000 sq ft", short: "2,000+" },
] as const;

export type SizeTierId = (typeof sizeTiers)[number]["id"];

export type PackageId = "standard" | "plus" | "premium";

export interface Package {
  id: PackageId;
  name: string;
  summary: string;
  includes: string[];
  prices: Record<SizeTierId, number | null>;
  popular?: boolean;
  /** Package includes a walkthrough tour (Zillow 3D included, Matterport upgrade available). */
  hasTour?: boolean;
}

export const packages: Package[] = [
  {
    id: "standard",
    name: "Standard",
    summary: "MLS-ready photos for every listing.",
    includes: [
      "30+ high-definition photos",
      "Brightened rooms and enhanced editing",
      "Sky replacement and TV-screen images",
      "Object removal and green-grass touch-ups",
      "Sized and optimized for MLS",
    ],
    prices: { "under-1500": 175, "1500-2000": null, "over-2000": null },
  },
  {
    id: "plus",
    name: "Plus",
    summary: "Photos plus a walkthrough tour buyers can explore.",
    includes: [
      "Everything in Standard",
      "Zillow 3D Home Tour with interactive floor view",
      "Matterport tour available (+$50, includes 6 months hosting)",
    ],
    prices: { "under-1500": 225, "1500-2000": 275, "over-2000": null },
    popular: true,
    hasTour: true,
  },
  {
    id: "premium",
    name: "Premium",
    summary: "The full listing launch, from the ground and the air.",
    includes: [
      "Everything in Plus",
      "Aerial drone photos",
      "Edited drone video",
      "Ground and aerial coverage for maximum exposure",
    ],
    prices: { "under-1500": 400, "1500-2000": 400, "over-2000": null },
    hasTour: true,
  },
];

export const MATTERPORT_UPGRADE = 50;

export type ServiceId = "twilight" | "drone-video" | "drone-photos";

export interface Service {
  id: ServiceId;
  name: string;
  description: string;
  price: number;
  startingAt?: boolean;
}

/** Stand-alone services that can be booked with or without a package. */
export const services: Service[] = [
  {
    id: "twilight",
    name: "Real twilight",
    description: "Sunset exteriors from the ground and the air.",
    price: 350,
    startingAt: true,
  },
  {
    id: "drone-video",
    name: "Drone video",
    description: "One-minute aerial film with music, cut for social and MLS.",
    price: 200,
  },
  {
    id: "drone-photos",
    name: "Drone photos",
    description: "7+ aerial photos with full enhanced editing.",
    price: 150,
  },
];

export type AddOnId =
  | "amenities"
  | "extra-drone"
  | "virtual-twilight"
  | "vertical-reels"
  | "interior-video"
  | "virtual-staging"
  | "floor-plan";

export interface AddOn {
  id: AddOnId;
  name: string;
  price: number;
  startingAt?: boolean;
  /** Priced per unit (e.g. per image); the quote builder shows a quantity stepper. */
  unit?: string;
}

export const addOns: AddOn[] = [
  { id: "virtual-staging", name: "Virtual staging", price: 30, unit: "image" },
  { id: "virtual-twilight", name: "Virtual twilight", price: 35, unit: "image" },
  { id: "floor-plan", name: "Floor plan", price: 30 },
  { id: "extra-drone", name: "7+ drone photos", price: 75 },
  { id: "amenities", name: "Local amenities photos", price: 100, startingAt: true },
  { id: "interior-video", name: "Interior video", price: 250, startingAt: true },
  { id: "vertical-reels", name: "Vertical reels", price: 250, startingAt: true },
];

export const realEstateHighlights = [
  {
    title: "Next-day delivery",
    body: "Shoot today, list tomorrow. Edited photos arrive the next day without cutting corners.",
    icon: "clock",
  },
  {
    title: "Free sky and screen fixes",
    body: "Grey skies become blue and blank TVs get a clean image, at no extra cost.",
    icon: "sun",
  },
  {
    title: "MLS-ready files",
    body: "Every photo is sized and optimized for MLS, Zillow and social.",
    icon: "check",
  },
  {
    title: "Local since 2013",
    body: "We know the light, the water and the neighborhoods from Venice to Anna Maria.",
    icon: "pin",
  },
] as const;

export const realEstateSteps = [
  {
    title: "Book online or text",
    body: "Pick a package, add the extras you need and request a date. We confirm the time by text.",
  },
  {
    title: "We shoot the property",
    body: "Interiors, exteriors, drone and tour in one visit. Have the home tidy, lights on and blinds open.",
  },
  {
    title: "Photos the next day",
    body: "Edited, MLS-ready photos are delivered the following day.",
  },
] as const;

export const realEstateFaq = [
  {
    q: "How fast will I get my photos?",
    a: "Photos are delivered the day after the shoot.",
  },
  {
    q: "Which areas do you cover?",
    a: "Sarasota and Manatee counties: Anna Maria Island, Holmes Beach, Longboat Key, Bradenton, Sarasota, Lakewood Ranch, Parrish, Venice and North Port. Outside these areas? Ask us.",
  },
  {
    q: "What's the difference between the Zillow 3D tour and Matterport?",
    a: "The Plus and Premium packages include a Zillow 3D Home Tour. If you prefer Matterport, it's a $50 upgrade and includes six months of hosting.",
  },
  {
    q: "Is sky replacement really free?",
    a: "Yes. Sky replacement and TV-screen images are part of the standard edit on every package.",
  },
  {
    q: "How should the home be prepared?",
    a: "Turn on every light, open blinds, clear countertops, put away personal items and move cars out of the driveway. Ten minutes of prep makes a visible difference.",
  },
  {
    q: "Can I give the photos to the seller or another agent?",
    a: "Photos are licensed to you for marketing the listed property. Sharing with third parties needs written permission. The full terms explain what's covered.",
  },
] as const;
