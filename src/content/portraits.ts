export type SessionId = "basic" | "premium";

export interface Session {
  id: SessionId;
  name: string;
  price: number;
  duration: string;
  groupSize: string;
  maxGroup: number;
  includes: string[];
}

export const sessions: Session[] = [
  {
    id: "basic",
    name: "Basic",
    price: 295,
    duration: "30-minute session",
    groupSize: "Groups of 9 or fewer",
    maxGroup: 9,
    includes: ["Up to 20 retouched digital images", "All printing rights"],
  },
  {
    id: "premium",
    name: "Premium",
    price: 495,
    duration: "1-hour session",
    groupSize: "Groups of up to 30",
    maxGroup: 30,
    includes: ["Up to 40 retouched digital images", "All printing rights"],
  },
];

export const portraitSteps = [
  {
    title: "Pick a date and a beach",
    body: "Tell us who's coming and when you're on the island.",
  },
  {
    title: "Relax and have fun",
    body: "No stiff poses. We guide you into natural moments while the light does the work.",
  },
  {
    title: "Get your photos",
    body: "Your retouched digital images are delivered with full printing rights.",
  },
] as const;

export const portraitFaq = [
  {
    q: "Where do sessions take place?",
    a: "Anywhere on Anna Maria Island and the nearby coast. Tell us your favorite spot in the form.",
  },
  {
    q: "Can we print the photos?",
    a: "Yes. Both sessions include all printing rights, so you can print anywhere you like.",
  },
  {
    q: "Our group is bigger than 30. Can you help?",
    a: "Send the details through the form and we'll get back to you.",
  },
] as const;
