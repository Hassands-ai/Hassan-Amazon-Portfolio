import { cases as client, type CaseStudy } from "./cases";
import { samples } from "./samples";

export type Case = Omit<CaseStudy, "facts"> & {
  kind: "Freelance project" | "Concept" | "Growth blueprint";
  channel: string;
  photo: string;
  facts: { value: string; label: string }[];
  plan?: string[];
  sums?: [string, string][];
};

const look: Record<string, string> = {
  "amazon-ads-483k": "laptop_ads",
  "search-term-triage": "glitter",
  "acos-vs-tacos": "organic",
  "titanium-vs-burger-press": "board",
  "color-size-variations": "rolls",
  "keyword-map-puzzle-book": "book",
  "aged-inventory": "warehouse",
  "shipment-reconciliation": "shipping",
  "forecasting-and-ai-prototypes": "laptop_ai",
};

export const cases: Case[] = [
  ...client.map((c) => ({
    ...c,
    kind: (c.area === "Data" ? "Concept" : "Freelance project") as Case["kind"],
    channel: c.area === "Data" ? "AI and data" : "Amazon",
    photo: look[c.slug],
  })),
  ...samples.map((s) => ({
    slug: s.slug, title: s.title, summary: s.summary, area: s.area, figure: s.figure, bars: s.bars,
    channel: s.channel, photo: s.photo, plan: s.plan, sums: s.sums,
    kind: "Growth blueprint" as const,
    context: s.channel,
    facts: [],
    images: [],
    sections: [
      { heading: "The brief", body: [s.brief] },
      { heading: "The takeaway", body: [s.takeaway] },
    ],
  })),
];
