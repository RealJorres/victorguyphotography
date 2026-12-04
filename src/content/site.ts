/**
 * Business facts used across the site, metadata and structured data.
 * Edit here once; every page picks it up.
 */
export const site = {
  name: "Victor Guy Photography",
  shortName: "Victor Guy",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.victorguyphotography.com",
  description:
    "Real estate photography, drone, 3D tours and family portraits for Sarasota, Bradenton, Anna Maria Island and the Florida Gulf Coast. Next-day delivery for listings.",
  foundedYear: 2013,
  phone: {
    display: "941.720.4948",
    e164: "+19417204948",
  },
  email: "victor@victorguyphotography.com",
  instagram: "https://instagram.com/victorguyphotography/",
  logo: "https://images.squarespace-cdn.com/content/v1/60fc5b8cbfbe1c4483f806ae/ee48d095-7406-425a-9fd6-736be5835b8e/Victor+Guy+Logo+PNG+Landscape.png",
  serviceAreas: [
    "Anna Maria Island",
    "Holmes Beach",
    "Longboat Key",
    "Bradenton",
    "Sarasota",
    "Lakewood Ranch",
    "Parrish",
    "Venice",
    "North Port",
  ],
} as const;

export type ServiceArea = (typeof site.serviceAreas)[number];

export const nav = [
  { href: "/real-estate", label: "Real estate" },
  { href: "/portraits", label: "Portraits" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export const smsHref = `sms:${site.phone.e164}`;
export const telHref = `tel:${site.phone.e164}`;
export const mailHref = `mailto:${site.email}`;
